import { useMemo, useState } from "react";
import { Icon } from "../components/Icon";
import { computeSmeta, validateInput } from "../core/calc";
import { round2 } from "../core/types";
import type { Draft } from "./NewCalc";

const fmt = (x: number) =>
  x.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function Smeta({
  draft,
  historyId,
  initialMarkup,
  onBack,
  onSaved,
}: {
  draft: Draft;
  historyId: string | null;
  initialMarkup: number | null;
  onBack: () => void;
  onSaved: (id: string) => void;
}) {
  const [markup, setMarkup] = useState(initialMarkup ?? draft.settings.tariffs.markupPct);
  const [savedId, setSavedId] = useState<string | null>(historyId);
  const [busy, setBusy] = useState(false);

  const input = useMemo(
    () => ({
      cutLengthM: draft.geometry?.cutLengthM ?? 0,
      holes: draft.geometry?.holes ?? [],
      areaM2: draft.geometry?.areaM2 ?? 0,
      holesAreaM2: draft.geometry?.holesAreaM2 ?? 0,
      // у черновиков до v1.0.4 полупериметра нет — берём габарит из DXF (ширина + высота)
      halfPerimMm:
        draft.halfPerimMm ??
        (draft.geometry
          ? round2(draft.geometry.boundsMm.w + draft.geometry.boundsMm.h)
          : 0),
      thicknessMm: draft.thicknessMm,
      bends: draft.ai?.bends ?? 0,
      welds: draft.ai?.welds ?? [],
      material: draft.material,
      qty: draft.qty,
      operations: draft.operations,
      customerMetal: draft.customerMetal ?? false,
      piercings: draft.geometry?.contours ?? 0,
      partsPerSheet: draft.partsPerSheet ?? 0,
      sheet: draft.sheet ?? null,
      manualWeightKg: draft.manualWeightKg ?? null,
    }),
    [draft],
  );

  const errors = validateInput(input);
  const result = useMemo(() => {
    if (errors.length) return null;
    return computeSmeta(input, draft.settings.tariffs, markup);
  }, [input, draft.settings.tariffs, markup, errors]);

  const save = async (status: "draft" | "ready") => {
    if (!result) return;
    setBusy(true);
    const id = savedId ?? `MC-${Date.now().toString(36).toUpperCase()}`;
    const calc = {
      id,
      title: draft.title,
      status,
      createdAt: new Date().toISOString(),
      total: result.total,
      qty: draft.qty,
      payload: JSON.stringify({ draft, markup }),
    };
    try {
      if (savedId) {
        await window.api.history.update(calc);
      } else {
        await window.api.history.save(calc);
        setSavedId(id);
        onSaved(id);
      }
    } finally {
      setBusy(false);
    }
  };

  const exportPdf = async () => {
    if (!result) return;
    setBusy(true);
    const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const rows = result.rows
      .map(
        (r) =>
          `<tr><td>${r.label}</td><td style="text-align:right">${fmt(r.amount)} ₽</td></tr>`,
      )
      .join("");
    const html = `<!doctype html><html lang="ru"><head><meta charset="utf-8">
      <style>body{font-family:Arial,sans-serif;color:#17231E;padding:40px}h1{font-size:20px}
      table{width:100%;border-collapse:collapse;margin-top:16px}td{padding:8px;border-bottom:1px solid #ddd}
      .total{font-size:18px;font-weight:bold;margin-top:16px}</style></head><body>
      <h1>Расчёт № ${esc(savedId ?? "MC-NEW")} — ${esc(draft.title)}</h1>
      <p>${new Date().toLocaleDateString("ru-RU")} · ${draft.material?.name ?? ""} · толщина ${draft.thicknessMm} мм · ${draft.qty} шт.</p>
      <table>${rows}</table>
      <p class="total">Итого: ${fmt(result.total)} ₽</p></body></html>`;
    try {
      const { path } = await window.api.export.pdf({
        html,
        suggestedName: `Расчёт ${draft.title}`,
      });
      if (path) alert(`Смета сохранена: ${path}`);
    } catch (err) {
      alert(`Не удалось сохранить PDF: ${(err as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="kit-section">
      <div className="section-heading">
        <div>
          <span>СМЕТА</span>
          <h2>{draft.title}</h2>
        </div>
        <p>
          {draft.dxfName} · {draft.material?.name} · {draft.thicknessMm} мм · {draft.qty} шт.
          {input.halfPerimMm > 0 && draft.operations.includes("bend")
            ? ` · полупериметр ${draft.halfPerimMm ?? input.halfPerimMm} мм`
            : ""}
        </p>
      </div>

      {errors.length > 0 && (
        <div className="component-board">
          {errors.map((e) => (
            <small key={e} className="error-text">{e}</small>
          ))}
        </div>
      )}

      {result && (
        <div className="component-board">
          <span className="board-label">РАЗБИВКА ПО ОПЕРАЦИЯМ (на 1 деталь)</span>
          <table className="smeta-table">
            <thead>
              <tr><th>Операция</th><th>Сумма</th></tr>
            </thead>
            <tbody>
              {result.rows.map((r) => (
                <tr key={r.key}>
                  <td>{r.label}</td>
                  <td>{fmt(r.amount)} ₽</td>
                </tr>
              ))}
            </tbody>
          </table>
          {draft.customerMetal && <small>Металл заказчика (давальческое сырьё) — в смету не включён</small>}
          {result.metalInfo && (
            <small>
              Металл: {result.metalInfo.sheets} лист(а) × {fmt(result.metalInfo.sheetCost)} ₽
              (в листе {result.metalInfo.partsPerSheet} шт, лист {fmt(result.metalInfo.sheetWeightKg)} кг) — отход не начисляется
            </small>
          )}
          <div className="field-demo markup-field">
            <label>Наценка</label>
            <div className="text-field">
              <input
                type="number"
                min="0"
                max="100"
                value={markup}
                onChange={(e) => setMarkup(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
              />
              <b>%</b>
            </div>
          </div>
          <div className="smeta-total">
            <span>Вес детали {fmt(result.weightKg)} кг · Итого за {draft.qty} шт.</span>
            <strong className="big-price">{fmt(result.total)} ₽</strong>
          </div>
          <div className="smeta-actions">
            <button className="button secondary" disabled={busy} onClick={() => save("draft")}>
              Сохранить черновик
            </button>
            <button className="button secondary" disabled={busy} onClick={() => save("ready")}>
              <Icon name="check" size={16} /> Утвердить
            </button>
            <button className="button primary" disabled={busy} onClick={exportPdf}>
              Экспорт PDF <Icon name="arrow" size={16} />
            </button>
            <button className="button ghost" onClick={onBack}>
              Новый расчёт
            </button>
          </div>
          {savedId && <small>Сохранено в истории как {savedId}</small>}
        </div>
      )}
    </section>
  );
}
