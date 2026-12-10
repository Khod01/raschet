import { useEffect, useState } from "react";
import { Icon } from "../components/Icon";
import type { Material, Tariffs } from "../core/types";
import type { Settings } from "../core/store";
import { defaultTariffs } from "../core/defaults";

const num = (v: string) => (Number.isFinite(parseFloat(v.replace(",", "."))) ? parseFloat(v.replace(",", ".")) : 0);

/** Компактная таблица «порог → значение» */
function TierTable({
  rows,
  firstHeader,
  secondHeader,
  firstKey,
  secondKey,
  onChange,
}: {
  rows: Record<string, unknown>[];
  firstHeader: string;
  secondHeader: string;
  firstKey: string;
  secondKey: string;
  onChange: (i: number, value: number) => void;
}) {
  return (
    <table className="smeta-table coeff-table">
      <thead>
        <tr>
          <th>{firstHeader}</th>
          <th>{secondHeader}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => {
          const first = r[firstKey] as number;
          const isLast = i === rows.length - 1;
          return (
            <tr key={i}>
              <td>{isLast ? "выше" : first}</td>
              <td>
                <input
                  type="number"
                  step="0.1"
                  value={(r[secondKey] as number) ?? 0}
                  onChange={(e) => onChange(i, num(e.target.value))}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function Group({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <div className="tariff-group">
      <h4>{title}</h4>
      <small className="group-hint">{hint}</small>
      {children}
    </div>
  );
}

function NumField({
  label,
  unit,
  value,
  onChange,
  step = "1",
}: {
  label: string;
  unit: string;
  value: number;
  onChange: (v: number) => void;
  step?: string;
}) {
  return (
    <div className="field-demo">
      <label>{label}</label>
      <div className="text-field">
        <input type="number" step={step} value={value} onChange={(e) => onChange(num(e.target.value))} />
        <b>{unit}</b>
      </div>
    </div>
  );
}

export default function Settings() {
  const [s, setS] = useState<Settings | null>(null);
  const [saved, setSaved] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);
  const [tierMatId, setTierMatId] = useState("");

  useEffect(() => {
    window.api.settings.get().then((loaded) => {
      if (!loaded.tariffs.gapByThickness?.length) {
        const merged = {
          ...loaded,
          tariffs: { ...defaultTariffs(), ...loaded.tariffs, gapByThickness: defaultTariffs().gapByThickness },
        };
        setS(merged);
        window.api.settings.set(merged);
      } else {
        setS(loaded);
      }
    });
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
    setTesting(true);
    try {
      const r = await window.api.ai.models();
      setTestResult(r.error ? `Ошибка: ${r.error}` : "API работает, ключ принят");
    } finally {
      setTesting(false);
    }
  };

  // === материалы ===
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

  // === цена металла по толщине ===
  const tierMaterial = s?.materials.find((m) => m.id === (tierMatId || s?.materials[0]?.id)) ?? null;
  const tiers = tierMaterial?.priceTiers ?? [];

  const setTiers = (next: { maxMm: number; pricePerTon: number }[]) => {
    if (!s || !tierMaterial) return;
    const materials = s.materials.map((m) =>
      m.id === tierMaterial.id ? { ...m, priceTiers: next } : m,
    );
    setS({ ...s, materials });
  };

  const updTier = (i: number, patch: Partial<{ maxMm: number; pricePerTon: number }>) => {
    const next = tiers.map((t, idx) =>
      idx === i ? { ...t, ...patch, maxMm: idx === tiers.length - 1 ? Infinity : patch.maxMm ?? t.maxMm } : t,
    );
    setTiers(next);
  };

  const addTier = () => {
    if (!s || !tierMaterial) return;
    const price = tiers[tiers.length - 1]?.pricePerTon ?? tierMaterial.pricePerTon;
    const middle = tiers.length ? tiers.slice(0, -1) : [];
    setTiers([...middle, { maxMm: 0, pricePerTon: price }, { maxMm: Infinity, pricePerTon: price }]);
  };

  const removeTier = (i: number) => {
    if (tiers.length <= 1) return;
    const next = tiers.filter((_, idx) => idx !== i);
    if (next.length && next[next.length - 1].maxMm !== Infinity) {
      next[next.length - 1] = { ...next[next.length - 1], maxMm: Infinity };
    }
    setTiers(next);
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
        <p>Каждый блок подписан строкой сметы, на которую он влияет. Изменения применяются к новым расчётам.</p>
      </div>

      <div className="component-board">
        <span className="board-label">ИИ (OPENCODE ZEN)</span>
        <div className="form-board params-grid">
          <div className="field-demo wide">
            <label>API-ключ</label>
            <div className="text-field">
              <input
                type="password"
                placeholder="oc_sk_…"
                value={s.apiKey}
                onChange={(e) => upd({ apiKey: e.target.value.trim() })}
                autoComplete="off"
              />
            </div>
            <small>
              Ключ хранится зашифрованным и не отображается. Поле с маской = ключ уже сохранён;
              вставьте новый ключ только при замене. Пробелы обрезаются.
            </small>
          </div>
          <div className="field-demo wide">
            <label>Модель</label>
            <div className="text-field"><input value="gpt-6-luna" disabled /></div>
            <small>Модель фиксируется разработчиком — выбрана лучшая по чтению чертежей и цене.</small>
          </div>
        </div>
        <div className="smeta-actions">
          <button className="button secondary small" disabled={testing} onClick={loadModels}>
            <Icon name="check" size={14} /> Проверить API
          </button>
          {testResult && <small>{testResult}</small>}
        </div>
      </div>

      <div className="component-board">
        <span className="board-label">ТАРИФЫ ПРОИЗВОДСТВА</span>
        <div className="settings-groups">
          <Group title="Лазерная резка" hint="Влияет на строку «Лазерная резка»: длина реза × цена по толщине + проколы">
            <TierTable
              rows={s.tariffs.cutPriceTiers as unknown as Record<string, unknown>[]}
              firstHeader="Толщина до, мм"
              secondHeader="Резка, ₽/м"
              firstKey="maxMm"
              secondKey="pricePerMeter"
              onChange={(i, v) =>
                updTariffs({
                  cutPriceTiers: s.tariffs.cutPriceTiers.map((r, idx) =>
                    idx === i ? { ...r, pricePerMeter: v } : r,
                  ),
                })
              }
            />
            <NumField label="Врезка (прокол)" unit="₽/шт" value={s.tariffs.pierceEach} onChange={(v) => updTariffs({ pierceEach: v })} />
          </Group>

          <Group title="Гибка" hint="Влияет на строку «Гибка»: количество гибов × цена">
            <NumField label="За один гиб" unit="₽/гиб" value={s.tariffs.bendEach} onChange={(v) => updTariffs({ bendEach: v })} />
          </Group>

          <Group title="Сварка" hint="Влияет на строку «Сварка»: длина швов × цена по катету">
            <TierTable
              rows={s.tariffs.weldPriceTiers as unknown as Record<string, unknown>[]}
              firstHeader="Катет до, мм"
              secondHeader="Сварка, ₽/м"
              firstKey="legMm"
              secondKey="pricePerMeter"
              onChange={(i, v) =>
                updTariffs({
                  weldPriceTiers: s.tariffs.weldPriceTiers.map((r, idx) =>
                    idx === i ? { ...r, pricePerMeter: v } : r,
                  ),
                })
              }
            />
          </Group>

          <Group title="Цинкование" hint="Влияет на строку «Цинкование»: вес × цена">
            <NumField label="За тонну" unit="₽/т" value={s.tariffs.zincPerTon} onChange={(v) => updTariffs({ zincPerTon: v })} />
          </Group>

          <Group title="Итог сметы" hint="Наценка добавляется к полной сумме; отход — только при расчёте металла по весу">
            <NumField label="Наценка по умолчанию" unit="%" value={s.tariffs.markupPct} onChange={(v) => updTariffs({ markupPct: v })} />
            <NumField label="Отход металла (без раскладки)" unit="доля" value={s.tariffs.wasteRate} onChange={(v) => updTariffs({ wasteRate: v })} step="0.01" />
          </Group>

          <Group title="Раскладка на листе" hint="Зазор по толщине — подставляется на экране расчёта автоматически">
            <TierTable
              rows={s.tariffs.gapByThickness as unknown as Record<string, unknown>[]}
              firstHeader="Толщина до, мм"
              secondHeader="Зазор, мм"
              firstKey="maxMm"
              secondKey="gapMm"
              onChange={(i, v) =>
                updTariffs({
                  gapByThickness: s.tariffs.gapByThickness.map((r, idx) =>
                    idx === i ? { ...r, gapMm: v } : r,
                  ),
                })
              }
            />
            <div className="params-grid">
              <NumField label="Лист по умолчанию — ширина" unit="мм" value={s.sheet.w} onChange={(v) => upd({ sheet: { ...s.sheet, w: v } })} />
              <NumField label="Лист по умолчанию — высота" unit="мм" value={s.sheet.h} onChange={(v) => upd({ sheet: { ...s.sheet, h: v } })} />
            </div>
          </Group>
        </div>
      </div>

      <div className="component-board">
        <span className="board-label">МАТЕРИАЛЫ И ЦЕНА МЕТАЛЛА</span>
        <small className="group-hint">
          Влияет на строку «Металл»: вес × цена за тонну по толщине. Отход и раскладка — выше, в «Раскладке на листе».
        </small>
        <table className="smeta-table coeff-table">
          <thead>
            <tr>
              <th>Название</th>
              <th>Плотность, кг/м³</th>
              <th>Базовая цена, ₽/т</th>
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

        <div className="field-demo">
          <label>Цена металла по толщине — материал</label>
          <div className="select-field">
            <select value={tierMatId || s.materials[0]?.id || ""} onChange={(e) => setTierMatId(e.target.value)}>
              {s.materials.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
            <Icon name="chevron" size={16} />
          </div>
        </div>
        {tierMaterial && (
          <>
            <TierTable
              rows={tiers as unknown as Record<string, unknown>[]}
              firstHeader="Толщина до, мм"
              secondHeader="Металл, ₽/т"
              firstKey="maxMm"
              secondKey="pricePerTon"
              onChange={(i, v) => updTier(i, { pricePerTon: v })}
            />
            <div className="smeta-actions">
              <button className="button secondary small" onClick={addTier}>
                <Icon name="plus" size={14} /> Добавить диапазон
              </button>
              {tiers.length > 1 && (
                <button className="button ghost small" onClick={() => removeTier(tiers.length - 2)}>
                  Убрать последний диапазон
                </button>
              )}
            </div>
            <small>
              Если таблица пуста — используется базовая цена материала. Последняя строка всегда «выше».
              Базовая цена материала: {fmt(tierMaterial.pricePerTon)} ₽/т.
            </small>
          </>
        )}
      </div>

      <div className="component-board save-bar">
        <button className="button primary" onClick={() => save()}>
          Сохранить настройки <Icon name="check" size={16} />
        </button>
        {saved && <small className="success-text">Сохранено</small>}
      </div>
    </section>
  );
}
