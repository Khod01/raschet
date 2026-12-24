import { round2, type Material, type MetalInfo, type OperationKey, type SmetaInput, type SmetaResult, type SmetaRow, type Tariffs } from "./types";

/** Стандартные толщины листа, мм — шаг для новых строк таблиц цен */
export const STD_THICKNESSES = [1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20];

/** Стандартные катеты шва старых версий, мм — нужны только для миграции таблицы сварки */
export const STD_LEGS = [3, 4, 5, 6, 8, 10];

/** Стандартные толщины для таблиц гибки, мм (8 значений, как в типовых прайсах) */
export const STD_BEND_THICKNESSES = [1, 1.5, 2, 3, 4, 5, 6, 8];

/**
 * Значение из таблицы «толщина → цена»: точное совпадение,
 * иначе ближайшее значение (при равенстве — большее, т.е. более толстый металл).
 */
export function lookupByKey<T>(rows: T[] | undefined, key: keyof T, value: number): T | null {
  if (!rows?.length) return null;
  let best: T | null = null;
  let bestKey = 0;
  let bestDiff = Infinity;
  for (const r of rows) {
    const k = Number(r[key]);
    if (!Number.isFinite(k)) continue;
    const diff = Math.abs(k - value);
    if (diff < bestDiff - 1e-9 || (Math.abs(diff - bestDiff) <= 1e-9 && k > bestKey)) {
      best = r;
      bestKey = k;
      bestDiff = diff;
    }
  }
  return best;
}

/** Зазор между деталями по таблице толщин */
export function gapFor(tariffs: Tariffs, thicknessMm: number): number {
  return lookupByKey(tariffs.gapByThickness, "thicknessMm", thicknessMm)?.gapMm ?? 3;
}

