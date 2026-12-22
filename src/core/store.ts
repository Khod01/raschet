import fs from "node:fs";
import path from "node:path";
import type { Material, Tariffs } from "./types";
import { defaultTariffs, defaultMaterials, defaultSheet, DEFAULT_MODEL } from "./defaults";

// реэкспорт для обратной совместимости (тесты, экран настроек)
export { DEFAULT_MODEL };
import { encryptSecret, decryptSecret } from "./crypto";

/** Маска ключа, которую видит интерфейс вместо реального ключа */
export const KEY_MASK = "••••••••";

/** Чистит таблицу порогов: нечисловые пороги в середине выбрасываются, последний — всегда «выше» */
function normalizeTiers<T>(arr: T[], key: keyof T): T[] {
  const clean = arr.filter((r, i) => {
    if (i === arr.length - 1) return true;
    const v = r[key] as unknown as number | null | undefined;
    return v != null && Number.isFinite(v);
  });
  if (!clean.length) return clean;
  const last = clean[clean.length - 1];
  const v = last[key] as unknown as number | null | undefined;
  if (v !== Infinity) {
    // последний порог — всегда «выше»
    clean[clean.length - 1] = { ...last, [key]: Infinity };
  }
  return clean;
}

/** Хранилище — JSON-файл в userData (без нативных модулей, проще сборка .exe) */
export type Db = string;

export interface Settings {
  apiKey: string;
  model: string;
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
    // модель зафиксирована: выбор пользователю недоступен
    model: DEFAULT_MODEL,
    sheet: s.sheet ?? defaultSheet(),
    tariffs: migrateTariffs(s.tariffs, d),
  };
  // Infinity при записи в JSON становится null — восстанавливаем «выше» у материалов
  full.materials = full.materials.map((m) =>
    m.priceTiers?.length
      ? { ...m, priceTiers: normalizeTiers(m.priceTiers, "maxMm") }
      : m,
  );
  full.apiKey = decryptSecret(full.apiKey);
  if (opts?.maskKey && full.apiKey) full.apiKey = KEY_MASK;
  return full;
}

/** Старые коэффициенты (резка ×k, сварка ×k) → прямые цены ₽/м; Infinity в JSON стал null → возвращаем */
function migrateTariffs(stored: Partial<Tariffs> | undefined, d: Tariffs): Tariffs {
  const old = (stored ?? {}) as Partial<Tariffs> & {
    cutThicknessK?: { maxMm: number; k: number }[];
    weldLegK?: { legMm: number; k: number }[];
  };
  let cutTiers = stored?.cutPriceTiers?.length ? stored.cutPriceTiers : [];
  let weldTiers = stored?.weldPriceTiers?.length ? stored.weldPriceTiers : [];
  if (!cutTiers.length && old.cutThicknessK?.length) {
    cutTiers = old.cutThicknessK.map((r) => ({
      maxMm: r.maxMm,
      pricePerMeter: roundM(r.k * (stored?.cutPerMeter ?? d.cutPerMeter)),
    }));
  }
  if (!weldTiers.length && old.weldLegK?.length) {
    weldTiers = old.weldLegK.map((r) => ({
      legMm: r.legMm,
      pricePerMeter: roundM(r.k * (stored?.weldPerMeter ?? d.weldPerMeter)),
    }));
  }
  return {
    ...d,
    ...stored,
    pierceEach: stored?.pierceEach ?? d.pierceEach,
    gapByThickness: normalizeTiers(
      stored?.gapByThickness?.length ? stored.gapByThickness : d.gapByThickness,
      "maxMm",
    ),
    cutPriceTiers: normalizeTiers(cutTiers, "maxMm"),
    weldPriceTiers: normalizeTiers(weldTiers, "legMm"),
    cutThicknessK: undefined,
    weldLegK: undefined,
  } as unknown as Tariffs;
}

const roundM = (x: number) => Math.round(x * 100) / 100;

export function saveSettings(db: Db, s: Settings): void {
  const stored: Settings =
    s.apiKey === KEY_MASK
      ? { ...s, apiKey: getSettings(db).apiKey } // маска — ключ не трогаем
      : s;
  const out: Settings = {
    ...stored,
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
