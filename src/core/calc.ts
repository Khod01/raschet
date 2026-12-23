import { round2, type Material, type MetalInfo, type OperationKey, type SmetaInput, type SmetaResult, type SmetaRow, type Tariffs } from "./types";

/** Стандартные толщины листа, мм — шаг для новых строк таблиц цен */
export const STD_THICKNESSES = [1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20];

/** Стандартные катеты шва, мм — шаг для новых строк таблицы сварки */
export const STD_LEGS = [3, 4, 5, 6, 8, 10];

/**
 * Значение из таблицы «толщина/катет → цена»: точное совпадение,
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

/** Цена резки ₽/м по толщине листа */
export function cutPrice(tariffs: Tariffs, thicknessMm: number): number {
  return lookupByKey(tariffs.cutPriceTiers, "thicknessMm", thicknessMm)?.pricePerMeter ?? tariffs.cutPerMeter;
}

/** Цена гибки ₽/гиб по толщине листа */
export function bendPrice(tariffs: Tariffs, thicknessMm: number): number {
  return lookupByKey(tariffs.bendPriceTiers, "thicknessMm", thicknessMm)?.priceEach ?? tariffs.bendEach;
}

/** Цена сварки ₽/м по катету шва */
export function weldPrice(tariffs: Tariffs, legMm: number): number {
  return lookupByKey(tariffs.weldPriceTiers, "legMm", legMm)?.pricePerMeter ?? tariffs.weldPerMeter;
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
      const sheetM2 = (input.sheet.w * input.sheet.h) / 1e6;
      const sheetWeightKg = sheetM2 * (input.thicknessMm / 1000) * input.material!.density;
      const sheetCost = round2((sheetWeightKg / 1000) * pricePerTon);
      const sheets = Math.ceil(qty / input.partsPerSheet);
      metalAmount = round2((sheets * sheetCost) / qty);
      metalInfo = {
        sheets,
        partsPerSheet: input.partsPerSheet,
        sheetWeightKg: round2(sheetWeightKg),
        sheetCost,
      };
    } else {
      metalAmount = round2(weightTon * pricePerTon * (1 + tariffs.wasteRate));
    }
    rows.push({ key: "metal", label: labels.metal, amount: metalAmount });
  }

  if (ops.has("cut")) {
    const pierceCost = input.piercings * tariffs.pierceEach;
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
      amount: round2(input.bends * bendPrice(tariffs, input.thicknessMm)),
    });
  }
  if (ops.has("weld")) {
    const weldSum = input.welds.reduce(
      (sum, w) => sum + w.lengthM * weldPrice(tariffs, w.legMm),
      0,
    );
    rows.push({ key: "weld", label: labels.weld, amount: round2(weldSum) });
  }
  if (ops.has("zinc")) {
    rows.push({
      key: "zinc",
      label: labels.zinc,
      amount: round2(weightTon * tariffs.zincPerTon),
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

  // металл и цинкование требуют материал и вес
  if (ops.has("zinc") || (!input.customerMetal && ops.has("cut"))) {
    if (!input.material) errors.push("Выберите материал");
    const w = partWeightKg(input);
    if (!(w > 0)) errors.push("Укажите вес детали вручную");
  }

  // толщина нужна резке и гибке (цена зависит от толщины металла)
  if ((ops.has("cut") || ops.has("bend")) && !(input.thicknessMm > 0)) {
    errors.push("Укажите толщину листа больше 0");
  }

  return errors;
}
