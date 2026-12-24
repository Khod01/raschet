import fs from "node:fs";
import path from "node:path";
import { BEND_RANGES, type BendRangePrice, type Material, type Tariffs } from "./types";
import { defaultTariffs, defaultMaterials, defaultSheet, DEFAULT_MODEL } from "./defaults";
import { encryptSecret, decryptSecret } from "./crypto";
import { STD_BEND_THICKNESSES, STD_LEGS, STD_THICKNESSES } from "./calc";

// реэкспорт для обратной совместимости (тесты)
export { DEFAULT_MODEL };

/** Маска ключа, которую видит интерфейс вместо реального ключа */
export const KEY_MASK = "••••••••";

/** Версия формата настроек: 3 — наценки операций, гибка по толщине и полупериметру, сварка по толщине и материалу, врезка в материале */
export const SCHEMA_VERSION = 3;

type Row = Record<string, unknown>;

/** Строгое число: null/undefined/пустая строка → NaN (Number(null) === 0 не должно проходить как цена) */
function toNum(v: unknown): number {
  if (typeof v === "number") return v;
  if (typeof v === "string" && v.trim() !== "") return Number(v);
  return NaN;
}

/** Старый формат таблиц: диапазоны «до X / свыше» (порог maxMm, у сварки — последняя строка legMm = ∞/null) */
function isOldRanges(rows: unknown[], oldKey: "maxMm" | "legMm"): boolean {
  const recs = rows.filter((r): r is Row => !!r && typeof r === "object");
  if (!recs.length) return false;
  if (oldKey === "maxMm") return recs.some((r) => "maxMm" in r);
  // у сварки старый формат всегда заканчивался строкой «свыше» (Infinity при записи в JSON становится null):
  // последняя строка без конечного катета, а все предыдущие — возрастающие конечные числа > 0
  const lastLeg = recs[recs.length - 1].legMm;
  if (!(lastLeg == null || !Number.isFinite(Number(lastLeg)))) return false;
  let prev = 0;
  for (let i = 0; i < recs.length - 1; i++) {
    const v = toNum(recs[i].legMm);
    if (!Number.isFinite(v) || v <= 0 || v <= prev) return false;
    prev = v;
  }
  return true;
}

/** Старые диапазоны → цены для конкретных толщин/катетов (цена каждого диапазона сохраняется) */
function expandOldRanges(
  rows: Row[],
  oldKey: "maxMm" | "legMm",
  newKey: string,
  valueKey: string,
  standard: number[],
): Row[] {
  const limits = rows.map((r) => (r[oldKey] == null ? Infinity : Number(r[oldKey])));
  const extra = limits.filter((v) => Number.isFinite(v) && v > 0);
  const keys = [...new Set([...standard, ...extra])].sort((a, b) => a - b);
  const out: Row[] = [];
  for (const k of keys) {
    let value = toNum(rows[rows.length - 1]?.[valueKey]);
    for (let i = 0; i < rows.length; i++) {
      if (k <= limits[i]) {
        value = toNum(rows[i][valueKey]);
        break;
      }
    }
    if (Number.isFinite(value) && value >= 0) out.push({ [newKey]: k, [valueKey]: value });
  }
  return out;
}

/** Таблицы нового формата: оставляем строки с числовым ключом > 0, сортируем по возрастанию, дубли убираем.
 *  textKeys — необязательные справочные текстовые поля (например катет шва), сохраняются как есть (trim, до 60 символов). */
