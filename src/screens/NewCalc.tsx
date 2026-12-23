import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { gapFor, materialPrice, nestOnSheet, validateInput, type NestResult } from "../core/calc";
import { round2 } from "../core/types";
import type { DxfGeometry, DrawingData, Material, OperationKey, SmetaInput } from "../core/types";
import type { Settings } from "../core/store";

export interface Draft {
  title: string;
  dxfName: string | null;
  pdfName: string | null;
  geometry: DxfGeometry | null;
  ai: DrawingData;
  material: Material | null;
  thicknessMm: number;
  qty: number;
  operations: OperationKey[];
  customerMetal: boolean;
  partsPerSheet: number;
  sheet: { w: number; h: number } | null;
  manualWeightKg: number | null;
  settings: Settings;
}

function DxfPreview({ geometry }: { geometry: DxfGeometry }) {
  const { segs, circles } = geometry.preview;
  const { w, h } = geometry.boundsMm;
  const pad = Math.max(w, h) * 0.08 || 10;
  const view = `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`;
  const stroke = Math.max(w, h) / 200 || 1;
  return (
    <svg viewBox={view} className="dxf-preview" role="img">
      {segs.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C8F15A" strokeWidth={stroke} />
      ))}
      {circles.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="#C8F15A" strokeWidth={stroke} />
      ))}
    </svg>
  );
}

