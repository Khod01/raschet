import { useEffect, useState } from "react";
import { Icon } from "../components/Icon";
import type { Material, Tariffs } from "../core/types";
import type { Settings } from "../core/store";

const num = (v: string) => (Number.isFinite(parseFloat(v.replace(",", "."))) ? parseFloat(v.replace(",", ".")) : 0);

function NumberTable({
  title,
  rows,
  columns,
  onChange,
}: {
  title: string;
  rows: { maxMm?: number; legMm?: number; k: number }[];
  columns: [string, string];
  onChange: (i: number, field: "k", value: number) => void;
}) {
  return (
    <div className="field-demo wide">
      <label>{title}</label>
      <table className="smeta-table coeff-table">
        <thead>
          <tr>
            <th>{columns[0]}</th>
            <th>{columns[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.maxMm === Infinity ? "выше" : r.maxMm ?? r.legMm}</td>
              <td>
                <input
                  type="number"
                  step="0.1"
                  value={r.k}
                  onChange={(e) => onChange(i, "k", num(e.target.value))}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Settings() {
  const [s, setS] = useState<Settings | null>(null);
  const [saved, setSaved] = useState(false);
  const [models, setModels] = useState<{ id: string; name: string }[]>([]);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    window.api.settings.get().then(setS);
  }, []);

  const save = async (next?: Settings) => {
    if (!s) return;
    const value = next ?? s;
    setS(value);
    await window.api.settings.set(value);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const upd = (patch: Partial<Settings>) => {
    if (!s) return;
    setS({ ...s, ...patch });
  };

  const updTariffs = (patch: Partial<Tariffs>) => {
    if (!s) return;
    setS({ ...s, tariffs: { ...s.tariffs, ...patch } });
  };

  const loadModels = async () => {
    if (!s) return;
    setTesting(true);
    try {
      const r = await window.api.ai.models(s.apiKey);
      if (r.error) {
        setTestResult(`Ошибка: ${r.error}`);
      } else {
        setModels(r.models);
        setTestResult(`Доступно моделей: ${r.models.length}`);
      }
    } finally {
      setTesting(false);
    }
  };

  const updMaterial = (i: number, patch: Partial<Material>) => {
    if (!s) return;
    const materials = s.materials.map((m, idx) => (idx === i ? { ...m, ...patch } : m));
    setS({ ...s, materials });
  };

  const addMaterial = () => {
    if (!s) return;
    setS({
      ...s,
      materials: [
        ...s.materials,
        { id: `m${Date.now().toString(36)}`, name: "Новый материал", density: 7850, pricePerTon: 75000, noZinc: false },
      ],
    });
  };

  const removeMaterial = (i: number) => {
    if (!s) return;
    setS({ ...s, materials: s.materials.filter((_, idx) => idx !== i) });
  };

  const fmt = (x: number) => x.toLocaleString("ru-RU");

  if (!s) return <section className="kit-section"><p>Загрузка…</p></section>;

  return (
    <section className="kit-section">
      <div className="section-heading">
        <div>
          <span>КОНФИГУРАЦИЯ</span>
          <h2>Настройки</h2>
        </div>
        <p>Тарифы, материалы и параметры ИИ. Изменения применяются ко всем новым расчётам.</p>
      </div>

      <div className="component-board">
        <span className="board-label">ИИ (OPENCODE ZEN)</span>
        <div className="form-board params-grid">
          <div className="field-demo wide">
            <label>API-ключ</label>
            <div className="text-field">
              <input
                type={showKey ? "text" : "password"}
                placeholder="oc_sk_…"
                value={s.apiKey}
                onChange={(e) => upd({ apiKey: e.target.value.trim() })}
              />
              <button
                className="button ghost small"
                onClick={() => setShowKey(!showKey)}
                aria-label="Показать ключ"
              >
                <Icon name={showKey ? "close" : "search"} size={14} />
              </button>
            </div>
            <small>Ключ из OpenCode Zen (console.opencode.ai). Пробелы обрезаются автоматически.</small>
          </div>
          <div className="field-demo">
            <label>Модель</label>
            <div className="select-field">
              <select value={s.model} onChange={(e) => upd({ model: e.target.value })}>
                {(models.length ? models : [{ id: s.model, name: s.model }]).map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
              <Icon name="chevron" size={16} />
            </div>
            <small>По умолчанию бесплатная subq-savant-1.4-free</small>
          </div>
        </div>
        <div className="smeta-actions">
          <button className="button secondary small" disabled={testing || !s.apiKey} onClick={loadModels}>
            <Icon name="check" size={14} /> Проверить API и загрузить модели
          </button>
          {testResult && <small>{testResult}</small>}
        </div>
      </div>

      <div className="component-board">
        <span className="board-label">ТАРИФЫ</span>
        <div className="form-board params-grid">
          <div className="field-demo">
            <label>Отход металла</label>
            <div className="text-field">
              <input
                type="number"
                step="0.01"
                min="0"
                max="1"
                value={s.tariffs.wasteRate}
                onChange={(e) => updTariffs({ wasteRate: num(e.target.value) })}
              />
              <b>доля</b>
            </div>
          </div>
          <div className="field-demo">
            <label>Лазерная резка</label>
            <div className="text-field">
              <input
                type="number"
                value={s.tariffs.cutPerMeter}
                onChange={(e) => updTariffs({ cutPerMeter: num(e.target.value) })}
              />
              <b>₽/м</b>
            </div>
          </div>
          <div className="field-demo">
            <label>Гибка</label>
            <div className="text-field">
              <input
                type="number"
                value={s.tariffs.bendEach}
                onChange={(e) => updTariffs({ bendEach: num(e.target.value) })}
              />
              <b>₽/гиб</b>
            </div>
          </div>
          <div className="field-demo">
            <label>Сварка</label>
            <div className="text-field">
              <input
                type="number"
                value={s.tariffs.weldPerMeter}
                onChange={(e) => updTariffs({ weldPerMeter: num(e.target.value) })}
              />
              <b>₽/м</b>
            </div>
          </div>
          <div className="field-demo">
            <label>Цинкование</label>
            <div className="text-field">
              <input
                type="number"
                value={s.tariffs.zincPerTon}
                onChange={(e) => updTariffs({ zincPerTon: num(e.target.value) })}
              />
              <b>₽/т</b>
            </div>
          </div>
          <div className="field-demo">
            <label>Наценка по умолчанию</label>
            <div className="text-field">
              <input
                type="number"
                value={s.tariffs.markupPct}
                onChange={(e) => updTariffs({ markupPct: num(e.target.value) })}
              />
              <b>%</b>
            </div>
          </div>
        </div>

        <NumberTable
          title="Коэффициент резки по толщине листа"
          columns={["Толщина до, мм", "Коэффициент"]}
          rows={s.tariffs.cutThicknessK}
          onChange={(i, _f, v) => {
            const cutThicknessK = s.tariffs.cutThicknessK.map((r, idx) =>
              idx === i ? { ...r, k: v } : r,
            );
            updTariffs({ cutThicknessK });
          }}
        />
        <NumberTable
          title="Коэффициент сварки по катету шва"
          columns={["Катет до, мм", "Коэффициент"]}
          rows={s.tariffs.weldLegK}
          onChange={(i, _f, v) => {
            const weldLegK = s.tariffs.weldLegK.map((r, idx) =>
              idx === i ? { ...r, k: v } : r,
            );
            updTariffs({ weldLegK });
          }}
        />
      </div>

      <div className="component-board">
        <span className="board-label">МАТЕРИАЛЫ</span>
        <table className="smeta-table coeff-table">
          <thead>
            <tr>
              <th>Название</th>
              <th>Плотность, кг/м³</th>
              <th>Цена, ₽/т</th>
              <th>Без цинка</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {s.materials.map((m, i) => (
              <tr key={m.id}>
                <td>
                  <input value={m.name} onChange={(e) => updMaterial(i, { name: e.target.value })} />
                </td>
                <td>
                  <input
                    type="number"
                    value={m.density}
                    onChange={(e) => updMaterial(i, { density: num(e.target.value) })}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    value={m.pricePerTon}
                    onChange={(e) => updMaterial(i, { pricePerTon: num(e.target.value) })}
                  />
                </td>
                <td>
                  <button
                    className={`checkbox ${m.noZinc ? "checked" : ""}`}
                    onClick={() => updMaterial(i, { noZinc: !m.noZinc })}
                    aria-label="Без цинкования"
                  >
                    {m.noZinc && <Icon name="check" size={13} />}
                  </button>
                </td>
                <td>
                  <button className="button ghost small" onClick={() => removeMaterial(i)}>
                    <Icon name="close" size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="button secondary small" onClick={addMaterial}>
          <Icon name="plus" size={14} /> Добавить материал
        </button>
      </div>

      <div className="component-board save-bar">
        <button className="button primary" onClick={() => save()}>
          Сохранить настройки <Icon name="check" size={16} />
        </button>
        {saved && <small className="success-text">Сохранено</small>}
        <small>Дефолтная цена металла задаётся у каждого материала в списке (₽/т, сейчас {fmt(s.materials[0]?.pricePerTon ?? 0)}).</small>
      </div>
    </section>
  );
}
