import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  createSchema,
  getSettings,
  saveSettings,
  listHistory,
  saveCalculation,
  updateCalculation,
  deleteCalculation,
  DEFAULT_MODEL,
  type Db,
  KEY_MASK,
} from "../src/core/store";
import {
  materialPrice,
  gapFor,
  weldPrice,
  bendPrice,
  cutPrice,
  piercePrice,
  zincPrice,
} from "../src/core/calc";
import { defaultTariffs, defaultMaterials } from "../src/core/defaults";
import { migrateSettingsSnapshot, migrateMaterialSnapshot } from "../src/core/migrate";
import type { Material, Tariffs } from "../src/core/types";

let dir: string;
let db: Db;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "raschet-test-"));
  db = join(dir, "raschet.json");
  createSchema(db);
});

afterEach(() => rmSync(dir, { recursive: true, force: true }));

/** Читает сохранённый JSON настроек (после saveSettings) */
const readStoredSettings = (file: Db) =>
  JSON.parse(readFileSync(file, "utf8")).settings as Record<string, unknown>;

describe("settings", () => {
  it("дефолтные настройки при первом запуске", () => {
    const s = getSettings(db);
    expect(s.apiKey).toBe("");
    expect(s.model).toBe(DEFAULT_MODEL);
    expect(s.schema).toBe(3);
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

  it("старые настройки без gapByThickness/pierceEach/таблиц дополняются дефолтами (schema 0)", () => {
    saveSettings(db, {
      apiKey: "k",
      model: "m",
      tariffs: {
        wasteRate: 0.15,
        cutPerMeter: 35,
        bendEach: 40,
        weldPerMeter: 800,
        zincPerTon: 36000,
        markupPct: 0,
        cutThicknessK: [],
        weldLegK: [],
      } as never,
      materials: [],
      sheet: { w: 1000, h: 2000, kerf: 3 },
    } as never);
    const s = getSettings(db);
    const d = defaultTariffs();
    expect(s.tariffs.pierceEach).toBe(10);
    expect(s.tariffs.gapByThickness).toEqual(d.gapByThickness);
    expect(s.tariffs.gapByThickness).toHaveLength(12);
    // плоские цены сохранены: резка 35 ₽/м и сварка 800 ₽/м для всех толщин
    expect(s.tariffs.cutPriceTiers).toHaveLength(12);
    expect(s.tariffs.cutPriceTiers.every((r) => r.pricePerMeter === 35)).toBe(true);
    expect(s.tariffs.weldPriceTiers).toHaveLength(12);
    expect(s.tariffs.weldPriceTiers.every((r) => r.pricePerMeter === 800)).toBe(true);
    expect(s.tariffs.weldPriceTiers[0]).toEqual({ thicknessMm: 1, pricePerMeter: 800 });
    // гибка: плоская цена 40 раскладывается на 3 диапазона полупериметра × 8 толщин (×1, ×2, ×3)
    expect(s.tariffs.bendPriceRanges.map((r) => r.maxHalfPerimMm)).toEqual([499, 1500, 3000]);
    for (const r of s.tariffs.bendPriceRanges) {
      expect(r.tiers.map((t) => t.thicknessMm)).toEqual([1, 1.5, 2, 3, 4, 5, 6, 8]);
    }
    expect(s.tariffs.bendPriceRanges[0].tiers.every((t) => t.priceEach === 40)).toBe(true);
    expect(s.tariffs.bendPriceRanges[1].tiers.every((t) => t.priceEach === 80)).toBe(true);
    expect(s.tariffs.bendPriceRanges[2].tiers.every((t) => t.priceEach === 120)).toBe(true);
    expect(bendPrice(s.tariffs, 5, 100)).toBe(40);
    expect(bendPrice(s.tariffs, 5, 800)).toBe(80);
    expect(bendPrice(s.tariffs, 5, 2000)).toBe(120);
    // наценки операций по умолчанию 0
    expect([s.tariffs.cutMarkupPct, s.tariffs.bendMarkupPct, s.tariffs.weldMarkupPct, s.tariffs.zincMarkupPct]).toEqual([
      0, 0, 0, 0,
    ]);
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
    expect(bendPrice(s.tariffs, 2, 100)).toBe(55);
    expect(bendPrice(s.tariffs, 16, 100)).toBe(55);
    expect(bendPrice(s.tariffs, 2, 700)).toBe(110);
    expect(bendPrice(s.tariffs, 2, 2500)).toBe(165);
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
    expect(bendPrice(s.tariffs, 3, 100)).toBe(40);
    expect(bendPrice(s.tariffs, 8, 100)).toBe(90);
    expect(bendPrice(s.tariffs, 3, 800)).toBe(80);
    expect(s.tariffs.cutPriceTiers).toEqual(d.cutPriceTiers);
    expect(s.tariffs.weldPriceTiers).toEqual(d.weldPriceTiers);
    expect(s.tariffs.bendPriceRanges).toEqual(d.bendPriceRanges);
  });

  it("старые коэффициенты конвертируются в прямые цены по толщинам (резка и сварка)", () => {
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
    // старая таблица по катетам стала таблицей по толщине металла (числа и цены те же)
    expect(s.tariffs.weldPriceTiers).toEqual([
      { thicknessMm: 3, pricePerMeter: 640 },
      { thicknessMm: 4, pricePerMeter: 1360 },
      { thicknessMm: 5, pricePerMeter: 1360 },
      { thicknessMm: 6, pricePerMeter: 1360 },
      { thicknessMm: 8, pricePerMeter: 1360 },
      { thicknessMm: 10, pricePerMeter: 1360 },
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
    // старых полей maxMm/Infinity/legMm больше нет
    expect(JSON.stringify(s.tariffs)).not.toContain("maxMm");
    expect(JSON.stringify(s.materials)).not.toContain("maxMm");
    expect(JSON.stringify(s.tariffs)).not.toContain("legMm");
    // цены резки сохранились для стандартных толщин: ≤2 → 28, 3–6 → 35, 8–12 → 49, 16–20 → 70
    const cut = (mm: number) => s.tariffs.cutPriceTiers.find((r) => r.thicknessMm === mm)!.pricePerMeter;
    expect([cut(1), cut(1.5), cut(2), cut(3), cut(6), cut(8), cut(12), cut(16), cut(20)]).toEqual([
      28, 28, 28, 35, 35, 49, 49, 70, 70,
    ]);
    // зазор: ≤2 → 3, 3–6 → 5, 8–12 → 6, 16–20 → 8
    expect([gapFor(s.tariffs, 2), gapFor(s.tariffs, 3), gapFor(s.tariffs, 6), gapFor(s.tariffs, 8), gapFor(s.tariffs, 16)]).toEqual([
      3, 5, 5, 6, 8,
    ]);
    // сварка: старые диапазоны по катетам (3, 4, 5 и «свыше» 6) стали толщинами 3,4,5,6,8,10
    expect(s.tariffs.weldPriceTiers).toEqual([
      { thicknessMm: 3, pricePerMeter: 640 },
      { thicknessMm: 4, pricePerMeter: 800 },
      { thicknessMm: 5, pricePerMeter: 1040 },
      { thicknessMm: 6, pricePerMeter: 1360 },
      { thicknessMm: 8, pricePerMeter: 1360 },
      { thicknessMm: 10, pricePerMeter: 1360 },
    ]);
    expect([weldPrice(s.tariffs, 3), weldPrice(s.tariffs, 4), weldPrice(s.tariffs, 5), weldPrice(s.tariffs, 6), weldPrice(s.tariffs, 10)]).toEqual([
      640, 800, 1040, 1360, 1360,
    ]);
    // гибка: старая плоская цена 40 → три диапазона (40 / 80 / 120) по 8 стандартным толщинам
    expect(s.tariffs.bendPriceRanges.map((r) => r.maxHalfPerimMm)).toEqual([499, 1500, 3000]);
    expect(bendPrice(s.tariffs, 3, 100)).toBe(40);
    expect(bendPrice(s.tariffs, 8, 100)).toBe(40);
    expect(bendPrice(s.tariffs, 3, 800)).toBe(80);
    expect(bendPrice(s.tariffs, 3, 2000)).toBe(120);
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
    // врезка и таблица сварки по толщине появились у каждого материала (копия общей таблицы сварки)
    for (const m of s.materials) {
      expect(m.pierceEach).toBe(10);
      expect(m.weldPriceTiers).toEqual(s.tariffs.weldPriceTiers);
    }
    expect(weldPrice(s.tariffs, 5, s.materials[0])).toBe(1040);
    expect(weldPrice(s.tariffs, 5, s.materials[1])).toBe(1040);
  });

  it("schema 2 → 3: таблица гибки ×1/×2/×3 по диапазонам, сварка по катетам → по толщине, врезка и сварка в материалах", () => {
    saveSettings(db, {
      apiKey: "",
      model: DEFAULT_MODEL,
      schema: 2,
      tariffs: {
        wasteRate: 0.15,
        cutPerMeter: 35,
        bendEach: 40,
        weldPerMeter: 800,
        zincPerTon: 36000,
        markupPct: 0,
        pierceEach: 2.5,
        cutPriceTiers: [
          { thicknessMm: 2, pricePerMeter: 30 },
          { thicknessMm: 6, pricePerMeter: 45 },
        ],
        bendPriceTiers: [
          { thicknessMm: 1, priceEach: 25 },
          { thicknessMm: 3, priceEach: 40 },
          { thicknessMm: 8, priceEach: 90 },
        ],
        weldPriceTiers: [
          { legMm: 3, pricePerMeter: 640 },
          { legMm: 5, pricePerMeter: 1040 },
        ],
        gapByThickness: [{ thicknessMm: 3, gapMm: 5 }],
      } as never,
      materials: [
        {
          id: "st3",
          name: "Ст3",
          density: 7850,
          pricePerTon: 75000,
          priceTiers: [
            { thicknessMm: 2, pricePerTon: 80000 },
            { thicknessMm: 8, pricePerTon: 70000 },
          ],
          noZinc: false,
        },
        { id: "inox", name: "Нерж", density: 7900, pricePerTon: 260000, noZinc: true, pierceEach: 3.25 },
      ],
      sheet: { w: 1250, h: 2500, kerf: 3 },
    } as never);

    const s = getSettings(db);
    expect(s.schema).toBe(3);
    // гибка: три диапазона, цены старой таблицы ×1, ×2, ×3
    expect(s.tariffs.bendPriceRanges).toEqual([
      { maxHalfPerimMm: 499, tiers: [{ thicknessMm: 1, priceEach: 25 }, { thicknessMm: 3, priceEach: 40 }, { thicknessMm: 8, priceEach: 90 }] },
      { maxHalfPerimMm: 1500, tiers: [{ thicknessMm: 1, priceEach: 50 }, { thicknessMm: 3, priceEach: 80 }, { thicknessMm: 8, priceEach: 180 }] },
      { maxHalfPerimMm: 3000, tiers: [{ thicknessMm: 1, priceEach: 75 }, { thicknessMm: 3, priceEach: 120 }, { thicknessMm: 8, priceEach: 270 }] },
    ]);
    expect(bendPrice(s.tariffs, 3, 100)).toBe(40);
    expect(bendPrice(s.tariffs, 2.5, 100)).toBe(40); // ближайшая толщина 3
    expect(bendPrice(s.tariffs, 3, 800)).toBe(80);
    expect(bendPrice(s.tariffs, 8, 2000)).toBe(270);
    // сварка: legMm → thicknessMm, числа и цены сохранены
    expect(s.tariffs.weldPriceTiers).toEqual([
      { thicknessMm: 3, pricePerMeter: 640 },
      { thicknessMm: 5, pricePerMeter: 1040 },
    ]);
    expect(weldPrice(s.tariffs, 3)).toBe(640);
    expect(weldPrice(s.tariffs, 5)).toBe(1040);
    expect(weldPrice(s.tariffs, 10)).toBe(1040);
    // материалы: своя врезка (у inox была) или из тарифа; таблица сварки — копия общей
    expect(s.materials[0].pierceEach).toBe(2.5);
    expect(s.materials[1].pierceEach).toBe(3.25);
    expect(s.materials[0].weldPriceTiers).toEqual([
      { thicknessMm: 3, pricePerMeter: 640 },
      { thicknessMm: 5, pricePerMeter: 1040 },
    ]);
    expect(s.materials[1].weldPriceTiers).toEqual(s.materials[0].weldPriceTiers);
    expect(weldPrice(s.tariffs, 3, s.materials[0])).toBe(640);
    expect(weldPrice(s.tariffs, 5, s.materials[1])).toBe(1040);
    // наценки по умолчанию 0
    expect(s.tariffs.cutMarkupPct).toBe(0);
    expect(s.tariffs.bendMarkupPct).toBe(0);
    expect(s.tariffs.weldMarkupPct).toBe(0);
    expect(s.tariffs.zincMarkupPct).toBe(0);
    // после сохранения мигрированных настроек старые поля не пишутся в файл
    saveSettings(db, s);
    const raw = readStoredSettings(db);
    expect(raw.schema).toBe(3);
    const text = JSON.stringify(raw);
    expect(text).not.toContain("bendPriceTiers");
    expect(text).not.toContain("bendEach");
    expect(text).not.toContain("legMm");
    expect(text).not.toContain("maxMm");
  });

  it("schema 2: строки сварки считаются точными катетами (даже с null в конце), а не старыми диапазонами", () => {
    saveSettings(db, {
      apiKey: "",
      model: DEFAULT_MODEL,
      schema: 2,
      tariffs: {
        wasteRate: 0.15,
        cutPerMeter: 35,
        bendEach: 40,
        weldPerMeter: 800,
        zincPerTon: 36000,
        markupPct: 0,
        weldPriceTiers: [
          { legMm: 5, pricePerMeter: 1040 },
          { legMm: null, pricePerMeter: 1360 },
        ],
      } as never,
      materials: [],
      sheet: { w: 1250, h: 2500, kerf: 3 },
    } as never);
    const s2 = getSettings(db);
    // null-строка отброшена; таблица осталась точной толщиной 5 мм (не развернулась в диапазоны)
    expect(s2.tariffs.weldPriceTiers).toEqual([{ thicknessMm: 5, pricePerMeter: 1040 }]);

    // те же строки без номера схемы — старый формат диапазонов «до 5 / свыше»: разворачиваются по стандартным катетам
    const dbLegacy = join(dir, "legacy.json");
    createSchema(dbLegacy);
    saveSettings(dbLegacy, {
      apiKey: "",
      model: DEFAULT_MODEL,
      tariffs: {
        wasteRate: 0.15,
        cutPerMeter: 35,
        bendEach: 40,
        weldPerMeter: 800,
        zincPerTon: 36000,
        markupPct: 0,
        weldPriceTiers: [
          { legMm: 5, pricePerMeter: 1040 },
          { legMm: null, pricePerMeter: 1360 },
        ],
      } as never,
      materials: [],
      sheet: { w: 1250, h: 2500, kerf: 3 },
    } as never);
    const legacy = getSettings(dbLegacy);
    expect(legacy.tariffs.weldPriceTiers).toEqual([
      { thicknessMm: 3, pricePerMeter: 1040 },
      { thicknessMm: 4, pricePerMeter: 1040 },
      { thicknessMm: 5, pricePerMeter: 1040 },
      { thicknessMm: 6, pricePerMeter: 1360 },
      { thicknessMm: 8, pricePerMeter: 1360 },
      { thicknessMm: 10, pricePerMeter: 1360 },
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
    // случайно дописанный символ к маске тоже не считается новым ключом
    saveSettings(db, { ...masked, apiKey: `${KEY_MASK}X` });
    expect(getSettings(db).apiKey).toBe("oc_sk_realkey9876");
    // полностью стёртый ключ сохраняется как пустой
    saveSettings(db, { ...masked, apiKey: "" });
    expect(getSettings(db).apiKey).toBe("");
  });

  it("новый формат schema 3: цены, гибка по диапазонам, наценки и таблицы материалов переживают сохранение", () => {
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
    s.tariffs.cutMarkupPct = 12;
    s.tariffs.bendPriceRanges = [
      { maxHalfPerimMm: 499, tiers: [{ thicknessMm: 2, priceEach: 30 }, { thicknessMm: 6, priceEach: 60 }] },
      { maxHalfPerimMm: 1500, tiers: [{ thicknessMm: 2, priceEach: 45 }, { thicknessMm: 6, priceEach: 90 }] },
      { maxHalfPerimMm: 3000, tiers: [{ thicknessMm: 2, priceEach: 70 }, { thicknessMm: 6, priceEach: 140 }] },
    ];
    s.tariffs.bendMarkupPct = 7;
    s.tariffs.weldMarkupPct = 9;
    s.tariffs.zincMarkupPct = 4;
    s.tariffs.zincPerTon = 36000;
    s.materials[0].weldPriceTiers = [
      { thicknessMm: 2, pricePerMeter: 300 },
      { thicknessMm: 5, pricePerMeter: 700 },
    ];
    s.materials[0].pierceEach = 12;
    s.materials[1].pierceEach = 25;
    saveSettings(db, s);
    const s2 = getSettings(db);

    expect(s2.materials[0].priceTiers).toEqual([
      { thicknessMm: 2, pricePerTon: 80000 },
      { thicknessMm: 8, pricePerTon: 72000 },
      { thicknessMm: 12, pricePerTon: 70000 },
    ]);
    expect(materialPrice(s2.materials[0], 12)).toBe(70000);
    expect(materialPrice(s2.materials[0], 9)).toBe(72000); // ближе к 8, чем к 12
    // наценка резки применяется к резке и врезке
    expect(cutPrice(s2.tariffs, 10)).toBeCloseTo(49 * 1.12, 2);
    expect(cutPrice(s2.tariffs, 2)).toBeCloseTo(28 * 1.12, 2);
    expect(piercePrice(s2.tariffs, s2.materials[0])).toBeCloseTo(12 * 1.12, 2);
    expect(piercePrice(s2.tariffs, s2.materials[1])).toBeCloseTo(25 * 1.12, 2);
    // гибка: диапазон + толщина + наценка
    expect(s2.tariffs.bendPriceRanges[1].tiers).toEqual([
      { thicknessMm: 2, priceEach: 45 },
      { thicknessMm: 6, priceEach: 90 },
    ]);
    expect(bendPrice(s2.tariffs, 6, 300)).toBeCloseTo(60 * 1.07, 2);
    expect(bendPrice(s2.tariffs, 2, 800)).toBeCloseTo(45 * 1.07, 2);
    expect(bendPrice(s2.tariffs, 6, 2000)).toBeCloseTo(140 * 1.07, 2);
    // сварка: своя таблица у материала + наценка; у другого материала осталась своя дефолтная
    expect(s2.materials[0].weldPriceTiers).toEqual([
      { thicknessMm: 2, pricePerMeter: 300 },
      { thicknessMm: 5, pricePerMeter: 700 },
    ]);
    expect(weldPrice(s2.tariffs, 5, s2.materials[0])).toBeCloseTo(700 * 1.09, 2);
    expect(weldPrice(s2.tariffs, 2, s2.materials[1])).toBeCloseTo(560 * 1.09, 2);
    // цинкование + наценка
    expect(zincPrice(s2.tariffs)).toBeCloseTo(36000 * 1.04, 2);

    const raw = readStoredSettings(db);
    expect(raw.schema).toBe(3);
    const text = JSON.stringify(raw);
    expect(text).not.toContain("Infinity");
    expect(text).not.toContain("maxMm");
    expect(text).not.toContain("legMm");
    expect(text).not.toContain("bendPriceTiers");
    expect(text).not.toContain("bendEach");
  });

  it("катет шва — справочная подпись строки: сохраняется, обрезается и не влияет на цену", () => {
    const s = getSettings(db);
    s.materials[0].weldPriceTiers = [
      { thicknessMm: 2, pricePerMeter: 400, legLabel: "  до 2  " },
      { thicknessMm: 4, pricePerMeter: 800, legLabel: "" },
      { thicknessMm: 6, pricePerMeter: 1200, legLabel: "x".repeat(80) },
    ];
    s.tariffs.weldPriceTiers = [{ thicknessMm: 3, pricePerMeter: 500, legLabel: "3–4" }];
    saveSettings(db, s);
    const s2 = getSettings(db);
    expect(s2.materials[0].weldPriceTiers).toEqual([
      { thicknessMm: 2, pricePerMeter: 400, legLabel: "до 2" },
      { thicknessMm: 4, pricePerMeter: 800 },
      { thicknessMm: 6, pricePerMeter: 1200, legLabel: "x".repeat(60) },
    ]);
    expect(s2.tariffs.weldPriceTiers).toEqual([{ thicknessMm: 3, pricePerMeter: 500, legLabel: "3–4" }]);
    expect(weldPrice(s2.tariffs, 2, s2.materials[0])).toBe(400);
  });

  it("снимок настроек старого черновика (schema 2) мигрирует так же, как хранилище", () => {
    const legacy = {
      apiKey: "••••••••",
      model: DEFAULT_MODEL,
      schema: 2,
      tariffs: {
        wasteRate: 0.15,
        cutPerMeter: 35,
        bendEach: 40,
        weldPerMeter: 800,
        zincPerTon: 36000,
        markupPct: 5,
        pierceEach: 2.5,
        cutPriceTiers: [{ thicknessMm: 2, pricePerMeter: 30 }],
        bendPriceTiers: [
          { thicknessMm: 3, priceEach: 40 },
          { thicknessMm: 5, priceEach: 60 },
        ],
        weldPriceTiers: [
          { legMm: 4, pricePerMeter: 800 },
          { legMm: 6, pricePerMeter: 1200 },
        ],
        gapByThickness: [{ thicknessMm: 3, gapMm: 5 }],
      },
      materials: [
        {
          id: "st3",
          name: "Ст3",
          density: 7850,
          pricePerTon: 75000,
          noZinc: false,
          priceTiers: [
            { thicknessMm: 3, pricePerTon: 78000 },
            { thicknessMm: 5, pricePerTon: 72000 },
          ],
        },
      ],
      sheet: { w: 1250, h: 2500, kerf: 3 },
    };
    const snap = migrateSettingsSnapshot(legacy);
    expect(snap.schema).toBe(3);
    expect(snap.tariffs.bendPriceRanges.map((r) => r.maxHalfPerimMm)).toEqual([499, 1500, 3000]);
    expect(bendPrice(snap.tariffs, 5, 800)).toBe(120); // 60 × 2, второй диапазон
    expect(bendPrice(snap.tariffs, 5, 100)).toBe(60); // 60 × 1, первый диапазон
    expect(weldPrice(snap.tariffs, 4)).toBe(800);
    expect(weldPrice(snap.tariffs, 6)).toBe(1200);
    expect(snap.materials[0].pierceEach).toBe(2.5);
    expect(snap.materials[0].weldPriceTiers).toEqual([
      { thicknessMm: 4, pricePerMeter: 800 },
      { thicknessMm: 6, pricePerMeter: 1200 },
    ]);
    expect(snap.tariffs.bendEach).toBeUndefined();
    expect("bendPriceTiers" in snap.tariffs).toBe(false);

    // материал из черновика без pierceEach/weldPriceTiers мигрирует теми же правилами
    const draftMaterial = {
      id: "st3",
      name: "Ст3 (снимок)",
      density: 7850,
      pricePerTon: 75000,
      noZinc: false,
      priceTiers: legacy.materials[0].priceTiers,
    } as unknown as Material;
    const mat = migrateMaterialSnapshot(draftMaterial, snap.tariffs, 2)!;
    expect(mat.pierceEach).toBe(2.5);
    expect(mat.weldPriceTiers).toEqual(snap.materials[0].weldPriceTiers);
    expect(materialPrice(mat, 5)).toBe(72000);
    expect(migrateMaterialSnapshot(null, snap.tariffs, 2)).toBeNull();

    // снимок schema 3 мигрируется идемпотентно (повторное открытие/сохранение не меняет цены)
    const again = migrateSettingsSnapshot({
      ...legacy,
      schema: 3,
      tariffs: snap.tariffs as unknown as Tariffs,
      materials: snap.materials,
    });
    expect(bendPrice(again.tariffs, 5, 800)).toBe(120);
    expect(weldPrice(again.tariffs, 6)).toBe(1200);
    expect(again.materials[0].weldPriceTiers).toEqual(snap.materials[0].weldPriceTiers);
  });

  it("битый priceTiers (не массив) и не-массив materials не роняют загрузку настроек", () => {
    const s = getSettings(db);
    s.materials = [
      {
        id: "m1",
        name: "Тест",
        density: 7850,
        pricePerTon: 54321,
        noZinc: false,
        priceTiers: "broken" as unknown as Material["priceTiers"],
      },
    ];
    saveSettings(db, s);
    const loaded = getSettings(db);
    expect(loaded.materials).toHaveLength(1);
    expect(loaded.materials[0].priceTiers).toBeUndefined();
    expect(materialPrice(loaded.materials[0], 3)).toBe(54321);
    expect(loaded.materials[0].pierceEach).toBe(10);

    // hasLegacyTariffs / getSettings не падают, если materials — не массив
    const broken = { ...loaded, schema: undefined, materials: "bad" } as never;
    expect(() => saveSettings(db, broken)).not.toThrow();
    expect(() => getSettings(db)).not.toThrow();
    expect(getSettings(db).materials).toEqual([]);
  });

  it("битые строки таблиц выбрасываются, сортируются и не дублируются (schema 3)", () => {
    const s = getSettings(db);
    s.materials[0].priceTiers = [
      { thicknessMm: 8, pricePerTon: 72000 },
      { thicknessMm: 2, pricePerTon: 80000 },
    ];
    s.tariffs.bendPriceRanges[1].tiers = [
      { thicknessMm: 3, priceEach: 80 },
      { thicknessMm: null as unknown as number, priceEach: 10 },
      { thicknessMm: 2, priceEach: -1 },
      { thicknessMm: 3, priceEach: 999 },
    ];
    saveSettings(db, s);
    const raw = readFileSync(db, "utf8");
    expect(raw).not.toContain("cutThicknessK");
    expect(raw).not.toContain("weldLegK");
    expect(raw).not.toContain("bendPriceTiers");
    expect(raw).not.toContain("bendEach");

    const s3 = getSettings(db);
    // битые строки выбрасываются нормализацией, дубли убираются (остаётся первая), порядок — по возрастанию толщины
    s3.tariffs.cutPriceTiers = [
      { thicknessMm: 6, pricePerMeter: 35 },
      { thicknessMm: null as unknown as number, pricePerMeter: 60 },
      { thicknessMm: 2, pricePerMeter: 28 },
      { thicknessMm: 4, pricePerMeter: null as unknown as number },
      { thicknessMm: 5, pricePerMeter: -10 },
      { thicknessMm: 6, pricePerMeter: 99 },
    ];
    s3.tariffs.weldPriceTiers = [
      { thicknessMm: 6, pricePerMeter: 900 },
      { thicknessMm: null as unknown as number, pricePerMeter: 100 },
      { thicknessMm: 3, pricePerMeter: 500 },
      { thicknessMm: 3, pricePerMeter: 777 },
    ];
    // все строки сварки материала битые → берётся нормализованная общая таблица
    s3.materials[0].weldPriceTiers = [{ thicknessMm: null as unknown as number, pricePerMeter: 100 }];
    // отрицательная врезка — битая → запасная цена из тарифов
    s3.materials[0].pierceEach = -5;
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
    expect(s5.tariffs.bendPriceRanges[1].tiers).toEqual([{ thicknessMm: 3, priceEach: 80 }]);
    // нетронутые диапазоны гибки остались дефолтными
    expect(s5.tariffs.bendPriceRanges[0].tiers).toEqual(defaultTariffs().bendPriceRanges[0].tiers);
    expect(s5.tariffs.weldPriceTiers).toEqual([
      { thicknessMm: 3, pricePerMeter: 500 },
      { thicknessMm: 6, pricePerMeter: 900 },
    ]);
    expect(s5.materials[0].weldPriceTiers).toEqual(s5.tariffs.weldPriceTiers);
    expect(s5.materials[0].pierceEach).toBe(10);
  });

  it("битые и отрицательные наценки операций сбрасываются в 0", () => {
    const s = getSettings(db);
    s.tariffs.cutMarkupPct = -5;
    s.tariffs.bendMarkupPct = Number.NaN;
    s.tariffs.weldMarkupPct = null as unknown as number;
    s.tariffs.zincMarkupPct = 12.5;
    s.tariffs.markupPct = -1;
    saveSettings(db, s);
    const s2 = getSettings(db);
    expect(s2.tariffs.cutMarkupPct).toBe(0);
    expect(s2.tariffs.bendMarkupPct).toBe(0);
    expect(s2.tariffs.weldMarkupPct).toBe(0);
    expect(s2.tariffs.zincMarkupPct).toBe(12.5);
    expect(s2.tariffs.markupPct).toBe(0);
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
