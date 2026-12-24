import fs from "node:fs";
import path from "node:path";
import type { Material, Tariffs } from "./types";
import { defaultTariffs, defaultMaterials, defaultSheet, DEFAULT_MODEL } from "./defaults";
import { encryptSecret, decryptSecret } from "./crypto";
import {
  SCHEMA_VERSION,
  hasLegacyTariffs,
  migrateMaterials,
  migrateTariffs,
  migrateSettingsSnapshot,
  migrateMaterialSnapshot,
  type MigratedSettingsSnapshot,
} from "./migrate";

// реэкспорт для обратной совместимости (тесты и renderer)
export { DEFAULT_MODEL, SCHEMA_VERSION, migrateSettingsSnapshot, migrateMaterialSnapshot };
export type { MigratedSettingsSnapshot };

/** Маска ключа, которую видит интерфейс вместо реального ключа */
export const KEY_MASK = "••••••••";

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
  const prevSchema = typeof s.schema === "number" && Number.isFinite(s.schema) ? s.schema : 0;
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

export function saveSettings(db: Db, s: Settings): void {
  // маска — ключ не трогаем; если к маске дописали символы в поле, это всё ещё
  // не новый ключ (иначе случайная правка молча затирала бы сохранённый ключ)
  const stored: Settings = s.apiKey.includes(KEY_MASK)
    ? { ...s, apiKey: getSettings(db).apiKey }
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
