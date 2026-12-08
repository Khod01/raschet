import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import type { DxfGeometry, DrawingData } from "../core/types";
import type { Settings } from "../core/store";

export interface Draft {
  title: string;
  dxfName: string;
  pdfName: string | null;
  geometry: DxfGeometry;
  ai: DrawingData | null;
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
  const [pdf, setPdf] = useState<{ name: string; base64: string } | null>(null);
  const [ai, setAi] = useState<DrawingData | null>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [manualBends, setManualBends] = useState("0");
  const [manualWelds, setManualWelds] = useState("");

  useEffect(() => {
    window.api.settings.get().then((s) => {
      setSettings(s);
      if (s.materials[0]) setMaterialId(s.materials[0].id);
    });
  }, []);

  const material = useMemo(
    () => settings?.materials.find((m) => m.id === materialId) ?? null,
    [settings, materialId],
  );

  const loadDxf = async (f: File) => {
    setDxfError(null);
    setGeometry(null);
    setAi(null);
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
    let binary = "";
    const bytes = new Uint8Array(buf);
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    const base64 = btoa(binary);
    setPdf({ name: f.name, base64 });
    setAiBusy(true);
    try {
      const data = await window.api.ai.analyze({ pdfBase64: base64, filename: f.name });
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

  const canCompute =
    geometry &&
    material &&
    Number(thickness) > 0 &&
    Number(qty) >= 1 &&
    dxf &&
    (ai || !pdf || aiError); // ИИ нужен только если PDF есть и анализ шёл

  const compute = () => {
    if (!canCompute || !geometry || !material || !settings) return;
    const bends = ai ? ai.bends : parseInt(manualBends || "0", 10) || 0;
    const welds = ai ? ai.welds : parseManualWelds();
    onComputed({
      title: title || dxf!.name,
      dxfName: dxf!.name,
      pdfName: pdf?.name ?? null,
      geometry,
      ai: { bends, welds },
      settings,
      ...(material && { materialId: material.id }),
      ...(Number(thickness) > 0 && { thicknessMm: Number(thickness) }),
      qty: Math.max(1, Math.round(Number(qty) || 1)),
      operations: Object.entries(ops).filter(([, v]) => v).map(([k]) => k),
    } as Draft & Record<string, unknown>);
  };

  const opCards = [
    { key: "cut", label: "Лазерная резка", sub: `${fmt(geometry?.cutLengthM ?? 0)} м реза` },
    { key: "bend", label: "Гибка", sub: ai ? `${ai.bends} гиб(ов)` : "кол-во гибов" },
    { key: "weld", label: "Сварка", sub: ai ? `${ai.welds.length} шов(ов)` : "швы вручную" },
    { key: "zinc", label: "Цинкование", sub: material?.noZinc ? "недоступно для материала" : `${fmt(((geometry?.areaM2 ?? 0) - (geometry?.holesAreaM2 ?? 0)) * 10000)} см²` },
  ];

  return (
    <section className="kit-section">
      <div className="section-heading">
        <div>
          <span>НОВЫЙ РАСЧЁТ</span>
          <h2>Загрузите чертежи</h2>
        </div>
        <p>DXF — контур и отверстия, PDF — линии гиба и сварные швы.</p>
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
              <div><span>Габарит</span><b>{fmt(geometry.boundsMm.w)} × {fmt(geometry.boundsMm.h)} мм</b></div>
              <div><span>Площадь</span><b>{fmt(geometry.areaM2 * 10000)} см²</b></div>
            </div>
          </div>
        </div>
      )}

      {pdf && aiBusy && (
        <div className="component-board">
          <p>ИИ читает чертёж… это занимает до минуты.</p>
        </div>
      )}

      {pdf && aiError && (
        <div className="component-board">
          <small className="error-text">{aiError}</small>
          <span className="board-label">РУЧНОЙ ВВОД</span>
          <div className="field-demo">
            <label>Количество линий гиба</label>
            <div className="text-field"><input value={manualBends} onChange={(e) => setManualBends(e.target.value)} /><b>шт</b></div>
          </div>
          <div className="field-demo">
            <label>Сварные швы — длина в мм и катет, через «;»</label>
            <div className="text-field"><input placeholder="300x4; 150x3" value={manualWelds} onChange={(e) => setManualWelds(e.target.value)} /></div>
            <small>Например: 300x4; 150x3 — шов 300 мм с катетом 4 и шов 150 мм с катетом 3</small>
          </div>
        </div>
      )}

      {pdf && ai && (
        <div className="component-board">
          <span className="board-label">РАЗБОР PDF (ИИ)</span>
          <div className="metrics">
            <div><span>Линий гиба</span><b>{ai.bends}</b></div>
            <div>
              <span>Сварные швы</span>
              <b>{ai.welds.length ? ai.welds.map((w) => `${fmt(w.lengthM * 1000)} мм · К${w.legMm}`).join("; ") : "нет"}</b>
            </div>
          </div>
        </div>
      )}

      {geometry && material && (
        <div className="component-board">
          <span className="board-label">ПАРАМЕТРЫ ДЕТАЛИ</span>
          <div className="form-board params-grid">
            <div className="field-demo">
              <label>Название расчёта</label>
              <div className="text-field"><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Например, Кронштейн №4" /></div>
            </div>
            <div className="field-demo">
              <label>Материал</label>
              <div className="select-field">
                <span className="metal-chip" />
                <select value={materialId} onChange={(e) => setMaterialId(e.target.value)}>
                  {settings!.materials.map((m) => (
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
              <div className="text-field"><input type="number" min="1" step="1" value={qty} onChange={(e) => setQty(e.target.value)} /><b>шт</b></div>
            </div>
          </div>

          <span className="board-label">ОПЕРАЦИИ</span>
          <div className="radio-cards ops-cards">
            {opCards.map((op, i) => {
              const disabled = op.key === "zinc" && material.noZinc;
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

      {geometry && material && (
        <div className="component-board compute-bar">
          <button className="button primary" onClick={compute} disabled={!ops.cut}>
            Рассчитать стоимость <Icon name="arrow" />
          </button>
          <small>Резка обязательна: деталь начинается с вырезания контура.</small>
        </div>
      )}
    </section>
  );
}
