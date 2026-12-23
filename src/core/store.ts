import fs from "node:fs";
import path from "node:path";
import type { Material, Tariffs } from "./types";
import { defaultTariffs, defaultMaterials, defaultSheet, DEFAULT_MODEL } from "./defaults";
import { encryptSecret, decryptSecret } from "./crypto";
import { STD_LEGS, STD_THICKNESSES } from "./calc";

// реэкспорт для обратной совместимости (тесты)
export { DEFAULT_MODEL };

/** Маска ключа, которую видит интерфейс вместо реального ключа */
export const KEY_MASK = "••••••••";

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
  newKey: "thicknessMm" | "legMm",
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

/** Таблицы нового формата: оставляем строки с числовым ключом > 0, сортируем по возрастанию, дубли убираем */
function normalizeExactRows(rows: unknown[] | undefined, key: string, valueKey: string): Row[] {
  const out: Row[] = [];
  for (const r of rows ?? []) {
    if (!r || typeof r !== "object") continue;
    const rec = r as Row;
    const k = toNum(rec[key]);
    const v = toNum(rec[valueKey]);
    if (Number.isFinite(k) && k > 0 && Number.isFinite(v) && v >= 0) {
      out.push({ [key]: k, [valueKey]: v });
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

/** Таблица «толщина/катет → значение»: старые диапазоны конвертируются, новый формат нормализуется, пустая → дефолт.
 *  isNewFormat — настройки сохранены этой версией (schema 2): у сварки строки с legMm: null — просто битые, а не «свыше». */
function migrateTable(
  stored: unknown,
  oldKey: "maxMm" | "legMm",
  newKey: "thicknessMm" | "legMm",
  valueKey: string,
  standard: number[],
  fallback: Row[],
  isNewFormat = false,
): Row[] {
  if (!Array.isArray(stored) || !stored.length) return normalizeExactRows(fallback, newKey, valueKey);
  const legacy =
    oldKey === "maxMm" ? isOldRanges(stored, oldKey) : !isNewFormat && isOldRanges(stored, oldKey);
  const rows = legacy
    ? expandOldRanges(stored as Row[], oldKey, newKey, valueKey, standard)
    : normalizeExactRows(stored, newKey, valueKey);
  return rows.length ? rows : normalizeExactRows(fallback, newKey, valueKey);
}

/** Есть ли в настройках старый формат тарифов (диапазоны «до/свыше» или коэффициенты) */
function hasLegacyTariffs(s: Partial<Settings> | undefined): boolean {
  const t = s?.tariffs as
    | (Partial<Tariffs> & { cutThicknessK?: unknown[]; weldLegK?: unknown[] })
    | undefined;
  if (!t) return false;
  if (t.cutThicknessK?.length || t.weldLegK?.length) return true;
  const rows = (v: unknown): Row[] => (Array.isArray(v) ? (v as Row[]) : []);
  const hasMaxMm = (v: unknown) =>
    rows(v).some((r) => r && typeof r === "object" && "maxMm" in r);
  if (hasMaxMm(t.gapByThickness) || hasMaxMm(t.cutPriceTiers) || hasMaxMm(t.bendPriceTiers)) return true;
  for (const m of s?.materials ?? []) {
    if (hasMaxMm(m.priceTiers)) return true;
  }
  const weld = rows(t.weldPriceTiers);
  return weld.length > 0 && isOldRanges(weld, "legMm");
}

/** Цены материала по толщине: старые диапазоны «до/свыше» → конкретные толщины */
function migrateMaterials(materials: Material[]): Material[] {
  return materials.map((m) => {
    if (!m.priceTiers?.length) return m;
    const raw = m.priceTiers as unknown as Row[];
    const rows = isOldRanges(raw, "maxMm")
      ? expandOldRanges(raw, "maxMm", "thicknessMm", "pricePerTon", STD_THICKNESSES)
      : normalizeExactRows(raw, "thicknessMm", "pricePerTon");
    if (!rows.length) {
      const { priceTiers: _drop, ...rest } = m;
      return rest;
    }
    // одна и та же цена для всех толщин — таблица не нужна, это просто цена материала
    const prices = rows.map((r) => Number(r.pricePerTon));
    if (prices.every((p) => p === prices[0])) {
      const { priceTiers: _drop, ...rest } = m;
      return { ...rest, pricePerTon: prices[0] };
    }
    return { ...m, priceTiers: rows as unknown as Material["priceTiers"] };
  });
}

/** Хранилище — JSON-файл в userData (без нативных модулей, проще сборка .exe) */
export type Db = string;

export interface Settings {
  apiKey: string;
  model: string;
  /** Версия формата тарифов: 2 — таблицы по конкретным толщинам/катетам (без диапазонов «до/свыше») */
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
  const s =
    load(db).settings ?? {
      apiKey: "",
      model: DEFAULT_MODEL,
      tariffs: d,
      materials: defaultMaterials(),
      sheet: defaultSheet(),
    };
  const full: Settings = {
    ...s,
    // чтение всегда возвращает таблицы нового формата (schema 2)
    schema: 2,
    // модель зафиксирована: выбор пользователю недоступен
    model: DEFAULT_MODEL,
    sheet: s.sheet ?? defaultSheet(),
    tariffs: migrateTariffs(s.tariffs, d, s.schema === 2),
    materials: migrateMaterials(s.materials ?? defaultMaterials()),
  };
  full.apiKey = decryptSecret(full.apiKey);
  if (opts?.maskKey && full.apiKey) full.apiKey = KEY_MASK;
  return full;
}

/** Старые коэффициенты (резка ×k, сварка ×k) и диапазоны «до/свыше» → прямые цены для конкретных толщин/катетов */
function migrateTariffs(stored: Partial<Tariffs> | undefined, d: Tariffs, isNewFormat = false): Tariffs {
  const old = (stored ?? {}) as Partial<Tariffs> & {
    cutThicknessK?: { maxMm: number; k: number }[];
    weldLegK?: { legMm: number; k: number }[];
  };
  let cutRaw: unknown = old.cutPriceTiers;
  let weldRaw: unknown = old.weldPriceTiers;
  if ((!Array.isArray(cutRaw) || !cutRaw.length) && old.cutThicknessK?.length) {
    cutRaw = old.cutThicknessK.map((r) => ({
      maxMm: r.maxMm,
      pricePerMeter: roundM(r.k * (stored?.cutPerMeter ?? d.cutPerMeter)),
    }));
  }
  if ((!Array.isArray(weldRaw) || !weldRaw.length) && old.weldLegK?.length) {
    weldRaw = old.weldLegK.map((r) => ({
      legMm: r.legMm,
      pricePerMeter: roundM(r.k * (stored?.weldPerMeter ?? d.weldPerMeter)),
    }));
  }
  // старый формат хранил плоские цены (₽/м, ₽/гиб) — если таблицы нет, засеваем её этими ценами, а не дефолтом;
  // битая (отрицательная/null) плоская цена → дефолтная таблица
  const cutFlat = flatPrice(stored?.cutPerMeter);
  const weldFlat = flatPrice(stored?.weldPerMeter);
  const bendFlat = flatPrice(stored?.bendEach);
  const cutFallback =
    cutFlat !== null
      ? seedTable(STD_THICKNESSES, "thicknessMm", "pricePerMeter", cutFlat)
      : (d.cutPriceTiers as unknown as Row[]);
  const weldFallback =
    weldFlat !== null
      ? seedTable(STD_LEGS, "legMm", "pricePerMeter", weldFlat)
      : (d.weldPriceTiers as unknown as Row[]);
  // для гибки: если пользователь менял плоскую цену — сохраняем её для всех толщин; иначе новая дефолтная таблица по толщинам
  const bendFallback =
    bendFlat !== null && bendFlat !== d.bendEach
      ? seedTable(STD_THICKNESSES, "thicknessMm", "priceEach", bendFlat)
      : (d.bendPriceTiers as unknown as Row[]);

  const out: Record<string, unknown> = {
    ...d,
    ...stored,
    pierceEach: stored?.pierceEach ?? d.pierceEach,
    bendEach: stored?.bendEach ?? d.bendEach,
    gapByThickness: migrateTable(
      stored?.gapByThickness,
      "maxMm",
      "thicknessMm",
      "gapMm",
      STD_THICKNESSES,
      d.gapByThickness as unknown as Row[],
    ),
    cutPriceTiers: migrateTable(
      cutRaw,
      "maxMm",
      "thicknessMm",
      "pricePerMeter",
      STD_THICKNESSES,
      cutFallback,
    ),
    bendPriceTiers: migrateTable(
      stored?.bendPriceTiers,
      "maxMm",
      "thicknessMm",
      "priceEach",
      STD_THICKNESSES,
      bendFallback,
    ),
    weldPriceTiers: migrateTable(
      weldRaw,
      "legMm",
      "legMm",
      "pricePerMeter",
      STD_LEGS,
      weldFallback,
      isNewFormat,
    ),
  };
  delete out.cutThicknessK;
  delete out.weldLegK;
  return out as unknown as Tariffs;
}

const roundM = (x: number) => Math.round(x * 100) / 100;

export function saveSettings(db: Db, s: Settings): void {
  const stored: Settings =
    s.apiKey === KEY_MASK
      ? { ...s, apiKey: getSettings(db).apiKey } // маска — ключ не трогаем
      : s;
  const out: Settings = {
    ...stored,
    // schema 2 ставим, только если данные уже нового формата (из getSettings) или в них нет старых диапазонов/коэффициентов;
    // старые данные, сохранённые напрямую, не помечаем — при следующем чтении они мигрируют как раньше
    schema: stored.schema === 2 || !hasLegacyTariffs(stored) ? 2 : undefined,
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
