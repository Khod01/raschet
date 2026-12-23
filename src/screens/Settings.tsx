import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { addPriceTier, addTierRow, removeTierRow, STD_LEGS, STD_THICKNESSES } from "../core/calc";
import type { Material, Tariffs } from "../core/types";
import { DEFAULT_MODEL } from "../core/defaults";
import type { Settings } from "../core/store";

const num = (v: string) => (Number.isFinite(parseFloat(v.replace(",", "."))) ? parseFloat(v.replace(",", ".")) : 0);

/** Компактная таблица «толщина/катет → значение»: конкретные значения, без диапазонов «до/свыше» */
function TierTable({
  rows,
  firstHeader,
  secondHeader,
  firstKey,
  secondKey,
  onRowChange,
  onAdd,
  onRemove,
  step = "0.5",
}: {
  rows: Record<string, unknown>[];
  firstHeader: string;
  secondHeader: string;
  firstKey: string;
  secondKey: string;
  onRowChange: (i: number, patch: Record<string, number>) => void;
  onAdd?: () => void;
  onRemove?: (i: number) => void;
  step?: string;
}) {
  return (
    <>
      <table className="smeta-table coeff-table">
        <thead>
          <tr>
            <th>{firstHeader}</th>
            <th>{secondHeader}</th>
            {(onAdd || onRemove) && <th></th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>
                <input
                  type="number"
                  step={step}
                  className={!(Number(r[firstKey]) > 0) ? "invalid" : ""}
                  title={!(Number(r[firstKey]) > 0) ? "Должно быть больше 0 — иначе строка не сохранится" : undefined}
                  value={r[firstKey] as number}
                  onChange={(e) => onRowChange(i, { [firstKey]: num(e.target.value) })}
                />
              </td>
              <td>
                <input
                  type="number"
                  step="0.1"
                  className={Number(r[secondKey]) < 0 ? "invalid" : ""}
                  title={Number(r[secondKey]) < 0 ? "Значение не может быть отрицательным" : undefined}
                  value={(r[secondKey] as number) ?? 0}
                  onChange={(e) => onRowChange(i, { [secondKey]: num(e.target.value) })}
                />
              </td>
              {(onAdd || onRemove) && (
                <td className="mat-actions">
                  {onRemove && (
                    <button
                      className="button ghost small"
                      disabled={rows.length <= 1}
                      title="Убрать строку"
                      onClick={() => onRemove(i)}
                    >
                      −
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {onAdd && (
        <button className="button secondary small" onClick={onAdd}>
          <Icon name="plus" size={14} /> Добавить строку
        </button>
      )}
    </>
  );
}

/** Поясняет, как берётся цена из таблицы конкретных значений */
function LookupHint({ subject }: { subject: string }) {
  return (
    <small className="range-hint">
      Как считается: цена берётся по {subject} детали из таблицы. Если такого значения в таблице нет —
      по ближайшему (при равенстве — большему). Толщина и катет должны быть больше 0, цены — не
      отрицательными, иначе строка не сохранится.
    </small>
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
  const [autoSaved, setAutoSaved] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);
  const loadedRef = useRef<Settings | null>(null);
  const latestRef = useRef<Settings | null>(null);
  const dirtyRef = useRef(false);

  useEffect(() => {
    window.api.settings.get().then((loaded) => {
      loadedRef.current = loaded;
      latestRef.current = loaded;
      setS(loaded);
    });
  }, []);

  // автосохранение: любое изменение применяется автоматически (пауза 600 мс после последнего)
  useEffect(() => {
    if (!s) return;
    latestRef.current = s;
    if (s === loadedRef.current) return; // только что загрузили — не сохраняем
    dirtyRef.current = true;
    const t = setTimeout(() => {
      dirtyRef.current = false;
      window.api.settings.set(s).then(() => {
        loadedRef.current = s;
        setAutoSaved(true);
        setTimeout(() => setAutoSaved(false), 2000);
      });
    }, 600);
    return () => clearTimeout(t);
  }, [s]);

  // при уходе с экрана не теряем несохранённые изменения (дебаунс ещё не сработал)
  useEffect(() => {
    return () => {
      if (dirtyRef.current && latestRef.current) {
        dirtyRef.current = false;
        window.api.settings.set(latestRef.current);
      }
    };
  }, []);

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
            <div className="text-field"><input value={DEFAULT_MODEL} disabled /></div>
            <small>Модель фиксируется разработчиком — GPT-6 Luna: быстро и точно читает чертежи.</small>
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
          <Group title="Лазерная резка" hint="Влияет на строку «Лазерная резка»: длина реза × цена для толщины детали + проколы. Цены задаются для конкретных толщин, строки можно добавлять и убирать">
            <TierTable
              rows={s.tariffs.cutPriceTiers as unknown as Record<string, unknown>[]}
              firstHeader="Толщина, мм"
              secondHeader="Резка, ₽/м"
              firstKey="thicknessMm"
              secondKey="pricePerMeter"
              onRowChange={(i, patch) =>
                updTariffs({
                  cutPriceTiers: s.tariffs.cutPriceTiers.map((r, idx) =>
                    idx === i ? { ...r, ...patch } : r,
                  ),
                })
              }
              onAdd={() =>
                updTariffs({
                  cutPriceTiers: addTierRow(s.tariffs.cutPriceTiers, "thicknessMm", STD_THICKNESSES),
                })
              }
              onRemove={(i) =>
                updTariffs({ cutPriceTiers: removeTierRow(s.tariffs.cutPriceTiers, i) })
              }
            />
            <NumField label="Врезка (прокол)" unit="₽/шт" value={s.tariffs.pierceEach} onChange={(v) => updTariffs({ pierceEach: v })} />
            <LookupHint subject="толщине листа" />
            <small>Прокол — это каждый контур на детали (внешний + каждое отверстие/паз): их считаем из DXF.</small>
          </Group>

          <Group title="Гибка" hint="Влияет на строку «Гибка»: количество гибов × цена для толщины детали. Чем толще металл — тем выше цена гиба">
            <TierTable
              rows={s.tariffs.bendPriceTiers as unknown as Record<string, unknown>[]}
              firstHeader="Толщина, мм"
              secondHeader="Гибка, ₽/гиб"
              firstKey="thicknessMm"
              secondKey="priceEach"
              onRowChange={(i, patch) =>
                updTariffs({
                  bendPriceTiers: s.tariffs.bendPriceTiers.map((r, idx) =>
                    idx === i ? { ...r, ...patch } : r,
                  ),
                })
              }
              onAdd={() =>
                updTariffs({
                  bendPriceTiers: addTierRow(s.tariffs.bendPriceTiers, "thicknessMm", STD_THICKNESSES),
                })
              }
              onRemove={(i) =>
                updTariffs({ bendPriceTiers: removeTierRow(s.tariffs.bendPriceTiers, i) })
              }
            />
            <LookupHint subject="толщине листа" />
          </Group>

          <Group title="Сварка" hint="Влияет на строку «Сварка»: длина швов × цена для катета шва. Цены задаются для конкретных катетов">
            <TierTable
              rows={s.tariffs.weldPriceTiers as unknown as Record<string, unknown>[]}
              firstHeader="Катет, мм"
              secondHeader="Сварка, ₽/м"
              firstKey="legMm"
              secondKey="pricePerMeter"
              onRowChange={(i, patch) =>
                updTariffs({
                  weldPriceTiers: s.tariffs.weldPriceTiers.map((r, idx) =>
                    idx === i ? { ...r, ...patch } : r,
                  ),
                })
              }
              onAdd={() =>
                updTariffs({
                  weldPriceTiers: addTierRow(s.tariffs.weldPriceTiers, "legMm", STD_LEGS),
                })
              }
              onRemove={(i) =>
                updTariffs({ weldPriceTiers: removeTierRow(s.tariffs.weldPriceTiers, i) })
              }
            />
            <LookupHint subject="катету шва" />
            <small>Катет — размер треугольника шва (К3 = 3 мм). Если на чертеже катет не указан, в расчёте берётся 4 мм.</small>
          </Group>

          <Group title="Цинкование" hint="Влияет на строку «Цинкование»: вес × цена">
            <NumField label="За тонну" unit="₽/т" value={s.tariffs.zincPerTon} onChange={(v) => updTariffs({ zincPerTon: v })} />
          </Group>

          <Group title="Итог сметы" hint="Наценка добавляется к полной сумме; отход — только при расчёте металла по весу">
            <NumField label="Наценка по умолчанию" unit="%" value={s.tariffs.markupPct} onChange={(v) => updTariffs({ markupPct: v })} />
            <NumField label="Отход металла (без раскладки)" unit="доля" value={s.tariffs.wasteRate} onChange={(v) => updTariffs({ wasteRate: v })} step="0.01" />
          </Group>

          <Group title="Раскладка на листе" hint="Зазор по толщине — подставляется на экране расчёта автоматически. Цены задаются для конкретных толщин, строки можно добавлять и убирать">
            <TierTable
              rows={s.tariffs.gapByThickness as unknown as Record<string, unknown>[]}
              firstHeader="Толщина, мм"
              secondHeader="Зазор, мм"
              firstKey="thicknessMm"
              secondKey="gapMm"
              onRowChange={(i, patch) =>
                updTariffs({
                  gapByThickness: s.tariffs.gapByThickness.map((r, idx) =>
                    idx === i ? { ...r, ...patch } : r,
                  ),
                })
              }
              onAdd={() =>
                updTariffs({
                  gapByThickness: addTierRow(s.tariffs.gapByThickness, "thicknessMm", STD_THICKNESSES),
                })
              }
              onRemove={(i) =>
                updTariffs({ gapByThickness: removeTierRow(s.tariffs.gapByThickness, i) })
              }
            />
            <LookupHint subject="толщине листа" />
            <small>Зазор — расстояние между соседними деталями и от края листа при раскладке (лазер не режет «в прилипку»).</small>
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
          Влияет на строку «Металл»: вес × цена ₽/т для толщины детали. Вес считается из DXF:
          площадь × толщина × <b>плотность</b> — поэтому плотность обязательна для каждого материала.
          Отход и раскладка — выше, в «Раскладке на листе».
        </small>
        <table className="smeta-table materials-table">
          <thead>
            <tr>
              <th>Материал</th>
              <th>Толщина, мм</th>
              <th>Цена, ₽/т</th>
              <th>Без цинка</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {s.materials.map((m) => {
              const hasTiers = !!m.priceTiers?.length;
              const rows = hasTiers ? m.priceTiers! : [{ thicknessMm: 0, pricePerTon: m.pricePerTon }];
              const idxOf = s.materials.indexOf(m);
              return rows.map((t, ti) => (
                <tr key={m.id + "-" + ti}>
                  {ti === 0 && (
                    <td rowSpan={rows.length} className="mat-cell">
                      <input
                        value={m.name}
                        onChange={(e) => updMaterial(idxOf, { name: e.target.value })}
                      />
                      <div className="density-field">
                        <small>Плотность, кг/м³</small>
                        <input
                          type="number"
                          value={m.density}
                          onChange={(e) => updMaterial(idxOf, { density: num(e.target.value) })}
                        />
                      </div>
                    </td>
                  )}
                  <td>
                    {hasTiers ? (
                      <input
                        type="number"
                        step="0.5"
                        className={!(t.thicknessMm > 0) ? "invalid" : ""}
                        title={!(t.thicknessMm > 0) ? "Должно быть больше 0 — иначе строка не сохранится" : undefined}
                        value={t.thicknessMm}
                        onChange={(e) => {
                          const next = m.priceTiers!.map((x, xi) =>
                            xi === ti ? { ...x, thicknessMm: num(e.target.value) } : x,
                          );
                          updMaterial(idxOf, { priceTiers: next });
                        }}
                      />
                    ) : (
                      <span className="mat-any">любая толщина</span>
                    )}
                  </td>
                  <td>
                    {hasTiers ? (
                      <input
                        type="number"
                        className={t.pricePerTon < 0 ? "invalid" : ""}
                        value={t.pricePerTon}
                        onChange={(e) => {
                          const next = m.priceTiers!.map((x, xi) =>
                            xi === ti ? { ...x, pricePerTon: num(e.target.value) } : x,
                          );
                          updMaterial(idxOf, { priceTiers: next });
                        }}
                      />
                    ) : (
                      <input
                        type="number"
                        className={m.pricePerTon < 0 ? "invalid" : ""}
                        value={m.pricePerTon}
                        onChange={(e) => updMaterial(idxOf, { pricePerTon: num(e.target.value) })}
                      />
                    )}
                  </td>
                  {ti === 0 && (
                    <td rowSpan={rows.length}>
                      <button
                        className={`checkbox ${m.noZinc ? "checked" : ""}`}
                        onClick={() => updMaterial(idxOf, { noZinc: !m.noZinc })}
                        aria-label="Без цинкования"
                      >
                        {m.noZinc && <Icon name="check" size={13} />}
                      </button>
                    </td>
                  )}
                  <td className="mat-actions">
                    {ti === rows.length - 1 && (
                      <button
                        className="button ghost small"
                        title="Добавить цену по толщине"
                        onClick={() =>
                          updMaterial(idxOf, {
                            priceTiers: addPriceTier(m.priceTiers, m.pricePerTon),
                          })
                        }
                      >
                        <Icon name="plus" size={14} />
                      </button>
                    )}
                    {hasTiers && (
                      <button
                        className="button ghost small"
                        title="Убрать эту толщину"
                        onClick={() => {
                          const next = m.priceTiers!.filter((_, xi) => xi !== ti);
                          updMaterial(idxOf, { priceTiers: next.length ? next : undefined });
                        }}
                      >
                        −
                      </button>
                    )}
                    {ti === 0 && (
                      <button className="button ghost small" onClick={() => removeMaterial(idxOf)}>
                        <Icon name="close" size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              ));
            })}
          </tbody>
        </table>
        <button className="button secondary small" onClick={addMaterial}>
          <Icon name="plus" size={14} /> Добавить материал
        </button>
        <small className="range-hint">
          Как считается: для каждой детали берётся цена для её толщины из таблицы материала (см. строку «Материал» на экране расчёта).
          Если толщины в таблице нет — по ближайшей (при равенстве — более толстой). Кнопка «+» добавляет цену для следующей толщины.
          Толщина должна быть больше 0, цена — не отрицательной, иначе строка не сохранится.
        </small>
        <small className="group-hint">Цены задаются для конкретных толщин; строки можно добавлять и убирать.</small>
      </div>

      <div className="component-board save-bar">
        <small className="success-text">
          <Icon name="check" size={14} /> Настройки применяются автоматически сразу после изменения
          {autoSaved && " — сохранено"}
        </small>
      </div>
    </section>
  );
}
