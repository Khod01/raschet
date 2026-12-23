import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createSchema, getSettings, saveSettings, listHistory, saveCalculation, updateCalculation, deleteCalculation, DEFAULT_MODEL, type Db, KEY_MASK } from "../src/core/store";
import { materialPrice, gapFor, weldPrice, bendPrice, cutPrice } from "../src/core/calc";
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
    expect(s.model).toBe(DEFAULT_MODEL);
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
    const d = defaultTariffs();
    expect(s.tariffs.pierceEach).toBe(10);
    expect(s.tariffs.gapByThickness).toEqual(d.gapByThickness);
    expect(s.tariffs.gapByThickness).toHaveLength(12);
    // плоские цены сохранены: резка 35 ₽/м и сварка 800 ₽/м для всех толщин/катетов
    expect(s.tariffs.cutPriceTiers).toHaveLength(12);
    expect(s.tariffs.cutPriceTiers.every((r) => r.pricePerMeter === 35)).toBe(true);
    expect(s.tariffs.weldPriceTiers).toHaveLength(6);
    expect(s.tariffs.weldPriceTiers.every((r) => r.pricePerMeter === 800)).toBe(true);
    // гибка не менялась (bendEach = дефолт 40) → новая дефолтная таблица по толщинам
    expect(s.tariffs.bendPriceTiers).toEqual(d.bendPriceTiers);
    expect(s.sheet.w).toBe(1000);
  });
  it("старые пользовательские плоские цены (bendEach, cutPerMeter, weldPerMeter) не теряются при миграции", () => {
    saveSettings(db, {
      apiKey: "",
      model: DEFAULT_MODEL,
      tariffs: {
        wasteRate: 0.2,
        cutPerMeter: 50,
        bendEach: 55,
        weldPerMeter: 900,
        zincPerTon: 36000,
        markupPct: 5,
      } as never,
      materials: [],
      sheet: { w: 1250, h: 2500, kerf: 3 },
    } as never);
    const s = getSettings(db);
    expect(cutPrice(s.tariffs, 1)).toBe(50);
    expect(cutPrice(s.tariffs, 10)).toBe(50);
    expect(cutPrice(s.tariffs, 20)).toBe(50);
    expect(bendPrice(s.tariffs, 2)).toBe(55);
    expect(bendPrice(s.tariffs, 3)).toBe(55);
    expect(bendPrice(s.tariffs, 16)).toBe(55);
    expect(weldPrice(s.tariffs, 3)).toBe(900);
    expect(weldPrice(s.tariffs, 6)).toBe(900);
    expect(s.tariffs.wasteRate).toBe(0.2);
    expect(s.tariffs.markupPct).toBe(5);
  });
  it("отрицательные/битые старые плоские цены не засеваются — берутся дефолты", () => {
    saveSettings(db, {
      apiKey: "",
      model: DEFAULT_MODEL,
      tariffs: {
        wasteRate: 0.15,
        cutPerMeter: -5,
        bendEach: -2,
        weldPerMeter: null as unknown as number,
        zincPerTon: 36000,
        markupPct: 0,
      } as never,
      materials: [],
      sheet: { w: 1250, h: 2500, kerf: 3 },
    } as never);
    const s = getSettings(db);
    const d = defaultTariffs();
    expect(cutPrice(s.tariffs, 3)).toBe(35);
    expect(weldPrice(s.tariffs, 4)).toBe(800);
    expect(bendPrice(s.tariffs, 3)).toBe(40);
    expect(bendPrice(s.tariffs, 8)).toBe(90);
    expect(s.tariffs.cutPriceTiers).toEqual(d.cutPriceTiers);
    expect(s.tariffs.weldPriceTiers).toEqual(d.weldPriceTiers);
  });
  it("старые коэффициенты конвертируются в прямые цены для конкретных толщин (резка 35×0.8=28 ₽/м)", () => {
    saveSettings(db, {
      apiKey: "",
      model: DEFAULT_MODEL,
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
    expect(s.tariffs.cutPriceTiers).toHaveLength(12);
    expect(s.tariffs.cutPriceTiers.filter((r) => r.thicknessMm <= 2).map((r) => r.pricePerMeter)).toEqual([28, 28, 28]);
    expect(s.tariffs.cutPriceTiers.filter((r) => r.thicknessMm > 2).every((r) => r.pricePerMeter === 70)).toBe(true);
    expect(s.tariffs.weldPriceTiers).toEqual([
      { legMm: 3, pricePerMeter: 640 },
      { legMm: 4, pricePerMeter: 1360 },
      { legMm: 5, pricePerMeter: 1360 },
      { legMm: 6, pricePerMeter: 1360 },
      { legMm: 8, pricePerMeter: 1360 },
      { legMm: 10, pricePerMeter: 1360 },
    ]);
  });
  it("старые диапазоны «до/свыше» (как в raschet.json) конвертируются в конкретные толщины с сохранением цен", () => {
    saveSettings(db, {
      apiKey: "",
      model: DEFAULT_MODEL,
      tariffs: {
        wasteRate: 0.15,
        cutPerMeter: 35,
        bendEach: 40,
        weldPerMeter: 800,
        zincPerTon: 36000,
        markupPct: 0,
        pierceEach: 10,
        gapByThickness: [
          { maxMm: 2, gapMm: 3 },
          { maxMm: 6, gapMm: 5 },
          { maxMm: 12, gapMm: 6 },
          { maxMm: null, gapMm: 8 }, // Infinity в JSON стал null
        ],
        cutPriceTiers: [
          { maxMm: 2, pricePerMeter: 28 },
          { maxMm: 6, pricePerMeter: 35 },
          { maxMm: 12, pricePerMeter: 49 },
          { maxMm: null, pricePerMeter: 70 },
        ],
        weldPriceTiers: [
          { legMm: 3, pricePerMeter: 640 },
          { legMm: 4, pricePerMeter: 800 },
          { legMm: 5, pricePerMeter: 1040 },
          { legMm: null, pricePerMeter: 1360 },
        ],
      } as never,
      materials: [
        {
          id: "st3",
          name: "Ст3",
          density: 7850,
          pricePerTon: 75000,
          priceTiers: [
            { maxMm: 2, pricePerTon: 80000 },
            { maxMm: 4, pricePerTon: 75000 },
            { maxMm: 8, pricePerTon: 72000 },
            { maxMm: null, pricePerTon: 70000 },
          ],
          noZinc: false,
        },
        {
          id: "alu",
          name: "Алюминий",
          density: 2700,
          pricePerTon: 320000,
          priceTiers: [{ maxMm: null, pricePerTon: 320000 }],
          noZinc: true,
        },
      ],
      sheet: { w: 1250, h: 2500, kerf: 3 },
    } as never);
    const s = getSettings(db);
    // старых полей maxMm/Infinity больше нет
    expect(JSON.stringify(s.tariffs)).not.toContain("maxMm");
    expect(JSON.stringify(s.materials)).not.toContain("maxMm");
    // цены резки сохранились для стандартных толщин: ≤2 → 28, 3–6 → 35, 8–12 → 49, 16–20 → 70
    const cut = (mm: number) => s.tariffs.cutPriceTiers.find((r) => r.thicknessMm === mm)!.pricePerMeter;
    expect([cut(1), cut(1.5), cut(2), cut(3), cut(6), cut(8), cut(12), cut(16), cut(20)]).toEqual([
      28, 28, 28, 35, 35, 49, 49, 70, 70,
    ]);
    // зазор: ≤2 → 3, 3–6 → 5, 8–12 → 6, 16–20 → 8
    expect([gapFor(s.tariffs, 2), gapFor(s.tariffs, 3), gapFor(s.tariffs, 6), gapFor(s.tariffs, 8), gapFor(s.tariffs, 16)]).toEqual([
      3, 5, 5, 6, 8,
    ]);
    // сварка: 3 → 640, 4 → 800, 5 → 1040, 6+ → 1360
    expect([weldPrice(s.tariffs, 3), weldPrice(s.tariffs, 4), weldPrice(s.tariffs, 5), weldPrice(s.tariffs, 6), weldPrice(s.tariffs, 10)]).toEqual([
      640, 800, 1040, 1360, 1360,
    ]);
    // гибка: старых настроек не было — дефолтная таблица по толщинам
    expect(bendPrice(s.tariffs, 3)).toBe(40);
    expect(bendPrice(s.tariffs, 8)).toBe(90);
    // материал: старые диапазоны → конкретные толщины
    expect(materialPrice(s.materials[0], 2)).toBe(80000);
    expect(materialPrice(s.materials[0], 3)).toBe(75000);
    expect(materialPrice(s.materials[0], 5)).toBe(72000);
    expect(materialPrice(s.materials[0], 8)).toBe(72000);
    expect(materialPrice(s.materials[0], 10)).toBe(70000);
    expect(materialPrice(s.materials[0], 16)).toBe(70000);
    // материал с одной ценой «любая толщина» не получает лишнюю таблицу из 12 одинаковых строк
    expect(s.materials[1].priceTiers).toBeUndefined();
    expect(materialPrice(s.materials[1], 5)).toBe(320000);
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
  it("новый формат таблиц: цены по толщинам переживают сохранение и перезапуск", () => {
    const s = getSettings(db);
    s.materials[0].priceTiers = [
      { thicknessMm: 2, pricePerTon: 80000 },
      { thicknessMm: 8, pricePerTon: 72000 },
      { thicknessMm: 12, pricePerTon: 70000 },
    ];
    s.tariffs.cutPriceTiers = [
      { thicknessMm: 2, pricePerMeter: 28 },
      { thicknessMm: 10, pricePerMeter: 49 },
    ];
    s.tariffs.bendPriceTiers = [
      { thicknessMm: 2, priceEach: 30 },
      { thicknessMm: 6, priceEach: 70 },
    ];
    s.tariffs.weldPriceTiers = [{ legMm: 4, pricePerMeter: 850 }];
    saveSettings(db, s);
    const s2 = getSettings(db);
    expect(s2.materials[0].priceTiers).toEqual([
      { thicknessMm: 2, pricePerTon: 80000 },
      { thicknessMm: 8, pricePerTon: 72000 },
      { thicknessMm: 12, pricePerTon: 70000 },
    ]);
    expect(materialPrice(s2.materials[0], 12)).toBe(70000);
    expect(materialPrice(s2.materials[0], 9)).toBe(72000); // ближе к 8, чем к 12
    expect(cutPrice(s2.tariffs, 10)).toBe(49);
    expect(bendPrice(s2.tariffs, 6)).toBe(70);
    expect(weldPrice(s2.tariffs, 4)).toBe(850);
    const raw = readFileSync(db, "utf8");
    expect(raw).not.toContain("Infinity");
    expect(raw).not.toContain("maxMm");
  });
  it("в файле настроек нет старых ключей коэффициентов; битые строки таблиц выбрасываются и сортируются", () => {
    const s = getSettings(db);
    s.materials[0].priceTiers = [
      { thicknessMm: 8, pricePerTon: 72000 },
      { thicknessMm: 2, pricePerTon: 80000 },
    ];
    saveSettings(db, s);
    const raw = readFileSync(db, "utf8");
    expect(raw).not.toContain("cutThicknessK");
    expect(raw).not.toContain("weldLegK");
    const s3 = getSettings(db);
    // битая строка (null из JSON) выбрасывается нормализацией, дубли убираются, порядок — по возрастанию толщины
    s3.tariffs.cutPriceTiers = [
      { thicknessMm: 6, pricePerMeter: 35 },
      { thicknessMm: null as unknown as number, pricePerMeter: 60 },
      { thicknessMm: 2, pricePerMeter: 28 },
      { thicknessMm: 4, pricePerMeter: null as unknown as number },
      { thicknessMm: 5, pricePerMeter: -10 },
      { thicknessMm: 6, pricePerMeter: 99 },
    ];
    saveSettings(db, s3);
    const s5 = getSettings(db);
    expect(s5.tariffs.cutPriceTiers).toEqual([
      { thicknessMm: 2, pricePerMeter: 28 },
      { thicknessMm: 6, pricePerMeter: 35 },
    ]);
    expect(s5.materials[0].priceTiers).toEqual([
      { thicknessMm: 2, pricePerTon: 80000 },
      { thicknessMm: 8, pricePerTon: 72000 },
    ]);
  });
  it("битая строка legMm: null в новом формате сварки не превращает всю таблицу в старые диапазоны", () => {
    const s = getSettings(db);
    s.tariffs.weldPriceTiers = [
      { legMm: 5, pricePerMeter: 1040 },
      { legMm: 3, pricePerMeter: 640 },
      { legMm: null as unknown as number, pricePerMeter: 1360 },
    ];
    saveSettings(db, s);
    const s2 = getSettings(db);
    // null-строка отброшена, остальные отсортированы и цены не уехали на чужие катеты
    expect(s2.tariffs.weldPriceTiers).toEqual([
      { legMm: 3, pricePerMeter: 640 },
      { legMm: 5, pricePerMeter: 1040 },
    ]);
    expect(weldPrice(s2.tariffs, 3)).toBe(640);
    expect(weldPrice(s2.tariffs, 5)).toBe(1040);
  });
  it("отсортированная таблица сварки нового формата с битой строкой legMm: null не считается старыми диапазонами", () => {
    const s = getSettings(db);
    expect(s.schema).toBe(2);
    s.tariffs.weldPriceTiers = [
      { legMm: 3, pricePerMeter: 640 },
      { legMm: 5, pricePerMeter: 1040 },
      { legMm: null as unknown as number, pricePerMeter: 1360 },
    ];
    saveSettings(db, s);
    const s2 = getSettings(db);
    // null-строка отброшена, таблица осталась точными катетами 3 и 5 (не «до 3 / до 5 / свыше»)
    expect(s2.tariffs.weldPriceTiers).toEqual([
      { legMm: 3, pricePerMeter: 640 },
      { legMm: 5, pricePerMeter: 1040 },
    ]);
    expect(weldPrice(s2.tariffs, 3)).toBe(640);
    expect(weldPrice(s2.tariffs, 5)).toBe(1040);
    expect(weldPrice(s2.tariffs, 6)).toBe(1040); // ближайший катет 5, а не «свыше» 1360
  });
  it("устаревшая модель мигрирует на дефолтную", () => {
    const s = getSettings(db);
    s.model = "subq-savant-1.4-free";
    saveSettings(db, s);
    expect(getSettings(db).model).toBe(DEFAULT_MODEL);
  });
  it("модель зафиксирована: попытка сохранить другую игнорируется", () => {
    const s = getSettings(db);
    s.model = "glm-5.3-flash";
    saveSettings(db, s);
    expect(getSettings(db).model).toBe(DEFAULT_MODEL);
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