function FileDrop({
  label,
  accept,
  onFile,
  file,
}: {
  label: string;
  accept: string;
  onFile: (f: File) => void;
  file: string | null;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  return (
    <div
      className={`upload-card file-drop ${over ? "over" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const f = e.dataTransfer.files[0];
        if (f) onFile(f);
      }}
    >
      <div className="upload-icon">
        <Icon name="file" />
      </div>
      <h3>{label}</h3>
      <p>{file ?? "Перетащите файл или выберите вручную"}</p>
      <button className="button secondary small" onClick={() => ref.current?.click()}>
        Выбрать файл
      </button>
      <input
        ref={ref}
        type="file"
        accept={accept}
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
        }}
      />
    </div>
  );
}

const fmt = (x: number) => x.toLocaleString("ru-RU", { maximumFractionDigits: 2 });

export default function NewCalc({ onComputed }: { onComputed: (draft: Draft) => void }) {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [title, setTitle] = useState("");
  const [materialId, setMaterialId] = useState("");
  const [thickness, setThickness] = useState("3");
  const [qty, setQty] = useState("1");
  const [ops, setOps] = useState<Record<string, boolean>>({
    cut: true,
    bend: false,
    weld: false,
    zinc: false,
  });
  const [dxf, setDxf] = useState<{ name: string; text: string } | null>(null);
  const [geometry, setGeometry] = useState<DxfGeometry | null>(null);
  const [dxfError, setDxfError] = useState<string | null>(null);
  const [pdf, setPdf] = useState<{ name: string } | null>(null);
  const [ai, setAi] = useState<DrawingData | null>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [manualBends, setManualBends] = useState("0");
  const [manualWelds, setManualWelds] = useState("");
  const [customerMetal, setCustomerMetal] = useState(false);
  const [manualWeight, setManualWeight] = useState("");
  const [sheetW, setSheetW] = useState("1250");
  const [sheetH, setSheetH] = useState("2500");
  const [sheetOn, setSheetOn] = useState(false);
  const [gapStr, setGapStr] = useState("");
  const [marginStr, setMarginStr] = useState("");

  useEffect(() => {
    window.api.settings.get().then((s) => {
      setSettings(s);
      if (s.materials[0]) setMaterialId(s.materials[0].id);
      if (s.sheet) {
        setSheetW(String(s.sheet.w));
        setSheetH(String(s.sheet.h));
      }
    });
  }, []);

  useEffect(() => {
    if (ai) {
      setManualBends(String(ai.bends));
      setManualWelds(ai.welds.map((w) => `${Math.round(w.lengthM * 1000)}x${w.legMm}`).join("; "));
    }
  }, [ai]);

  // при включении раскладки — предзаполнить зазор из таблицы толщин (только если поля пустые)
  useEffect(() => {
    if (sheetOn && settings && !gapStr && !marginStr) {
      const g = gapFor(settings.tariffs, Number(thickness) || 0);
      setGapStr(String(g));
      setMarginStr(String(g));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheetOn]);

  const material: Material | null = useMemo(
    () => settings?.materials.find((m) => m.id === materialId) ?? null,
    [settings, materialId],
  );

  const loadDxf = async (f: File) => {
    setDxfError(null);
    setGeometry(null);
    setManualWeight("");
    const text = await f.text();
    setDxf({ name: f.name, text });
    try {
      const g = await window.api.dxf.metrics(text);
      setGeometry(g);
      if (!title) setTitle(f.name.replace(/\.dxf$/i, ""));
    } catch (err) {
      setDxfError((err as Error).message);
    }
  };

  const loadPdf = async (f: File) => {
    setAiError(null);
    setAi(null);
    const buf = await f.arrayBuffer();
    setPdf({ name: f.name });
    setAiBusy(true);
    try {
      const { renderPdfToImages } = await import("../core/pdf");
      const images = await renderPdfToImages(buf);
      const data = await window.api.ai.analyze({ images });
      setAi(data);
    } catch (err) {
      setAiError((err as Error).message);
    } finally {
      setAiBusy(false);
    }
  };

  const parseManualWelds = (): { lengthM: number; legMm: number }[] =>
    manualWelds
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => {
        const [len, leg] = s.split(/[xх,]/).map((v) => parseFloat(v));
        return { lengthM: (Number.isFinite(len) ? len : 0) / 1000, legMm: Number.isFinite(leg) ? leg : 4 };
      })
      .filter((w) => w.lengthM > 0);

  const selectedOps = (Object.entries(ops) as [OperationKey, boolean][])
    .filter(([, v]) => v)
    .map(([k]) => k);

  /** визуальная раскладка: коридорный нестинг с отступом края и зазором */
  const nest: NestResult | null = useMemo(() => {
    if (!geometry || !sheetOn || !settings) return null;
    const W = Number(sheetW);
    const H = Number(sheetH);
    if (!(W > 0 && H > 0)) return null;
    return nestOnSheet(W, H, geometry.boundsMm.w, geometry.boundsMm.h, Number(marginStr) || 0, Number(gapStr) || 0);
  }, [geometry, sheetOn, sheetW, sheetH, settings, marginStr, gapStr]);

  const partsPerSheetCalc = nest?.count ?? 0;

  const sheetWeightKg = useMemo(() => {
    if (!partsPerSheetCalc || !material || !(Number(thickness) > 0)) return 0;
    return (Number(sheetW) / 1000) * (Number(sheetH) / 1000) * Number(thickness) * material.density;
  }, [partsPerSheetCalc, material, thickness, sheetW, sheetH]);

  const draftInput: SmetaInput = useMemo(
    () => ({
      cutLengthM: geometry?.cutLengthM ?? 0,
      holes: geometry?.holes ?? [],
      areaM2: geometry?.areaM2 ?? 0,
      holesAreaM2: geometry?.holesAreaM2 ?? 0,
      thicknessMm: Number(thickness) || 0,
      bends: parseInt(manualBends || "0", 10) || 0,
      welds: parseManualWelds(),
      material,
      qty: Math.max(1, Math.round(Number(qty) || 1)),
      operations: selectedOps,
      customerMetal,
      piercings: geometry?.contours ?? 0,
      partsPerSheet: partsPerSheetCalc,
      sheet: partsPerSheetCalc > 0 ? { w: Number(sheetW), h: Number(sheetH) } : null,
      manualWeightKg: Number(manualWeight) > 0 ? Number(manualWeight) : null,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [geometry, thickness, manualBends, manualWelds, material, qty, selectedOps.join(), customerMetal, partsPerSheetCalc, sheetW, sheetH, manualWeight],
  );

  const validation = useMemo(
    () => (settings ? validateInput(draftInput) : []),
    [draftInput, settings],
  );
  const hasOps = selectedOps.length > 0;
  const canCompute = hasOps && validation.length === 0;

  const compute = () => {
    if (!canCompute || !settings) return;
    onComputed({
      title: title || dxf?.name || "Расчёт без DXF",
      dxfName: dxf?.name ?? null,
      pdfName: pdf?.name ?? null,
      geometry,
      ai: { bends: draftInput.bends, welds: draftInput.welds },
      material,
      thicknessMm: draftInput.thicknessMm,
      qty: draftInput.qty,
      operations: selectedOps,
      customerMetal,
      partsPerSheet: partsPerSheetCalc,
      sheet: partsPerSheetCalc > 0 ? { w: Number(sheetW), h: Number(sheetH) } : null,
      manualWeightKg: Number(manualWeight) > 0 ? Number(manualWeight) : null,
      settings,
    });
  };

  const needMaterial = ops.zinc || (ops.cut && !customerMetal);
  const needWeight = needMaterial && !geometry;
  const weightShown = Number(manualWeight) > 0;

  const opCards = [
    { key: "cut", label: "Лазерная резка", sub: geometry ? `${fmt(geometry.cutLengthM)} м реза` : "нужен DXF" },
    { key: "bend", label: "Гибка", sub: `${parseInt(manualBends || "0", 10) || 0} гиб(ов)` },
    { key: "weld", label: "Сварка", sub: `${parseManualWelds().length} шов(ов)` },
    {
      key: "zinc",
      label: "Цинкование",
      sub: material?.noZinc ? "недоступно для материала" : geometry ? `${fmt((geometry.areaM2 - geometry.holesAreaM2) * 10000)} см²` : weightShown ? `${fmt(Number(manualWeight))} кг` : "нужен вес",
    },
  ];

  return (
    <section className="kit-section">
      <div className="section-heading">
        <div>
          <span>НОВЫЙ РАСЧЁТ</span>
          <h2>Загрузите чертежи</h2>
        </div>
        <p>
          DXF — контур и отверстия (для резки). PDF — линии гиба и сварные швы.
          Детали на гибку или сварку можно считать без DXF — загрузите PDF и выберите операции.
        </p>
      </div>

      <div className="card-examples">
        <FileDrop label="DXF — деталь" accept=".dxf" onFile={loadDxf} file={dxf?.name ?? null} />
        <FileDrop label="PDF — чертёж" accept=".pdf" onFile={loadPdf} file={pdf?.name ?? null} />
      </div>

      {dxfError && (
        <div className="component-board">
          <small className="error-text">
            <Icon name="info" size={12} /> {dxfError}
          </small>
        </div>
      )}

      {geometry && (
        <div className="component-board">
          <span className="board-label">ЧТО НАЙДЕНО В DXF</span>
          <div className="newcalc-grid">
            <DxfPreview geometry={geometry} />
            <div className="metrics">
              <div><span>Длина реза</span><b>{fmt(geometry.cutLengthM)} м</b></div>
              <div><span>Отверстия</span><b>{geometry.holes.length ? geometry.holes.map((h) => `Ø${h.d} × ${h.n}`).join(", ") : "нет"}</b></div>
              <div><span>Врезки / пазы</span><b>{geometry.cutouts.length ? `${geometry.cutouts.length} шт (${fmt(geometry.cutouts.reduce((s, c) => s + c.areaM2, 0) * 10000)} см²)` : "нет"}</b></div>
              <div><span>Проколы (врезки)</span><b>{geometry.contours}</b></div>
              <div><span>Габарит</span><b>{fmt(geometry.boundsMm.w)} × {fmt(geometry.boundsMm.h)} мм</b></div>
              <div><span>Площадь</span><b>{fmt(geometry.areaM2 * 10000)} см²</b></div>
            </div>
          </div>
        </div>
      )}

      {settings && (
        <div className="component-board">
          <span className="board-label">ПАРАМЕТРЫ ДЕТАЛИ</span>
          <div className="form-board params-grid">
            <div className="field-demo">
              <label>Название расчёта</label>
              <div className="text-field"><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Например, Кронштейн №4" /></div>
            </div>
            <div className="field-demo">
              <label>Материал{needMaterial ? "" : " (для гибки/сварки не нужен)"}</label>
              <div className="select-field">
                <span className="metal-chip" />
                <select
                  value={materialId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setMaterialId(id);
                    // у нержавейки/алюминия цинкование недоступно — снимаем галку, чтобы она не требовала вес
                    const m = settings.materials.find((x) => x.id === id);
                    if (m?.noZinc && ops.zinc) setOps({ ...ops, zinc: false });
                  }}
                >
                  {!needMaterial && <option value="">— не нужен —</option>}
                  {settings.materials.map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
                <Icon name="chevron" size={16} />
              </div>
            </div>
            <div className="field-demo">
              <label>Толщина листа</label>
              <div className="text-field"><input type="number" min="0" step="0.5" value={thickness} onChange={(e) => setThickness(e.target.value)} /><b>мм</b></div>
            </div>
            <div className="field-demo">
              <label>Количество</label>
              <div className="text-field"><input type="number" min="1" step="1" value={qty} onChange={(e) => setQty(e.target.value)} onBlur={() => setQty(String(Math.max(1, Math.round(Number(qty) || 1))))} /><b>шт</b></div>
            </div>
            {needWeight && (
              <div className="field-demo">
                <label>Вес детали (вручную)</label>
                <div className="text-field"><input type="number" min="0" step="0.01" value={manualWeight} onChange={(e) => setManualWeight(e.target.value)} /><b>кг</b></div>
                <small>Нужен для металла/цинкования: DXF не загружен</small>
              </div>
            )}
          </div>

          <div className="control-line" onClick={() => setCustomerMetal(!customerMetal)}>
            <button className={`checkbox ${customerMetal ? "checked" : ""}`}>
              {customerMetal && <Icon name="check" size={13} />}
            </button>
            <span>
              <b>Металл заказчика (давальческое сырьё)</b>
              <small>Строка «Металл» исключается из сметы — считаем только работы</small>
            </span>
          </div>

          {geometry && (
            <div className="control-line" onClick={() => setSheetOn(!sheetOn)}>
              <button className={`checkbox ${sheetOn ? "checked" : ""}`}>
                {sheetOn && <Icon name="check" size={13} />}
              </button>
              <span>
                <b>Раскладка на лист</b>
                <small>Металл считается по целым листам, без процента отхода</small>
              </span>
            </div>
          )}

          {geometry && sheetOn && (
            <div className="form-board params-grid sheet-fields">
              <div className="field-demo">
                <label>Лист — ширина</label>
                <div className="text-field"><input type="number" min="0" value={sheetW} onChange={(e) => setSheetW(e.target.value)} /><b>мм</b></div>
              </div>
              <div className="field-demo">
                <label>Лист — высота</label>
                <div className="text-field"><input type="number" min="0" value={sheetH} onChange={(e) => setSheetH(e.target.value)} /><b>мм</b></div>
              </div>
              <div className="field-demo">
                <label>Отступ от края листа</label>
                <div className="text-field"><input type="number" min="0" value={marginStr} onChange={(e) => setMarginStr(e.target.value)} /><b>мм</b></div>
              </div>
              <div className="field-demo">
                <label>Зазор между деталями</label>
                <div className="text-field"><input type="number" min="0" value={gapStr} onChange={(e) => setGapStr(e.target.value)} /><b>мм</b></div>
              </div>
            </div>
          )}

          {geometry && sheetOn && nest && nest.count > 0 && (() => {
            const W = Number(sheetW);
            const H = Number(sheetH);
            const maxSide = Math.max(W, H);
            const pad = maxSide * 0.04;
            return (
              <div className="nest-panel">
                <svg viewBox={`${-pad} ${-pad} ${W + pad * 2} ${H + pad * 2}`} className="nest-svg">
                  <rect x={0} y={0} width={W} height={H} fill="#f2f5f2" stroke="#69746E" strokeWidth={maxSide / 300} />
                  {nest.positions.map((p, i) => (
                    <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} fill="rgba(200,241,90,0.10)" stroke="#7ca53a" strokeWidth={maxSide / 500} />
                  ))}
                </svg>
                <div className="metrics nest-metrics">
                  <div><span>Влезает на лист</span><b>{nest.count} шт</b></div>
                  {Number(qty) >= 1 && nest.count > 0 && (() => {
                    const sheets = Math.ceil(Math.max(1, Math.round(Number(qty) || 1)) / nest.count);
                    const metalApplies = ops.cut && !customerMetal && material;
                    return (
                      <>
                        <div><span>Тираж {Math.round(Number(qty))} шт — потребуется</span><b>{sheets} лист(ов)</b></div>
                        {metalApplies && sheetWeightKg > 0 && (
                          <div><span>Металл на тираж</span><b>{fmt(round2(sheets * (sheetWeightKg / 1000) * materialPrice(material, Number(thickness) || 0)))} ₽</b></div>
                        )}
                        {ops.cut && customerMetal && (
                          <div><span>Металл заказчика</span><b>в смету не включается</b></div>
                        )}
                        {!ops.cut && (
                          <div><span>Без резки металл</span><b>не начисляется</b></div>
                        )}
                      </>
                    );
                  })()}
                  {ops.cut && !customerMetal && material && sheetWeightKg > 0 && (
                    <>
                      <div><span>Вес листа</span><b>{fmt(sheetWeightKg)} кг</b></div>
                      <div><span>Цена листа</span><b>{fmt((sheetWeightKg / 1000) * materialPrice(material, Number(thickness) || 0))} ₽</b></div>
                    </>
                  )}
                </div>
              </div>
            );
          })()}

          <span className="board-label">ОПЕРАЦИИ</span>
          <div className="radio-cards ops-cards">
            {opCards.map((op, i) => {
              const disabled = op.key === "zinc" && material?.noZinc;
              const active = ops[op.key] && !disabled;
              return (
                <button
                  key={op.key}
                  className={active ? "selected" : ""}
                  disabled={disabled}
                  onClick={() => setOps({ ...ops, [op.key]: !ops[op.key] })}
                >
                  <span className="process-number">0{i + 1}</span>
                  <strong>{op.label}</strong>
                  <small>{op.sub}</small>
                  <i>{active && <Icon name="check" size={13} />}</i>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {(ops.bend || ops.weld) && (
        <div className="component-board">
          <span className="board-label">
            {pdf && aiBusy ? "ИИ ЧИТАЕТ ЧЕРТЁЖ…" : "ГИБЫ И СВАРНЫЕ ШВЫ"}
          </span>
          {pdf && aiBusy && <p>Это занимает до минуты — можно заполнить и вручную.</p>}
          {pdf && aiError && <small className="error-text">{aiError}</small>}
          <div className="form-board params-grid">
            {ops.bend && (
              <div className="field-demo">
                <label>Количество линий гиба</label>
                <div className="text-field"><input value={manualBends} onChange={(e) => setManualBends(e.target.value)} /><b>шт</b></div>
              </div>
            )}
            {ops.weld && (
              <div className="field-demo">
                <label>Сварные швы — длина в мм и катет, через «;»</label>
                <div className="text-field"><input placeholder="300x4; 150x3" value={manualWelds} onChange={(e) => setManualWelds(e.target.value)} /></div>
                <small>Например: 300x4; 150x3 — шов 300 мм с катетом 4 и шов 150 мм с катетом 3</small>
              </div>
            )}
          </div>
          {ai && (
            <small className="success-text">
              Разбор PDF (ИИ) подставлен выше — значения можно править.
            </small>
          )}
        </div>
      )}

      {settings && (
        <div className="component-board compute-bar">
          <button className="button primary" onClick={compute} disabled={!canCompute}>
            Рассчитать стоимость <Icon name="arrow" />
          </button>
          {validation.map((e) => (
            <small key={e} className="error-text">{e}</small>
          ))}
          {!hasOps && <small className="error-text">Выберите хотя бы одну операцию</small>}
        </div>
      )}
    </section>
  );
}
