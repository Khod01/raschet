import { round2, type Material, type MetalInfo, type OperationKey, type SmetaInput, type SmetaResult, type SmetaRow, type Tariffs } from "./types";

/** Зазор между деталями по таблице толщин */
export function gapFor(tariffs: Tariffs, thicknessMm: number): number {
  for (const g of tariffs.gapByThickness) {
    if (thicknessMm <= g.maxMm) return g.gapMm;
  }
  return 3;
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

/** Цена материала ₽/т с учётом таблицы толщин */
export function materialPrice(material: Material, thicknessMm: number): number {
  if (material.priceTiers?.length) {
    for (const t of material.priceTiers) {
      if (thicknessMm <= t.maxMm) return t.pricePerTon;
    }
  }
  return material.pricePerTon;
}

/** Цена резки ₽/м по толщине листа */
export function cutPrice(tariffs: Tariffs, thicknessMm: number): number {
  for (const t of tariffs.cutPriceTiers ?? []) {
    if (thicknessMm <= t.maxMm) return t.pricePerMeter;
  }
  return tariffs.cutPerMeter;
}

/** Цена сварки ₽/м по катету шва */
export function weldPrice(tariffs: Tariffs, legMm: number): number {
  for (const t of tariffs.weldPriceTiers ?? []) {
    if (legMm <= t.legMm) return t.pricePerMeter;
  }
  return tariffs.weldPerMeter;
}

/** Добавляет диапазон цен по толщине: новая строка ВСЕГДА перед «выше» */
export function addPriceTier(
  tiers: { maxMm: number; pricePerTon: number }[] | undefined,
  basePricePerTon: number,
): { maxMm: number; pricePerTon: number }[] {
  if (!tiers?.length) {
    return [
      { maxMm: 0, pricePerTon: basePricePerTon },
      { maxMm: Infinity, pricePerTon: basePricePerTon },
    ];
  }
  const last = tiers[tiers.length - 1];
  const prev = tiers.length >= 2 ? tiers[tiers.length - 2] : null;
  return [...tiers.slice(0, -1), { maxMm: nextThreshold(prev), pricePerTon: last.pricePerTon }, last];
}

/** Порог для новой строки: на 1 больше предыдущего (2 → 3 → 6 → 7), чтобы не ломать порядок */
export function nextThreshold(prev: { maxMm?: number; legMm?: number } | null | undefined): number {
  const v = prev ? (prev.maxMm ?? prev.legMm) : null;
  return v != null && Number.isFinite(v) ? v + 1 : 0;
}

/** Новый диапазон вставляется перед строкой «свыше» */
export function insertBeforeLast<T>(rows: T[], makeMiddle: (prev: T | null, last: T) => T): T[] {
  if (!rows.length) return rows;
  const last = rows[rows.length - 1];
  const prev = rows.length >= 2 ? rows[rows.length - 2] : null;
  return [...rows.slice(0, -1), makeMiddle(prev, last), last];
}

/** Удаление строки: новый последний порог ВСЕГДА становится «свыше» (Infinity) */
export function removeRow<T>(rows: T[], i: number, lastKey: keyof T): T[] {
  const next = rows.filter((_, idx) => idx !== i);
  if (next.length) {
    const last = next[next.length - 1];
    next[next.length - 1] = { ...last, [lastKey]: Infinity };
  }
  return next;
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
    rows.push({ key: "bend", label: labels.bend, amount: round2(input.bends * tariffs.bendEach) });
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

  // толщина нужна только резке (коэффициент реза)
  if (ops.has("cut") && !(input.thicknessMm > 0)) {
    errors.push("Укажите толщину листа больше 0");
  }

  return errors;
}