export interface NestPosition {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface NestResult {
  count: number;
  positions: NestPosition[];
}

/**
 * Коридорный нестинг одинаковых деталей: ряды с выбором ориентации,
 * отступ от края листа и зазор между деталями — раздельно. Детерминирован.
 */
export function nestOnSheet(
  sheetW: number,
  sheetH: number,
  bw: number,
  bh: number,
  margin: number,
  gap: number,
): NestResult {
  const positions: NestPosition[] = [];
  if (!(sheetW > 0 && sheetH > 0 && bw > 0 && bh > 0)) return { count: 0, positions };
  const freeW = sheetW - 2 * margin;
  const freeH = sheetH - 2 * margin;
  if (freeW <= 0 || freeH <= 0) return { count: 0, positions };

  const orientations: [number, number][] = [
    [bw, bh],
    [bh, bw],
  ];

  let y = margin;
  // защита от бесконечного цикла: деталь, не влезающая по высоте ни в одной ориентации
  const minH = Math.min(bw, bh);
  while (freeH - (y - margin) >= minH) {
    // выбор ориентации ряда: где в ряд влезает больше деталей
    let best: { n: number; w: number; h: number } | null = null;
    for (const [pw, ph] of orientations) {
      if (pw > freeW || ph > freeH - (y - margin)) continue;
      const n = Math.floor((freeW + gap) / (pw + gap));
      if (n > 0 && (!best || n > best.n)) best = { n, w: pw, h: ph };
    }
    if (!best) break;
    for (let i = 0; i < best.n; i++) {
      positions.push({ x: margin + i * (best.w + gap), y, w: best.w, h: best.h });
    }
    y += best.h + gap;
  }

  return { count: positions.length, positions };
}

/** Цена материала ₽/т по толщине листа */
export function materialPrice(material: Material, thicknessMm: number): number {
  return lookupByKey(material.priceTiers, "thicknessMm", thicknessMm)?.pricePerTon ?? material.pricePerTon;
}

/** Наценка в процентах к цене (0, если процент не задан/битый) */
export function withMarkup(price: number, markupPct: number | undefined): number {
  const p = Number.isFinite(Number(markupPct)) ? Number(markupPct) : 0;
  const base = Number.isFinite(price) ? price : 0;
  return base * (1 + p / 100);
}

/** Цена резки ₽/м по толщине листа (без наценки) */
export function cutBasePrice(tariffs: Tariffs, thicknessMm: number): number {
  return lookupByKey(tariffs.cutPriceTiers, "thicknessMm", thicknessMm)?.pricePerMeter ?? tariffs.cutPerMeter;
}

/** Цена резки ₽/м по толщине листа с наценкой операции «Лазерная резка» */
export function cutPrice(tariffs: Tariffs, thicknessMm: number): number {
  return withMarkup(cutBasePrice(tariffs, thicknessMm), tariffs.cutMarkupPct);
}

/** Цена врезки (прокола) ₽/шт для материала без наценки: своя у материала, иначе общая из тарифов */
export function pierceBasePrice(tariffs: Tariffs, material?: Material | null): number {
  const own = material?.pierceEach;
  if (own != null && Number.isFinite(Number(own))) return Number(own);
  return Number.isFinite(tariffs.pierceEach) ? tariffs.pierceEach : 0;
}

/** Цена врезки (прокола) ₽/шт с наценкой операции «Лазерная резка» */
export function piercePrice(tariffs: Tariffs, material?: Material | null): number {
  return withMarkup(pierceBasePrice(tariffs, material), tariffs.cutMarkupPct);
}

/**
 * Цена гибки ₽/гиб (без наценки): сначала выбирается диапазон по полупериметру детали
 * (до 499 мм, 500–1500 мм, свыше 1500 до 3000 мм; больше 3000 — по последнему),
 * затем внутри диапазона — цена для толщины металла по таблице диапазона.
 */
export function bendBasePrice(tariffs: Tariffs, thicknessMm: number, halfPerimMm: number): number {
  const ranges = Array.isArray(tariffs.bendPriceRanges)
    ? tariffs.bendPriceRanges.filter(
        (r) =>
          Number.isFinite(Number(r.maxHalfPerimMm)) &&
          Array.isArray(r.tiers) &&
          r.tiers.length > 0,
      )
    : [];
  if (!ranges.length) return tariffs.bendEach ?? 40;
  const sorted = [...ranges].sort((a, b) => a.maxHalfPerimMm - b.maxHalfPerimMm);
  const h = Number.isFinite(halfPerimMm) ? halfPerimMm : 0;
  const range = sorted.find((r) => h <= r.maxHalfPerimMm) ?? sorted[sorted.length - 1];
  const hit = lookupByKey(range.tiers, "thicknessMm", thicknessMm);
  return hit ? Number(hit.priceEach) : (tariffs.bendEach ?? 40);
}

/** Цена гибки ₽/гиб по толщине и полупериметру детали с наценкой операции «Гибка» */
export function bendPrice(tariffs: Tariffs, thicknessMm: number, halfPerimMm: number): number {
  return withMarkup(bendBasePrice(tariffs, thicknessMm, halfPerimMm), tariffs.bendMarkupPct);
}

/**
 * Цена сварки ₽/м по толщине металла (без наценки): своя таблица материала,
 * иначе общая таблица из тарифов, иначе базовая цена за метр.
 */
export function weldBasePrice(
  tariffs: Tariffs,
  thicknessMm: number,
  material?: Material | null,
): number {
  const own = material?.weldPriceTiers;
  if (Array.isArray(own) && own.length) {
    const hit = lookupByKey(own, "thicknessMm", thicknessMm);
    if (hit) return Number(hit.pricePerMeter);
  }
  return lookupByKey(tariffs.weldPriceTiers, "thicknessMm", thicknessMm)?.pricePerMeter ?? tariffs.weldPerMeter;
}

/** Цена сварки ₽/м по толщине металла с наценкой операции «Сварка» */
export function weldPrice(
  tariffs: Tariffs,
  thicknessMm: number,
  material?: Material | null,
): number {
  return withMarkup(weldBasePrice(tariffs, thicknessMm, material), tariffs.weldMarkupPct);
}

/** Цена цинкования ₽/т с наценкой операции «Цинкование» */
export function zincPrice(tariffs: Tariffs): number {
  return withMarkup(tariffs.zincPerTon, tariffs.zincMarkupPct);
}

/** Следующее значение для новой строки таблицы: ближайший стандартный шаг больше максимального */
export function nextRowValue(existing: number[], standard: number[]): number {
  const max = existing.length ? Math.max(...existing) : 0;
  return standard.find((v) => v > max) ?? Math.round((max + 1) * 10) / 10;
}

/** Новая строка таблицы «толщина/катет → значение»: следующее стандартное значение, цена как у последней строки */
export function addTierRow<T extends object>(rows: T[], key: keyof T, standard: number[]): T[] {
  if (!rows.length) return rows;
  const last = rows[rows.length - 1];
  return [...rows, { ...last, [key]: nextRowValue(rows.map((r) => Number(r[key])), standard) } as T];
}

/** Удаление строки таблицы; последнюю строку оставляем */
export function removeTierRow<T>(rows: T[], i: number): T[] {
  return rows.length <= 1 ? rows : rows.filter((_, idx) => idx !== i);
}

/** Добавляет толщину в таблицу цен материала: первая строка — 2 мм, дальше — следующая стандартная толщина */
export function addPriceTier(
  tiers: { thicknessMm: number; pricePerTon: number }[] | undefined,
  basePricePerTon: number,
): { thicknessMm: number; pricePerTon: number }[] {
  if (!tiers?.length) {
    return [{ thicknessMm: 2, pricePerTon: basePricePerTon }];
  }
  const last = tiers[tiers.length - 1];
  return [...tiers, { ...last, thicknessMm: nextRowValue(tiers.map((t) => t.thicknessMm), STD_THICKNESSES) }];
}

/** Вес детали, кг: ручной ввод, либо (площадь − отверстия) × толщина × плотность */
export function partWeightKg(input: SmetaInput): number {
  if (input.manualWeightKg != null && input.manualWeightKg > 0) return input.manualWeightKg;
  const { areaM2, holesAreaM2, thicknessMm, material } = input;
  if (!material) return 0;
  return (areaM2 - holesAreaM2) * (thicknessMm / 1000) * material.density;
}

export interface SheetMetalBreakdown {
  /** сколько целых листов нужно на тираж */
  sheets: number;
  /** вес одного листа, кг (округлён для показа, как в metalInfo) */
  sheetWeightKg: number;
  /** цена одного листа, ₽ */
  sheetCost: number;
  /** металл на одну деталь, ₽ (округлён, как строка «Металл» в смете) */
  metalAmountPerPart: number;
  /** металл на весь тираж, ₽ (с учётом поштучного округления сметы) */
  metalTotal: number;
}

/**
 * Металл по листам для раскладки: вес листа (толщина в мм → м), цена листа,
 * число листов и металл на деталь/тираж. Общий расчёт для сметы и панели
 * «Раскладка на лист», чтобы единицы измерения и округления не расходились.
 */
export function sheetMetalBreakdown(
  sheet: { w: number; h: number },
  thicknessMm: number,
  densityKgM3: number,
  pricePerTon: number,
  qty: number,
  partsPerSheet: number,
): SheetMetalBreakdown | null {
  if (
    !(sheet.w > 0 && sheet.h > 0 && thicknessMm > 0 && densityKgM3 > 0 && partsPerSheet > 0) ||
    !Number.isFinite(pricePerTon) ||
    pricePerTon < 0
  ) {
    return null;
  }
  const q = Math.max(1, Math.round(qty) || 1);
  const sheetM2 = (sheet.w * sheet.h) / 1e6;
  const weightKg = sheetM2 * (thicknessMm / 1000) * densityKgM3;
  const sheetCost = round2((weightKg / 1000) * pricePerTon);
  const sheets = Math.ceil(q / partsPerSheet);
  const metalAmountPerPart = round2((sheets * sheetCost) / q);
  return {
    sheets,
    sheetWeightKg: round2(weightKg),
    sheetCost,
    metalAmountPerPart,
    metalTotal: round2(metalAmountPerPart * q),
  };
}

const labels: Record<OperationKey | "metal", string> = {
  metal: "Металл",
  cut: "Лазерная резка",
  bend: "Гибка",
  weld: "Сварка",
  zinc: "Цинкование",
};

/**
 * Детерминированный расчёт сметы в разрезе 1 детали.
 * qty > 1 умножает все строки; наценка — % к полному итогу (работы + металл).
 */
export function computeSmeta(input: SmetaInput, tariffs: Tariffs, markupPct: number): SmetaResult {
  const qty = Math.max(1, Math.round(input.qty) || 1);
  const weightKg = partWeightKg(input);
  const weightTon = weightKg / 1000;
  const ops = new Set<OperationKey>(input.operations);
  if (input.material?.noZinc) ops.delete("zinc");

  const rows: SmetaRow[] = [];

  let metalInfo: MetalInfo | null = null;
  // металл считается только когда мы сами режем (есть резка) и металл не давальческий
  if (!input.customerMetal && ops.has("cut")) {
    const pricePerTon = materialPrice(input.material!, input.thicknessMm);
    let metalAmount: number;
    if (input.partsPerSheet > 0 && input.sheet) {
      // металл по листам: лист цельный, отход не применяется
      const sheet = sheetMetalBreakdown(
        input.sheet,
        input.thicknessMm,
        input.material!.density,
        pricePerTon,
        qty,
        input.partsPerSheet,
      );
      if (sheet) {
        metalAmount = sheet.metalAmountPerPart;
        metalInfo = {
          sheets: sheet.sheets,
          partsPerSheet: input.partsPerSheet,
          sheetWeightKg: sheet.sheetWeightKg,
          sheetCost: sheet.sheetCost,
        };
      } else {
        metalAmount = round2(weightTon * pricePerTon * (1 + tariffs.wasteRate));
      }
    } else {
      metalAmount = round2(weightTon * pricePerTon * (1 + tariffs.wasteRate));
    }
    rows.push({ key: "metal", label: labels.metal, amount: metalAmount });
  }

  if (ops.has("cut")) {
    const pierceCost = input.piercings * piercePrice(tariffs, input.material);
    rows.push({
      key: "cut",
      label: labels.cut,
      amount: round2(
        input.cutLengthM * cutPrice(tariffs, input.thicknessMm) + pierceCost,
      ),
    });
  }
  if (ops.has("bend")) {
    rows.push({
      key: "bend",
      label: labels.bend,
      amount: round2(input.bends * bendPrice(tariffs, input.thicknessMm, input.halfPerimMm)),
    });
  }
  if (ops.has("weld")) {
    // цена сварки — по толщине металла из таблицы выбранного материала
    const perMeter = weldPrice(tariffs, input.thicknessMm, input.material);
    const weldSum = input.welds.reduce((sum, w) => sum + w.lengthM * perMeter, 0);
    rows.push({ key: "weld", label: labels.weld, amount: round2(weldSum) });
  }
  if (ops.has("zinc")) {
    rows.push({
      key: "zinc",
      label: labels.zinc,
      amount: round2(weightTon * zincPrice(tariffs)),
    });
  }

  const unitTotal = round2(rows.reduce((s, r) => s + r.amount, 0));
  const total = round2(unitTotal * qty * (1 + markupPct / 100));
  return { rows, total, unitTotal, weightKg: round2(weightKg), metalInfo };
}

export function validateInput(input: SmetaInput): string[] {
  const errors: string[] = [];
  const ops = new Set(input.operations);

  // резка требует DXF-геометрию (длину реза из контура)
  if (ops.has("cut") && !(input.cutLengthM > 0)) {
    errors.push("Для резки загрузите DXF с контуром детали");
  }

  // металл, цинкование и сварка требуют выбранный материал (у сварки своя таблица цен на материал)
  if (ops.has("zinc") || ops.has("weld") || (!input.customerMetal && ops.has("cut"))) {
    if (!input.material) errors.push("Выберите материал");
  }

  // металл и цинкование требуют вес детали
  if (ops.has("zinc") || (!input.customerMetal && ops.has("cut"))) {
    const w = partWeightKg(input);
    if (!(w > 0)) errors.push("Укажите вес детали вручную");
  }

  // толщина нужна резке, гибке и сварке — цена каждой операции зависит от толщины металла
  if ((ops.has("cut") || ops.has("bend") || ops.has("weld")) && !(input.thicknessMm > 0)) {
    errors.push("Укажите толщину листа больше 0");
  }

  // гибка считается по полупериметру детали
  if (ops.has("bend") && !(input.halfPerimMm > 0)) {
    errors.push("Укажите полупериметр детали больше 0");
  }

  // сварка без швов даёт нулевую строку — просим указать длину
  if (ops.has("weld") && !input.welds.some((w) => w.lengthM > 0)) {
    errors.push("Укажите длину сварных швов в мм");
  }

  return errors;
}
