import { describe, it, expect, beforeEach } from "vitest";
import Database from "better-sqlite3";
import { createSchema, getSettings, saveSettings, listHistory, saveCalculation, updateCalculation, deleteCalculation, type Db } from "../src/core/store";
import { defaultTariffs, defaultMaterials } from "../src/core/defaults";

let db: Db;

beforeEach(() => {
  db = new Database(":memory:") as unknown as Db;
  createSchema(db);
});
describe("settings", () => {
  it("дефолтные настройки при первом запуске", () => {
    const s = getSettings(db);
    expect(s.apiKey).toBe("");
    expect(s.model).toBe("subq-savant-1.4-free");
    expect(s.tariffs).toEqual(defaultTariffs());
    expect(s.materials).toEqual(defaultMaterials());
  });
  it("round-trip: сохранение и чтение", () => {
    const s = getSettings(db);
    s.apiKey = "oc_sk_test";
    s.tariffs.cutPerMeter = 50;
    saveSettings(db, s);
    const s2 = getSettings(db);
    expect(s2.apiKey).toBe("oc_sk_test");
    expect(s2.tariffs.cutPerMeter).toBe(50);
  });
});

describe("history", () => {
  it("сохранение и чтение расчёта", () => {
    const c = {
      id: "MC-0001",
      title: "Опорная пластина",
      status: "draft",
      createdAt: "2026-12-08T10:00:00Z",
      total: 1880.7,
      qty: 1,
      payload: JSON.stringify({ thicknessMm: 3 }),
    };
    saveCalculation(db, c as never);
    const list = listHistory(db);
    expect(list).toHaveLength(1);
    expect(list[0].title).toBe("Опорная пластина");
    updateCalculation(db, { ...c, status: "ready" } as never);
    expect(listHistory(db)[0].status).toBe("ready");
    deleteCalculation(db, c.id);
    expect(listHistory(db)).toHaveLength(0);
  });
});
