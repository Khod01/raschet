import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { gapFor, materialPrice, nestOnSheet, sheetMetalBreakdown, validateInput, type NestResult } from "../core/calc";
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
  /** полупериметр детали (ширина + высота), мм — по нему цена гибки; у старых черновиков может отсутствовать */
  halfPerimMm: number;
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
    <svg viewBox={view} className="dxf-preview" role="img" aria-label="Предпросмотр контура DXF">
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
  title,
  badge,
  hint,
  status,
  accept,
  onFile,
  file,
}: {
  title: string;
  badge: string;
  hint: string;
  status?: string;
  accept: string;
  onFile: (f: File) => void;
  file: string | null;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  return (
    <div
      className={`upload-card file-drop ${over ? "over" : ""} ${file ? "has-file" : ""}`}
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
      <div className="file-drop-head">
        <span className="upload-icon">
          <Icon name="file" size={20} />
        </span>
        <div className="file-drop-titles">
          <div className="file-drop-title">
            <h3>{title}</h3>
            <span className="file-badge">{badge}</span>
          </div>
          <p>{hint}</p>
        </div>
      </div>
      <div className="file-drop-actions">
        <button
          type="button"
          className="button secondary small"
          onClick={() => ref.current?.click()}
        >
          {file ? "Заменить файл" : "Выбрать файл"}
        </button>
        {file && (
          <span className="file-chip" title={file}>
            <Icon name="check" size={13} />
            <span>{file}</span>
          </span>
        )}
        {status && <span className="file-chip pending">{status}</span>}
      </div>
      <input
        ref={ref}
        type="file"
        accept={accept}
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = "";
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
  const [halfPerim, setHalfPerim] = useState("");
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
      setManualWelds(ai.welds.map((w) => String(Math.round(w.lengthM * 1000))).join("; "));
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
    // старый полупериметр от предыдущей детали не должен пережить неудачную замену DXF
    setHalfPerim("");
    const text = await f.text();
    setDxf({ name: f.name, text });
    try {
      const g = await window.api.dxf.metrics(text);
      setGeometry(g);
      // полупериметр детали = ширина + высота габарита — по нему выбирается диапазон цены гибки
      setHalfPerim(String(round2(g.boundsMm.w + g.boundsMm.h)));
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

  // длина швов в мм через «;» (старый формат «300x4» читается по первому числу)
  const parseManualWelds = (): { lengthM: number }[] =>
    manualWelds
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => {
        const lenMm = parseFloat(s.replace(",", "."));
        return { lengthM: (Number.isFinite(lenMm) ? lenMm : 0) / 1000 };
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

  // тот же расчёт, что и в смете: толщина в мм переводится в метры, округления совпадают с metalInfo
  const sheetMetal = useMemo(() => {
    if (!partsPerSheetCalc || !material || !(Number(thickness) > 0)) return null;
    return sheetMetalBreakdown(
      { w: Number(sheetW), h: Number(sheetH) },
      Number(thickness),
      material.density,
      materialPrice(material, Number(thickness) || 0),
      Math.max(1, Math.round(Number(qty) || 1)),
      partsPerSheetCalc,
    );
  }, [partsPerSheetCalc, material, thickness, sheetW, sheetH, qty]);

  const draftInput: SmetaInput = useMemo(
    () => ({
      cutLengthM: geometry?.cutLengthM ?? 0,
      holes: geometry?.holes ?? [],
      areaM2: geometry?.areaM2 ?? 0,
      holesAreaM2: geometry?.holesAreaM2 ?? 0,
      halfPerimMm: Number(halfPerim.replace(",", ".")) || 0,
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
    [geometry, halfPerim, thickness, manualBends, manualWelds, material, qty, selectedOps.join(), customerMetal, partsPerSheetCalc, sheetW, sheetH, manualWeight],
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
      halfPerimMm: draftInput.halfPerimMm,
      qty: draftInput.qty,
      operations: selectedOps,
      customerMetal,
      partsPerSheet: partsPerSheetCalc,
      sheet: partsPerSheetCalc > 0 ? { w: Number(sheetW), h: Number(sheetH) } : null,
      manualWeightKg: Number(manualWeight) > 0 ? Number(manualWeight) : null,
      settings,
    });
  };

  const needMaterial = ops.zinc || ops.weld || (ops.cut && !customerMetal);
  const needWeight = (ops.zinc || (ops.cut && !customerMetal)) && !geometry;

  // если материал снова обязателен (включили резку/сварку/цинкование), а в селекте осталось
  // «— не нужен —» от режима «только гибка», подставляем первый материал из настроек
  useEffect(() => {
    if (!settings || !needMaterial) return;
    if (materialId && settings.materials.some((m) => m.id === materialId)) return;
    if (settings.materials[0]) setMaterialId(settings.materials[0].id);
  }, [needMaterial, materialId, settings]);

  const opCards = [
    { key: "cut", label: "Лазерная резка", sub: geometry ? `${fmt(geometry.cutLengthM)} м реза` : "нужен DXF" },
    { key: "bend", label: "Гибка", sub: `${parseInt(manualBends || "0", 10) || 0} гиб(ов)` },
    { key: "weld", label: "Сварка", sub: `${parseManualWelds().length} шов(ов)` },
    {
      key: "zinc",
      label: "Цинкование",
      sub: material?.noZinc ? "недоступно для материала" : geometry ? `${fmt((geometry.areaM2 - geometry.holesAreaM2) * 10000)} см²` : Number(manualWeight) > 0 ? `${fmt(Number(manualWeight))} кг` : "нужен вес",
    },
  ];

  return (
    <section className="kit-section calc-page">
      <div className="section-heading">
        <div>
          <span>НОВЫЙ РАСЧЁТ</span>
          <h2>Загрузите чертежи</h2>
        </div>
        <p>
          DXF — контур и отверстия (для резки). PDF — линии гиба и сварные швы. Детали на гибку или
          сварку можно считать без DXF — загрузите PDF и выберите операции.
        </p>
      </div>

      <div className="calc-stack">
        <div className="component-board calc-panel">
          <div className="calc-panel-head">
            <span className="step-badge">1</span>
            <div className="calc-panel-titles">
              <b>Чертежи</b>
              <small>DXF нужен для резки и металла, PDF — чтобы ИИ прочитал гибы и сварные швы</small>
            </div>
          </div>

          <div className="card-examples calc-files">
            <FileDrop
              title="DXF — деталь"
              badge="контур и отверстия"
              hint="Перетащите файл сюда или выберите вручную"
              accept=".dxf"
              onFile={loadDxf}
              file={dxf?.name ?? null}
            />
            <FileDrop
              title="PDF — чертёж"
              badge="гибы и швы"
              hint="ИИ подставит количество гибов и длину сварных швов"
              status={aiBusy ? "ИИ читает чертёж…" : undefined}
              accept=".pdf"
              onFile={loadPdf}
              file={pdf?.name ?? null}
            />
          </div>

          {dxfError && (
            <div className="calc-alert error">
              <Icon name="info" size={14} />
              <span>DXF: {dxfError}</span>
            </div>
          )}
          {aiError && (
            <div className="calc-alert error">
              <Icon name="info" size={14} />
              <span>PDF: {aiError}</span>
            </div>
          )}

          {geometry && (
            <div className="dxf-result">
              <div className="dxf-result-head">
                <span className="board-label">ЧТО НАЙДЕНО В DXF</span>
                <span className="status-badge">распознано</span>
              </div>
              <div className="newcalc-grid">
                <DxfPreview geometry={geometry} />
                <div className="metrics">
                  <div><span>Длина реза</span><b>{fmt(geometry.cutLengthM)} м</b></div>
                  <div><span>Отверстия</span><b>{geometry.holes.length ? geometry.holes.map((h) => `Ø${h.d} × ${h.n}`).join(", ") : "нет"}</b></div>
                  <div><span>Врезки / пазы</span><b>{geometry.cutouts.length ? `${geometry.cutouts.length} шт (${fmt(geometry.cutouts.reduce((s, c) => s + c.areaM2, 0) * 10000)} см²)` : "нет"}</b></div>
                  <div><span>Проколы (контуры)</span><b>{geometry.contours}</b></div>
                  <div><span>Габарит</span><b>{fmt(geometry.boundsMm.w)} × {fmt(geometry.boundsMm.h)} мм</b></div>
                  <div><span>Полупериметр</span><b>{fmt(geometry.boundsMm.w + geometry.boundsMm.h)} мм</b></div>
                  <div><span>Площадь</span><b>{fmt(geometry.areaM2 * 10000)} см²</b></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {settings && (
          <div className="component-board calc-panel">
            <div className="calc-panel-head">
              <span className="step-badge">2</span>
              <div className="calc-panel-titles">
                <b>Деталь</b>
                <small>Материал, толщина, тираж и раскладка на лист</small>
              </div>
            </div>

            <div className="params-grid calc-params calc-params-main">
              <div className="field-demo">
                <label htmlFor="calc-title">Название расчёта</label>
                <div className="text-field">
                  <input id="calc-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Например, Кронштейн №4" />
                </div>
              </div>
              <div className="field-demo">
                <label htmlFor="calc-material">
                  Материал{needMaterial ? "" : " (для гибки не нужен)"}
                </label>
                <div className="select-field">
                  <span className="metal-chip" />
                  <select
                    id="calc-material"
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
                {ops.weld && (
                  <small>Цена сварки берётся из таблицы выбранного материала</small>
                )}
              </div>
              <div className="field-demo">
                <label htmlFor="calc-thickness">Толщина листа</label>
                <div className="text-field">
                  <input id="calc-thickness" type="number" min="0" step="0.5" value={thickness} onChange={(e) => setThickness(e.target.value)} />
                  <b>мм</b>
                </div>
              </div>
              <div className="field-demo">
                <label htmlFor="calc-qty">Количество</label>
                <div className="text-field">
                  <input id="calc-qty" type="number" min="1" step="1" value={qty} onChange={(e) => setQty(e.target.value)} onBlur={() => setQty(String(Math.max(1, Math.round(Number(qty) || 1))))} />
                  <b>шт</b>
                </div>
              </div>
              {needWeight && (
                <div className="field-demo">
                  <label htmlFor="calc-weight">Вес детали (вручную)</label>
                  <div className="text-field">
                    <input id="calc-weight" type="number" min="0" step="0.01" value={manualWeight} onChange={(e) => setManualWeight(e.target.value)} />
                    <b>кг</b>
                  </div>
                  <small>Нужен для металла/цинкования: DXF не загружен</small>
                </div>
              )}
            </div>

            <div className="calc-options">
              <button
                type="button"
                className={`control-line option ${customerMetal ? "checked" : ""}`}
                aria-pressed={customerMetal}
                onClick={() => setCustomerMetal(!customerMetal)}
              >
                <span className={`checkbox ${customerMetal ? "checked" : ""}`}>
                  {customerMetal && <Icon name="check" size={13} />}
                </span>
                <span>
                  <b>Металл заказчика (давальческое сырьё)</b>
                  <small>Строка «Металл» исключается из сметы — считаем только работы</small>
                </span>
              </button>

              {geometry && (
                <button
                  type="button"
                  className={`control-line option ${sheetOn ? "checked" : ""}`}
                  aria-pressed={sheetOn}
                  onClick={() => setSheetOn(!sheetOn)}
                >
                  <span className={`checkbox ${sheetOn ? "checked" : ""}`}>
                    {sheetOn && <Icon name="check" size={13} />}
                  </span>
                  <span>
                    <b>Раскладка на лист</b>
                    <small>Металл считается по целым листам, без процента отхода</small>
                  </span>
                </button>
              )}
            </div>

            {geometry && sheetOn && (
              <div className="calc-subpanel">
                <span className="calc-subpanel-title">Раскладка на лист</span>
                <div className="params-grid calc-params sheet-fields">
                  <div className="field-demo">
                    <label htmlFor="sheet-w">Лист — ширина</label>
                    <div className="text-field"><input id="sheet-w" type="number" min="0" value={sheetW} onChange={(e) => setSheetW(e.target.value)} /><b>мм</b></div>
                  </div>
                  <div className="field-demo">
                    <label htmlFor="sheet-h">Лист — высота</label>
                    <div className="text-field"><input id="sheet-h" type="number" min="0" value={sheetH} onChange={(e) => setSheetH(e.target.value)} /><b>мм</b></div>
                  </div>
                  <div className="field-demo">
                    <label htmlFor="sheet-margin">Отступ от края листа</label>
                    <div className="text-field"><input id="sheet-margin" type="number" min="0" value={marginStr} onChange={(e) => setMarginStr(e.target.value)} /><b>мм</b></div>
                  </div>
                  <div className="field-demo">
                    <label htmlFor="sheet-gap">Зазор между деталями</label>
                    <div className="text-field"><input id="sheet-gap" type="number" min="0" value={gapStr} onChange={(e) => setGapStr(e.target.value)} /><b>мм</b></div>
                  </div>
                </div>

                {nest && nest.count > 0 && (() => {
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
                          const sheets = sheetMetal?.sheets ?? Math.ceil(Math.max(1, Math.round(Number(qty) || 1)) / nest.count);
                          const metalApplies = ops.cut && !customerMetal && sheetMetal;
                          return (
                            <>
                              <div><span>Тираж {Math.round(Number(qty))} шт — потребуется</span><b>{sheets} лист(ов)</b></div>
                              {metalApplies && sheetMetal && (
                                <div><span>Металл на тираж</span><b>{fmt(sheetMetal.metalTotal)} ₽</b></div>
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
                        {ops.cut && !customerMetal && sheetMetal && (
                          <>
                            <div><span>Вес листа</span><b>{fmt(sheetMetal.sheetWeightKg)} кг</b></div>
                            <div><span>Цена листа</span><b>{fmt(sheetMetal.sheetCost)} ₽</b></div>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        {settings && (
          <div className="component-board calc-panel">
            <div className="calc-panel-head">
              <span className="step-badge">3</span>
              <div className="calc-panel-titles">
                <b>Операции</b>
                <small>Выберите, что считать — можно несколько операций сразу</small>
              </div>
            </div>

            <div className="radio-cards ops-cards">
              {opCards.map((op, i) => {
                const disabled = op.key === "zinc" && material?.noZinc;
                const active = ops[op.key] && !disabled;
                return (
                  <button
                    type="button"
                    key={op.key}
                    className={active ? "selected" : ""}
                    disabled={disabled}
                    aria-pressed={active}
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

            {(ops.bend || ops.weld) && (
              <div className="calc-subpanel">
                <span className="calc-subpanel-title">
                  {pdf && aiBusy ? "ИИ читает чертёж…" : "Гибы и сварные швы"}
                </span>
                {pdf && aiBusy && (
                  <p className="calc-note">Это занимает до минуты — можно заполнить и вручную.</p>
                )}
                <div className="params-grid calc-params">
                  {ops.bend && (
                    <div className="field-demo">
                      <label htmlFor="calc-bends">Количество линий гиба</label>
                      <div className="text-field">
                        <input id="calc-bends" inputMode="numeric" value={manualBends} onChange={(e) => setManualBends(e.target.value)} />
                        <b>шт</b>
                      </div>
                    </div>
                  )}
                  {ops.bend && (
                    <div className="field-demo">
                      <label htmlFor="calc-halfperim">Полупериметр детали</label>
                      <div className="text-field">
                        <input
                          id="calc-halfperim"
                          type="number"
                          min="0"
                          step="1"
                          value={halfPerim}
                          placeholder={geometry ? undefined : "например, 800"}
                          onChange={(e) => setHalfPerim(e.target.value)}
                        />
                        <b>мм</b>
                      </div>
                      <small>
                        {geometry
                          ? "Подставлен из DXF (ширина + высота габарита) — можно поправить; по нему выбирается диапазон цены гибки"
                          : "Ширина + высота детали, мм — по нему выбирается диапазон цены гибки"}
                      </small>
                    </div>
                  )}
                  {ops.weld && (
                    <div className="field-demo">
                      <label htmlFor="calc-welds">Длина сварных швов</label>
                      <div className="text-field">
                        <input
                          id="calc-welds"
                          placeholder="300; 150"
                          value={manualWelds}
                          onChange={(e) => setManualWelds(e.target.value)}
                        />
                      </div>
                      <small>
                        Длины в мм через «;», например: 300; 150 — два шва 300 и 150 мм. Цена
                        зависит от толщины металла и выбранного материала
                      </small>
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
          </div>
        )}

        {settings && (
          <div className="component-board compute-bar">
            <button type="button" className="button primary calc-submit" onClick={compute} disabled={!canCompute}>
              Рассчитать стоимость <Icon name="arrow" />
            </button>
            <div className="compute-hint">
              {validation.map((e) => (
                <small key={e} className="error-text">{e}</small>
              ))}
              {!hasOps && <small className="error-text">Выберите хотя бы одну операцию</small>}
              {canCompute && (
                <small className="success-text">Всё готово — нажмите «Рассчитать стоимость»</small>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
