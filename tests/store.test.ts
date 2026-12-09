import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createSchema, getSettings, saveSettings, listHistory, saveCalculation, updateCalculation, deleteCalculation, type Db } from "../src/core/store";
import { defaultTariffs, defaultMaterials } from "../src/core/defaults";

let dir: string;
let db: Db;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "raschet-test-"));
  db = join(dir, "raschet.json");
  createSchema(db);
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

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
  it("старые настройки без gapByThickness/pierceEach дополняются дефолтами", () => {
    saveSettings(db, {
      apiKey: "k",
      model: "m",
      tariffs: { wasteRate: 0.15, cutPerMeter: 35, bendEach: 40, weldPerMeter: 800, zincPerTon: 36000, markupPct: 0, cutThicknessK: [], weldLegK: [] } as never,
      materials: [],
      sheet: { w: 1000, h: 2000, kerf: 3 },
    } as never);
    const s = getSettings(db);
    expect(s.tariffs.pierceEach).toBe(10);
    expect(s.tariffs.gapByThickness).toHaveLength(4);
    expect(s.sheet.w).toBe(1000);
  });
});

describe("history", () => {
  it("сохранение, чтение, правка, удаление", () => {
    const c = {
      id: "MC-0001",
      title: "Опорная пластина",
      status: "draft" as const,
      createdAt: "2026-12-08T10:00:00Z",
      total: 1880.7,
      qty: 1,
      payload: JSON.stringify({ thicknessMm: 3 }),
    };
    saveCalculation(db, c);
    const list = listHistory(db);
    expect(list).toHaveLength(1);
    expect(list[0].title).toBe("Опорная пластина");
    updateCalculation(db, { ...c, status: "ready" });
    expect(listHistory(db)[0].status).toBe("ready");
    deleteCalculation(db, c.id);
    expect(listHistory(db)).toHaveLength(0);
  });
});