function normalizeExactRows(
  rows: unknown[] | undefined,
  key: string,
  valueKey: string,
  textKeys: string[] = [],
): Row[] {
  const out: Row[] = [];
  for (const r of Array.isArray(rows) ? rows : []) {
    if (!r || typeof r !== "object") continue;
    const rec = r as Row;
    const k = toNum(rec[key]);
    const v = toNum(rec[valueKey]);
    if (Number.isFinite(k) && k > 0 && Number.isFinite(v) && v >= 0) {
      const row: Row = { [key]: k, [valueKey]: v };
      for (const tk of textKeys) {
        const raw = rec[tk];
        const text = typeof raw === "string" ? raw.trim().slice(0, 60) : "";
        if (text) row[tk] = text;
      }
      out.push(row);
    }
  }
  out.sort((a, b) => (a[key] as number) - (b[key] as number));
  const seen = new Set<number>();
  return out.filter((r) => {
    const k = r[key] as number;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** Таблица-заглушка из плоской цены: одна цена для всех стандартных толщин/катетов */
function seedTable(standard: number[], key: string, valueKey: string, value: number): Row[] {
  const v = toNum(value);
  if (!Number.isFinite(v) || v < 0) return [];
  return standard.map((k) => ({ [key]: k, [valueKey]: v }));
}

/** Плоская цена из старых настроек: только конечное неотрицательное число, иначе null (битая → дефолтная таблица) */
function flatPrice(v: unknown): number | null {
  const n = toNum(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

const roundM = (x: number) => Math.round(x * 100) / 100;

/** Таблица «толщина → значение»: старые диапазоны конвертируются, новый формат нормализуется, пустая → дефолт */
function migrateTable(
  stored: unknown,
  oldKey: "maxMm" | "legMm",
  newKey: string,
  valueKey: string,
  standard: number[],
  fallback: Row[],
): Row[] {
  if (!Array.isArray(stored) || !stored.length) return normalizeExactRows(fallback, newKey, valueKey);
  const rows = isOldRanges(stored, oldKey)
    ? expandOldRanges(stored as Row[], oldKey, newKey, valueKey, standard)
    : normalizeExactRows(stored, newKey, valueKey);
  return rows.length ? rows : normalizeExactRows(fallback, newKey, valueKey);
}

/**
 * Гибка: всегда три фиксированных диапазона полупериметра (499 / 1500 / 3000 мм),
 * внутри каждого — своя таблица цен по толщине металла.
 */
function normalizeBendRanges(raw: unknown, defaults: BendRangePrice[]): BendRangePrice[] {
  const src = Array.isArray(raw) ? raw : [];
  const defByLimit = new Map(defaults.map((r) => [r.maxHalfPerimMm, r.tiers]));
  return BEND_RANGES.map(({ maxHalfPerimMm }) => {
    const hit = src.find(
      (r) =>
        r &&
        typeof r === "object" &&
        Math.abs(toNum((r as Row).maxHalfPerimMm) - maxHalfPerimMm) < 1e-9,
    ) as { tiers?: unknown } | undefined;
    const defTiers = defByLimit.get(maxHalfPerimMm) ?? [];
    const tiers = normalizeExactRows(
      Array.isArray(hit?.tiers) ? (hit!.tiers as unknown[]) : [],
      "thicknessMm",
      "priceEach",
    );
    return {
      maxHalfPerimMm,
      tiers: (tiers.length ? tiers : normalizeExactRows(defTiers as unknown as Row[], "thicknessMm", "priceEach")) as unknown as BendRangePrice["tiers"],
    };
  });
}

/** Есть ли в настройках старый формат тарифов (schema < 3, диапазоны «до/свыше», коэффициенты, гибка по толщине) */
function hasLegacyTariffs(s: Partial<Settings> | undefined): boolean {
  if (!s?.tariffs) return false;
  const t = s.tariffs as Partial<Tariffs> & {
    cutThicknessK?: unknown[];
    weldLegK?: unknown[];
    bendPriceTiers?: unknown;
    bendEach?: unknown;
  };
  if (t.cutThicknessK?.length || t.weldLegK?.length) return true;
  if ("bendPriceTiers" in t || "bendEach" in t) return true;
  if (!Array.isArray(t.bendPriceRanges) || !t.bendPriceRanges.length) return true;
  const rows = (v: unknown): Row[] => (Array.isArray(v) ? (v as Row[]) : []);
  const hasMaxMm = (v: unknown) =>
    rows(v).some((r) => r && typeof r === "object" && "maxMm" in r);
  if (hasMaxMm(t.gapByThickness) || hasMaxMm(t.cutPriceTiers)) return true;
  if (rows(t.weldPriceTiers).some((r) => r && typeof r === "object" && ("legMm" in r || "maxMm" in r))) {
    return true;
  }
  for (const m of s.materials ?? []) {
    if (hasMaxMm(m.priceTiers)) return true;
  }
  return false;
}

/**
 * Материалы: цены по толщине (старые диапазоны → конкретные толщины),
 * цена врезки (своя или из общих тарифов) и таблица цен сварки по толщине
 * (своя, а для старых настроек — копия общей таблицы сварки).
 */
function migrateMaterials(materials: Material[], tariffs: Tariffs, prevSchema: number): Material[] {
  const fallbackPierce = flatPrice(tariffs.pierceEach) ?? 10;
  const globalWeld = normalizeExactRows(
    tariffs.weldPriceTiers as unknown as Row[],
    "thicknessMm",
    "pricePerMeter",
    ["legLabel"],
  );
  const isNewFormat = prevSchema >= SCHEMA_VERSION;
  return (Array.isArray(materials) ? materials : [])
    .filter((m) => m && typeof m === "object")
    .map((m) => {
      const raw = m as Material & { weldPriceTiers?: unknown; pierceEach?: unknown };
      const ownPierce = flatPrice(raw.pierceEach);
      const pierceEach = ownPierce !== null ? ownPierce : fallbackPierce;
      const ownWeld = isNewFormat
        ? normalizeExactRows(
            Array.isArray(raw.weldPriceTiers) ? raw.weldPriceTiers : [],
            "thicknessMm",
            "pricePerMeter",
            ["legLabel"],
          )
        : [];
      const weldRows = (ownWeld.length ? ownWeld : globalWeld) as unknown as Material["weldPriceTiers"];
      const base: Material = { ...m, pierceEach, weldPriceTiers: weldRows ? [...weldRows] : [] };
      if (!m.priceTiers?.length) return base;
      const tiersRaw = m.priceTiers as unknown as Row[];
      const rows = isOldRanges(tiersRaw, "maxMm")
        ? expandOldRanges(tiersRaw, "maxMm", "thicknessMm", "pricePerTon", STD_THICKNESSES)
        : normalizeExactRows(tiersRaw, "thicknessMm", "pricePerTon");
      if (!rows.length) {
        const { priceTiers: _drop, ...rest } = base;
        return rest;
      }
      // одна и та же цена для всех толщин — таблица не нужна, это просто цена материала
      const prices = rows.map((r) => Number(r.pricePerTon));
      if (prices.every((p) => p === prices[0])) {
        const { priceTiers: _drop, ...rest } = base;
        return { ...rest, pricePerTon: prices[0] };
      }
      return { ...base, priceTiers: rows as unknown as Material["priceTiers"] };
    });
}

/** Хранилище — JSON-файл в userData (без нативных модулей, проще сборка .exe) */
export type Db = string;

export interface Settings {
  apiKey: string;
  model: string;
  /** Версия формата тарифов: 3 — наценки операций, гибка по толщине и полупериметру, сварка по толщине и материалу, врезка в материале */
  schema?: number;
  tariffs: Tariffs;
  materials: Material[];
  /** стандартный лист по умолчанию */
  sheet: { w: number; h: number; kerf: number };
}

export interface Calculation {
  id: string;
  title: string;
  status: "draft" | "ready";
  createdAt: string;
  total: number;
  qty: number;
  payload: string;
}

interface Store {
  settings?: Settings;
  history: Calculation[];
}

function load(file: Db): Store {
  try {
    return { history: [], ...(JSON.parse(fs.readFileSync(file, "utf8")) as Omit<Store, "history"> & Partial<Store>) };
  } catch {
    return { history: [] };
  }
}

function persist(file: Db, store: Store): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(store, null, 1), "utf8");
}

export function createSchema(db: Db): void {
  persist(db, load(db));
}

export function getSettings(db: Db, opts?: { maskKey?: boolean }): Settings {
  const d = defaultTariffs();
  const s: Partial<Settings> =
    load(db).settings ?? {
      apiKey: "",
      model: DEFAULT_MODEL,
      tariffs: d,
      materials: defaultMaterials(),
      sheet: defaultSheet(),
    };
  const prevSchema = typeof s.schema === "number" ? s.schema : 0;
  const tariffs = migrateTariffs(s.tariffs, d, prevSchema);
  const full: Settings = {
    ...(s as Settings),
    // чтение всегда возвращает таблицы нового формата (schema 3)
    schema: SCHEMA_VERSION,
    // модель зафиксирована: выбор пользователю недоступен
    model: DEFAULT_MODEL,
    sheet: s.sheet ?? defaultSheet(),
    tariffs,
    materials: migrateMaterials(s.materials ?? defaultMaterials(), tariffs, prevSchema),
  };
  full.apiKey = decryptSecret(full.apiKey);
  if (opts?.maskKey && full.apiKey) full.apiKey = KEY_MASK;
  return full;
}

/**
 * Миграция тарифов до schema 3:
 * - старые коэффициенты (резка ×k, сварка ×k) и диапазоны «до/свыше» → прямые цены по толщинам;
 * - гибка: старая таблица по толщине (bendPriceTiers) или плоская цена (bendEach) → три диапазона
 *   полупериметра, внутри каждого — таблица по толщине: базовая цена ×1, ×2, ×3 для 500–1500 и >1500 мм;
 *   плоская цена раскладывается на стандартные толщины гибки (1…8 мм);
 * - сварка: старая таблица по катету (legMm) → та же таблица по толщине металла (числа и цены сохраняются);
 * - наценки операций (cut/bend/weld/zinc) по умолчанию 0 %, битые/отрицательные → 0.
 */
function migrateTariffs(stored: Partial<Tariffs> | undefined, d: Tariffs, prevSchema = 0): Tariffs {
  const isNewFormat = prevSchema >= SCHEMA_VERSION;
  const old = (stored ?? {}) as Partial<Tariffs> & {
    cutThicknessK?: { maxMm: number; k: number }[];
    weldLegK?: { legMm: number; k: number }[];
    bendPriceTiers?: unknown;
    bendEach?: unknown;
  };

  // --- резка и зазор: старые диапазоны/коэффициенты → конкретные толщины
  let cutRaw: unknown = old.cutPriceTiers;
  if ((!Array.isArray(cutRaw) || !cutRaw.length) && old.cutThicknessK?.length) {
    cutRaw = old.cutThicknessK.map((r) => ({
      maxMm: r.maxMm,
      pricePerMeter: roundM(r.k * (stored?.cutPerMeter ?? d.cutPerMeter)),
    }));
  }
  const cutFlat = flatPrice(stored?.cutPerMeter);
  const cutFallback =
    cutFlat !== null
      ? seedTable(STD_THICKNESSES, "thicknessMm", "pricePerMeter", cutFlat)
      : (d.cutPriceTiers as unknown as Row[]);
  const cutPriceTiers = migrateTable(
    cutRaw,
    "maxMm",
    "thicknessMm",
    "pricePerMeter",
    STD_THICKNESSES,
    cutFallback,
  );
  const gapByThickness = migrateTable(
    stored?.gapByThickness,
    "maxMm",
    "thicknessMm",
    "gapMm",
    STD_THICKNESSES,
    d.gapByThickness as unknown as Row[],
  );

  // --- сварка: цена по толщине металла (для каждого материала своя, общая таблица — запасная)
  let weldRaw: unknown = old.weldPriceTiers;
  if ((!Array.isArray(weldRaw) || !weldRaw.length) && old.weldLegK?.length) {
    weldRaw = old.weldLegK.map((r) => ({
      legMm: r.legMm,
      pricePerMeter: roundM(r.k * (stored?.weldPerMeter ?? d.weldPerMeter)),
    }));
  }
  const weldFlat = flatPrice(stored?.weldPerMeter);
  const weldFallback =
    weldFlat !== null
      ? seedTable(STD_THICKNESSES, "thicknessMm", "pricePerMeter", weldFlat)
      : (d.weldPriceTiers as unknown as Row[]);
  let weldPriceTiers: Row[];
  if (isNewFormat) {
    const rows = normalizeExactRows(
      Array.isArray(weldRaw) ? weldRaw : undefined,
      "thicknessMm",
      "pricePerMeter",
      ["legLabel"],
    );
    weldPriceTiers = rows.length
      ? rows
      : normalizeExactRows(weldFallback, "thicknessMm", "pricePerMeter", ["legLabel"]);
  } else if (!Array.isArray(weldRaw) || !weldRaw.length) {
    weldPriceTiers = normalizeExactRows(weldFallback, "thicknessMm", "pricePerMeter");
  } else {
    const rawRows = weldRaw as Row[];
    const asLegRows =
      prevSchema === 2
        ? normalizeExactRows(rawRows, "legMm", "pricePerMeter")
        : isOldRanges(rawRows, "legMm")
          ? expandOldRanges(rawRows, "legMm", "legMm", "pricePerMeter", STD_LEGS)
          : normalizeExactRows(rawRows, "legMm", "pricePerMeter");
    const mapped = normalizeExactRows(
      asLegRows.map((r) => ({ thicknessMm: r.legMm, pricePerMeter: r.pricePerMeter })),
      "thicknessMm",
      "pricePerMeter",
    );
    weldPriceTiers = mapped.length
      ? mapped
      : normalizeExactRows(d.weldPriceTiers, "thicknessMm", "pricePerMeter");
  }

  // --- гибка: три диапазона полупериметра, в каждом своя таблица цен по толщине
  const defaultBend = normalizeBendRanges(d.bendPriceRanges, d.bendPriceRanges);
  let bendPriceRanges: BendRangePrice[];
  if (isNewFormat) {
    bendPriceRanges = normalizeBendRanges(stored?.bendPriceRanges, defaultBend);
  } else {
    const oldTiersRaw =
      Array.isArray(old.bendPriceTiers) && old.bendPriceTiers.length
        ? (old.bendPriceTiers as Row[])
        : [];
    let baseRows: Row[] = [];
    if (oldTiersRaw.length) {
      baseRows = oldTiersRaw.some((r) => r && typeof r === "object" && "maxMm" in r)
        ? normalizeExactRows(
            expandOldRanges(oldTiersRaw, "maxMm", "thicknessMm", "priceEach", STD_THICKNESSES),
            "thicknessMm",
            "priceEach",
          )
        : normalizeExactRows(oldTiersRaw, "thicknessMm", "priceEach");
    }
    if (!baseRows.length) {
      const flat = flatPrice(old.bendEach);
      if (flat !== null) {
        baseRows = normalizeExactRows(
          seedTable(STD_BEND_THICKNESSES, "thicknessMm", "priceEach", flat),
          "thicknessMm",
          "priceEach",
        );
      }
    }
    bendPriceRanges = baseRows.length
      ? BEND_RANGES.map((r, i) => ({
          maxHalfPerimMm: r.maxHalfPerimMm,
          tiers: baseRows.map((t) => ({
            thicknessMm: Number(t.thicknessMm),
            priceEach: roundM(Number(t.priceEach) * (i + 1)),
          })),
        }))
      : defaultBend;
  }

  const markup = (v: unknown) => {
    const n = toNum(v);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };

  const out: Record<string, unknown> = {
    ...d,
    ...stored,
    wasteRate: flatPrice(stored?.wasteRate) ?? d.wasteRate,
    zincPerTon: flatPrice(stored?.zincPerTon) ?? d.zincPerTon,
    cutPerMeter: cutFlat ?? d.cutPerMeter,
    weldPerMeter: weldFlat ?? d.weldPerMeter,
    pierceEach: flatPrice(stored?.pierceEach) ?? d.pierceEach,
    markupPct: markup(stored?.markupPct),
    cutMarkupPct: markup(stored?.cutMarkupPct),
    bendMarkupPct: markup(stored?.bendMarkupPct),
    weldMarkupPct: markup(stored?.weldMarkupPct),
    zincMarkupPct: markup(stored?.zincMarkupPct),
    gapByThickness,
    cutPriceTiers,
    bendPriceRanges,
    weldPriceTiers,
  };
  delete out.cutThicknessK;
  delete out.weldLegK;
  delete out.bendPriceTiers;
  delete out.bendEach;
  return out as unknown as Tariffs;
}

export function saveSettings(db: Db, s: Settings): void {
  const stored: Settings =
    s.apiKey === KEY_MASK
      ? { ...s, apiKey: getSettings(db).apiKey } // маска — ключ не трогаем
      : s;
  // schema 3 ставим, только если данные уже нового формата (из getSettings) или в них нет старых полей;
  // старые данные, сохранённые напрямую, не помечаем — при следующем чтении они мигрируют
  const nextSchema =
    stored.schema === SCHEMA_VERSION || (stored.schema == null && !hasLegacyTariffs(stored))
      ? SCHEMA_VERSION
      : stored.schema;
  const out: Settings = {
    ...stored,
    schema: nextSchema,
    model: DEFAULT_MODEL,
    apiKey: stored.apiKey ? encryptSecret(stored.apiKey) : "",
  };
  const store = load(db);
  store.settings = out;
  persist(db, store);
}

export function listHistory(db: Db): Calculation[] {
  return load(db).history;
}

export function saveCalculation(db: Db, c: Calculation): void {
  const store = load(db);
  store.history.push(c);
  persist(db, store);
}

export function updateCalculation(db: Db, c: Calculation): void {
  const store = load(db);
  store.history = store.history.map((x) => (x.id === c.id ? c : x));
  persist(db, store);
}

export function deleteCalculation(db: Db, id: string): void {
  const store = load(db);
  store.history = store.history.filter((x) => x.id !== id);
  persist(db, store);
}
