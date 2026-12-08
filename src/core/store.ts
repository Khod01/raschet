import Database from "better-sqlite3";
import type { Material, Tariffs } from "./types";
import { defaultTariffs, defaultMaterials } from "./defaults";

export type Db = typeof Database;

export interface Settings {
  apiKey: string;
  model: string;
  tariffs: Tariffs;
  materials: Material[];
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

export function createSchema(db: Db): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS history (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      status TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      total REAL NOT NULL,
      qty INTEGER NOT NULL,
      payload TEXT NOT NULL
    );
  `);
}

export function getSettings(db: Db): Settings {
  const row = db.prepare("SELECT value FROM settings WHERE key = 'app'").get() as
    | { value: string }
    | undefined;
  if (!row) {
    return { apiKey: "", model: "subq-savant-1.4-free", tariffs: defaultTariffs(), materials: defaultMaterials() };
  }
  return JSON.parse(row.value) as Settings;
}

export function saveSettings(db: Db, s: Settings): void {
  db.prepare(
    "INSERT INTO settings (key, value) VALUES ('app', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
  ).run(JSON.stringify(s));
}

const rowToCalc = (r: { id: string; title: string; status: string; createdAt: string; total: number; qty: number; payload: string }): Calculation => ({
  ...r,
  status: r.status as Calculation["status"],
});

export function listHistory(db: Db): Calculation[] {
  return (
    db
      .prepare("SELECT * FROM history ORDER BY createdAt DESC")
      .all()
      .map(rowToCalc) as Calculation[]
  );
}

export function saveCalculation(db: Db, c: Calculation): void {
  db.prepare(
    "INSERT INTO history (id, title, status, createdAt, total, qty, payload) VALUES (@id, @title, @status, @createdAt, @total, @qty, @payload)",
  ).run(c);
}

export function updateCalculation(db: Db, c: Calculation): void {
  db.prepare(
    "UPDATE history SET title = @title, status = @status, total = @total, qty = @qty, payload = @payload WHERE id = @id",
  ).run(c);
}

export function deleteCalculation(db: Db, id: string): void {
  db.prepare("DELETE FROM history WHERE id = ?").run(id);
}
