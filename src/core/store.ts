import fs from "node:fs";
import path from "node:path";
import type { Material, Tariffs } from "./types";
import { defaultTariffs, defaultMaterials, defaultSheet } from "./defaults";
import { encryptSecret, decryptSecret } from "./crypto";

/** Маска ключа, которую видит интерфейс вместо реального ключа */
export const KEY_MASK = "••••••••";

/** Модель ИИ по умолчанию (дешёвая, доступна в регионе, читает чертежи) */
export const DEFAULT_MODEL = "gpt-6-luna";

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
    tariffs: {
      ...d,
      ...s.tariffs,
      pierceEach: s.tariffs?.pierceEach ?? d.pierceEach,
      gapByThickness: s.tariffs?.gapByThickness?.length ? s.tariffs.gapByThickness : d.gapByThickness,
    },
  };
  full.apiKey = decryptSecret(full.apiKey);
  if (opts?.maskKey && full.apiKey) full.apiKey = KEY_MASK;
  return full;
}

export function saveSettings(db: Db, s: Settings): void {
  const stored: Settings =
    s.apiKey === KEY_MASK
      ? { ...s, apiKey: getSettings(db).apiKey } // маска — ключ не трогаем
      : s;
  const out: Settings = {
    ...stored,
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
