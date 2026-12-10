import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createSchema, getSettings, saveSettings, listHistory, saveCalculation, updateCalculation, deleteCalculation, type Db, KEY_MASK } from "../src/core/store";
import { materialPrice } from "../src/core/calc";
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
    expect(s.model).toBe("gpt-6-luna");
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
  it("старые коэффициенты конвертируются в прямые цены (резка 35×0.8=28 ₽/м)", () => {
    saveSettings(db, {
      apiKey: "",
      model: "gpt-6-luna",
      tariffs: {
        wasteRate: 0.15,
        cutPerMeter: 35,
        bendEach: 40,
        weldPerMeter: 800,
        zincPerTon: 36000,
        markupPct: 0,
        cutThicknessK: [
          { maxMm: 2, k: 0.8 },
          { maxMm: Infinity, k: 2.0 },
        ],
        weldLegK: [
          { legMm: 3, k: 0.8 },
          { legMm: Infinity, k: 1.7 },
        ],
      } as never,
      materials: [],
      sheet: { w: 1250, h: 2500, kerf: 3 },
    } as never);
    const s = getSettings(db);
    expect(s.tariffs.cutPriceTiers).toEqual([
      { maxMm: 2, pricePerMeter: 28 },
      { maxMm: Infinity, pricePerMeter: 70 },
    ]);
    expect(s.tariffs.weldPriceTiers).toEqual([
      { legMm: 3, pricePerMeter: 640 },
      { legMm: Infinity, pricePerMeter: 1360 },
    ]);
  });
  it("ключ шифруется в файле и не читается глазами", () => {
    const s = getSettings(db);
    s.apiKey = "oc_sk_secret123456789";
    saveSettings(db, s);
    const raw = readFileSync(db, "utf8");
    expect(raw).not.toContain("oc_sk_secret123456789");
    expect(getSettings(db).apiKey).toBe("oc_sk_secret123456789");
  });
  it("маска: рендерер не получает реальный ключ, а при сохранении маски ключ сохраняется", () => {
    const s = getSettings(db);
    s.apiKey = "oc_sk_realkey9876";
    saveSettings(db, s);
    const masked = getSettings(db, { maskKey: true });
    expect(masked.apiKey).toBe(KEY_MASK);
    // рендерер сохранил настройки с маской — ключ не затёрся
    saveSettings(db, masked);
    expect(getSettings(db).apiKey).toBe("oc_sk_realkey9876");
  });
  it("Infinity в priceTiers материалов переживает сохранение и перезапуск", () => {
    const s = getSettings(db);
    s.materials[0].priceTiers = [
      { maxMm: 8, pricePerTon: 72000 },
      { maxMm: Infinity, pricePerTon: 70000 },
    ];
    saveSettings(db, s);
    // перечитали после «перезапуска» — последний диапазон должен остаться «выше»
    const s2 = getSettings(db);
    expect(s2.materials[0].priceTiers![1].maxMm).toBe(Infinity);
    // 10 мм > 8 → цена из последнего диапазона 70 000, а не базовая 75 000
    expect(materialPrice(s2.materials[0], 10)).toBe(70000);
  });
  it("в файле настроек нет старых ключей коэффициентов и битых порогов в середине", () => {
    const s = getSettings(db);
    s.materials[0].priceTiers = [
      { maxMm: 8, pricePerTon: 72000 },
      { maxMm: Infinity, pricePerTon: 70000 },
    ];
    saveSettings(db, s);
    const raw = readFileSync(db, "utf8");
    expect(raw).not.toContain("cutThicknessK");
    expect(raw).not.toContain("weldLegK");
    // битый порог в середине (null из JSON) выбрасывается нормализацией
    const s3 = getSettings(db);
    s3.tariffs.cutPriceTiers = [
      { maxMm: 2, pricePerMeter: 28 },
      { maxMm: null as unknown as number, pricePerMeter: 60 },
      { maxMm: Infinity, pricePerMeter: 70 },
    ];
    // нормализация на чтении выбрасывает средний битый порог
    const s4 = getSettings(db, { maskKey: true });
    // сохраняем через полный цикл: load → migrate → normalize отбрасывает null-порог
    saveSettings(db, s3);
    const s5 = getSettings(db);
    expect(s5.tariffs.cutPriceTiers.some((t) => !Number.isFinite(t.maxMm) && t.maxMm !== Infinity)).toBe(false);
    expect(s5.tariffs.cutPriceTiers[s5.tariffs.cutPriceTiers.length - 1].maxMm).toBe(Infinity);
  });
  it("устаревшая модель (недоступна в регионе) мигрирует на gpt-6-luna", () => {
    const s = getSettings(db);
    s.model = "subq-savant-1.4-free";
    saveSettings(db, s);
    expect(getSettings(db).model).toBe("gpt-6-luna");
  });
  it("модель зафиксирована: попытка сохранить другую игнорируется", () => {
    const s = getSettings(db);
    s.model = "glm-5.3-flash";
    saveSettings(db, s);
    expect(getSettings(db).model).toBe("gpt-6-luna");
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
