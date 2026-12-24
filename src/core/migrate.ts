import { BEND_RANGES, type BendRangePrice, type Material, type Tariffs } from "./types";
import { defaultTariffs } from "./defaults";
import { STD_BEND_THICKNESSES, STD_LEGS, STD_THICKNESSES } from "./calc";

/**
 * Чистые функции миграции и нормализации настроек (schema → 3).
 * Модуль не зависит от Node.js — используется и в main (store.ts), и в renderer (Smeta.tsx)
 * для снимков настроек в старых черновиках из истории.
 */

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
export function normalizeExactRows(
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
export function hasLegacyTariffs(
  s: { tariffs?: unknown; materials?: unknown } | null | undefined,
): boolean {
  if (!s || typeof s !== "object") return false;
  if (!s.tariffs || typeof s.tariffs !== "object") return false;
  const t = s.tariffs as Partial<Tariffs> & {
    cutThicknessK?: unknown;
    weldLegK?: unknown;
    bendPriceTiers?: unknown;
    bendEach?: unknown;
  };
  const rows = (v: unknown): Row[] => (Array.isArray(v) ? (v as Row[]) : []);
  if (rows(t.cutThicknessK).length || rows(t.weldLegK).length) return true;
  if ("bendPriceTiers" in t || "bendEach" in t) return true;
  if (!Array.isArray(t.bendPriceRanges) || !t.bendPriceRanges.length) return true;
  const hasMaxMm = (v: unknown) =>
    rows(v).some((r) => r && typeof r === "object" && "maxMm" in r);
  if (hasMaxMm(t.gapByThickness) || hasMaxMm(t.cutPriceTiers)) return true;
  if (rows(t.weldPriceTiers).some((r) => r && typeof r === "object" && ("legMm" in r || "maxMm" in r))) {
    return true;
  }
  for (const m of Array.isArray(s.materials) ? s.materials : []) {
    if (m && typeof m === "object" && hasMaxMm((m as Row).priceTiers)) return true;
  }
  return false;
}

/**
 * Материалы: цены по толщине (старые диапазоны → конкретные толщины),
 * цена врезки (своя или из общих тарифов) и таблица цен сварки по толщине
 * (своя, а для старых настроек — копия общей таблицы сварки).
 */
export function migrateMaterials(
  materials: unknown,
  tariffs: Tariffs,
  prevSchema: number,
): Material[] {
  const fallbackPierce = flatPrice(tariffs.pierceEach) ?? 10;
  const globalWeld = normalizeExactRows(
    tariffs.weldPriceTiers as unknown as Row[],
    "thicknessMm",
    "pricePerMeter",
    ["legLabel"],
  );
  const isNewFormat = prevSchema >= SCHEMA_VERSION;
  return (Array.isArray(materials) ? materials : [])
    .filter((m): m is Material => !!m && typeof m === "object")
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
      // битый или пустой priceTiers (не массив) не должен ронять загрузку настроек
      const tiersRaw: Row[] = Array.isArray(m.priceTiers) ? (m.priceTiers as unknown as Row[]) : [];
      if (!tiersRaw.length) {
        if ("priceTiers" in base) {
          const { priceTiers: _drop, ...rest } = base;
          return rest as Material;
        }
        return base;
      }
      const rows = isOldRanges(tiersRaw, "maxMm")
        ? expandOldRanges(tiersRaw, "maxMm", "thicknessMm", "pricePerTon", STD_THICKNESSES)
        : normalizeExactRows(tiersRaw, "thicknessMm", "pricePerTon");
      if (!rows.length) {
        const { priceTiers: _drop, ...rest } = base;
        return rest as Material;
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

/**
 * Миграция тарифов до schema 3:
 * - старые коэффициенты (резка ×k, сварка ×k) и диапазоны «до/свыше» → прямые цены по толщинам;
 * - гибка: старая таблица по толщине (bendPriceTiers) или плоская цена (bendEach) → три диапазона
 *   полупериметра, внутри каждого — таблица по толщине: базовая цена ×1, ×2, ×3 для 500–1500 и >1500 мм;
 *   плоская цена раскладывается на стандартные толщины гибки (1…8 мм);
 * - сварка: старая таблица по катету (legMm) → та же таблица по толщине металла (числа и цены сохраняются);
 * - наценки операций (cut/bend/weld/zinc) по умолчанию 0 %, битые/отрицательные → 0.
 */
export function migrateTariffs(stored: unknown, d: Tariffs, prevSchema = 0): Tariffs {
  const isNewFormat = prevSchema >= SCHEMA_VERSION;
  const old = (stored && typeof stored === "object" ? stored : {}) as Partial<Tariffs> & {
    cutThicknessK?: unknown;
    weldLegK?: unknown;
    bendPriceTiers?: unknown;
    bendEach?: unknown;
  };

  // --- резка и зазор: старые диапазоны/коэффициенты → конкретные толщины
  // последняя строка старых диапазонов — «свыше»: в JSON Infinity превращается в null
  const isLimit = (v: unknown) => v == null || v === Infinity || Number.isFinite(toNum(v));
  let cutRaw: unknown = old.cutPriceTiers;
  if (!Array.isArray(cutRaw) || !cutRaw.length) {
    const cutK = Array.isArray(old.cutThicknessK)
      ? old.cutThicknessK.filter(
          (r): r is { maxMm: number; k: number } =>
            !!r &&
            typeof r === "object" &&
            isLimit((r as Row).maxMm) &&
            Number.isFinite(toNum((r as Row).k)),
        )
      : [];
    if (cutK.length) {
      cutRaw = cutK.map((r) => ({
        maxMm: r.maxMm == null ? Infinity : Number(r.maxMm),
        pricePerMeter: roundM(Number(r.k) * (flatPrice(old.cutPerMeter) ?? d.cutPerMeter)),
      }));
    }
  }
  const cutFlat = flatPrice(old.cutPerMeter);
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
    old.gapByThickness,
    "maxMm",
    "thicknessMm",
    "gapMm",
    STD_THICKNESSES,
    d.gapByThickness as unknown as Row[],
  );

  // --- сварка: цена по толщине металла (для каждого материала своя, общая таблица — запасная)
  let weldRaw: unknown = old.weldPriceTiers;
  if (!Array.isArray(weldRaw) || !weldRaw.length) {
    const legK = Array.isArray(old.weldLegK)
      ? old.weldLegK.filter(
          (r): r is { legMm: number; k: number } =>
            !!r &&
            typeof r === "object" &&
            isLimit((r as Row).legMm) &&
            Number.isFinite(toNum((r as Row).k)),
        )
      : [];
    if (legK.length) {
      weldRaw = legK.map((r) => ({
        legMm: r.legMm == null ? Infinity : Number(r.legMm),
        pricePerMeter: roundM(Number(r.k) * (flatPrice(old.weldPerMeter) ?? d.weldPerMeter)),
      }));
    }
  }
  const weldFlat = flatPrice(old.weldPerMeter);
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
    bendPriceRanges = normalizeBendRanges(old.bendPriceRanges, defaultBend);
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
    ...old,
    wasteRate: flatPrice(old.wasteRate) ?? d.wasteRate,
    zincPerTon: flatPrice(old.zincPerTon) ?? d.zincPerTon,
    cutPerMeter: cutFlat ?? d.cutPerMeter,
    weldPerMeter: weldFlat ?? d.weldPerMeter,
    pierceEach: flatPrice(old.pierceEach) ?? d.pierceEach,
    markupPct: markup(old.markupPct),
    cutMarkupPct: markup(old.cutMarkupPct),
    bendMarkupPct: markup(old.bendMarkupPct),
    weldMarkupPct: markup(old.weldMarkupPct),
    zincMarkupPct: markup(old.zincMarkupPct),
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

export interface MigratedSettingsSnapshot {
  schema: number;
  tariffs: Tariffs;
  materials: Material[];
}

/**
 * Снимок настроек (например, draft.settings в старом черновике из истории):
 * тарифы и материалы приводятся к schema 3 теми же функциями, что и при чтении хранилища.
 * Модуль чистый, поэтому доступен в renderer.
 */
export function migrateSettingsSnapshot(raw: unknown): MigratedSettingsSnapshot {
  const s =
    raw && typeof raw === "object"
      ? (raw as { schema?: unknown; tariffs?: unknown; materials?: unknown })
      : {};
  const prevSchema = typeof s.schema === "number" && Number.isFinite(s.schema) ? s.schema : 0;
  const tariffs = migrateTariffs(s.tariffs, defaultTariffs(), prevSchema);
  const materials = migrateMaterials(s.materials, tariffs, prevSchema);
  return { schema: SCHEMA_VERSION, tariffs, materials };
}

/** Отдельный снимок материала из старого черновика (если его нет в снимке настроек) */
export function migrateMaterialSnapshot(
  material: Material | null | undefined,
  tariffs: Tariffs,
  prevSchema: number,
): Material | null {
  if (!material || typeof material !== "object") return null;
  return migrateMaterials([material], tariffs, prevSchema)[0] ?? material;
}
