import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { addPriceTier } from "../core/calc";
import type { Material, Tariffs } from "../core/types";
import type { Settings } from "../core/store";
import { defaultTariffs } from "../core/defaults";

const num = (v: string) => (Number.isFinite(parseFloat(v.replace(",", "."))) ? parseFloat(v.replace(",", ".")) : 0);

/** Компактная таблица «порог → значение» с добавлением/удалением строк */
function TierTable({
  rows,
  firstHeader,
  secondHeader,
  firstKey,
  secondKey,
  onRowChange,
  onAdd,
  onRemove,
  step = "1",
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
          {rows.map((r, i) => {
            const isLast = i === rows.length - 1;
            const prev = i > 0 ? (rows[i - 1][firstKey] as number) : null;
            const prevFinite = prev != null && Number.isFinite(Number(prev));
            return (
              <tr key={i}>
                <td>
                  {isLast
                    ? prevFinite
                      ? `свыше ${prev} мм`
                      : "любая толщина"
                    : (
                      <input
                        type="number"
                        step={step}
                        value={r[firstKey] as number}
                        onChange={(e) => onRowChange(i, { [firstKey]: num(e.target.value) })}
                      />
                    )}
                </td>
                <td>
                  <input
                    type="number"
                    step="0.1"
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
            );
          })}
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

/** Пересказывает таблицу порогов человеческим языком: «до 2 мм — 28 ₽/м; от 2 до 6 — 35…» */
function RangeHint({
  rows,
  firstKey,
  secondKey,
  unit,
}: {
  rows: Record<string, unknown>[];
  firstKey: string;
  secondKey: string;
  unit: string;
}) {
  if (!rows.length) return null;
  const parts = rows.map((r, i) => {
    const v = r[secondKey] as number;
    const isLast = i === rows.length - 1;
    const prev = i > 0 ? (rows[i - 1][firstKey] as number) : null;
    let range: string;
    if (i === 0 && isLast) range = "любая толщина";
    else if (i === 0) range = `тоньше ${v_first(r, firstKey)} мм`;
    else if (isLast) range = `толще ${prev} мм`;
    else range = `от ${prev} до ${v_first(r, firstKey)} мм`;
    return `${range} — ${v.toLocaleString("ru-RU")} ${unit}`;
  });
  return (
    <small className="range-hint">
      Как считается: {parts.join("; ")}. Деталь берёт цену своего диапазона.
    </small>
  );
}

function v_first(r: Record<string, unknown>, key: string): unknown {
  const v = r[key];
  return v === Infinity ? "∞" : v;
}

/** Новый диапазон вставляется перед строкой «свыше» */
function insertBeforeLast<T>(rows: T[], makeMiddle: (last: T) => T): T[] {
  if (!rows.length) return rows;
  const last = rows[rows.length - 1];
  return [...rows.slice(0, -1), makeMiddle(last), last];
}

/** Удаление строки: если убрали «свыше», новый последний порог становится «свыше» */
function removeRow<T>(rows: T[], i: number, lastKey: keyof T): T[] {
  const next = rows.filter((_, idx) => idx !== i);
  if (next.length) {
    const last = next[next.length - 1];
    const v = last[lastKey] as unknown as number;
    if (!Number.isFinite(v)) next[next.length - 1] = { ...last, [lastKey]: Infinity };
  }
  return next;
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

  useEffect(() => {
    window.api.settings.get().then((loaded) => {
      loadedRef.current = loaded;
      setS(loaded);
    });
  }, []);

  // автосохранение: любое изменение применяется автоматически (пауза 600 мс после последнего)
  useEffect(() => {
    if (!s) return;
    if (s === loadedRef.current) return; // только что загрузили — не сохраняем
    const t = setTimeout(() => {
      window.api.settings.set(s).then(() => {
        loadedRef.current = s;
        setAutoSaved(true);
        setTimeout(() => setAutoSaved(false), 2000);
      });
    }, 600);
    return () => clearTimeout(t);
  }, [s]);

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
          <Group title="Лазерная резка" hint="Влияет на строку «Лазерная резка»: длина реза × цена по толщине + проколы. Строки можно добавлять и убирать — задайте любые пороги, хоть «до 0,5 мм»">
            <TierTable
              rows={s.tariffs.cutPriceTiers as unknown as Record<string, unknown>[]}
              firstHeader="Толщина до, мм"
              secondHeader="Резка, ₽/м"
              firstKey="maxMm"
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
                  cutPriceTiers: insertBeforeLast(s.tariffs.cutPriceTiers, (last) => ({
                    maxMm: 0,
                    pricePerMeter: last.pricePerMeter,
                  })),
                })
              }
              onRemove={(i) =>
                updTariffs({ cutPriceTiers: removeRow(s.tariffs.cutPriceTiers, i, "maxMm") })
              }
            />
            <NumField label="Врезка (прокол)" unit="₽/шт" value={s.tariffs.pierceEach} onChange={(v) => updTariffs({ pierceEach: v })} />
            <RangeHint rows={s.tariffs.cutPriceTiers as unknown as Record<string, unknown>[]} firstKey="maxMm" secondKey="pricePerMeter" unit="₽/м" />
            <small>Прокол — это каждый контур на детали (внешний + каждое отверстие/паз): их считаем из DXF.</small>
          </Group>

          <Group title="Гибка" hint="Влияет на строку «Гибка»: количество гибов × цена">
            <NumField label="За один гиб" unit="₽/гиб" value={s.tariffs.bendEach} onChange={(v) => updTariffs({ bendEach: v })} />
          </Group>

          <Group title="Сварка" hint="Влияет на строку «Сварка»: длина швов × цена по катету. Строки можно добавлять и убирать">
            <TierTable
              rows={s.tariffs.weldPriceTiers as unknown as Record<string, unknown>[]}
              firstHeader="Катет до, мм"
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
                  weldPriceTiers: insertBeforeLast(s.tariffs.weldPriceTiers, (last) => ({
                    legMm: 0,
                    pricePerMeter: last.pricePerMeter,
                  })),
                })
              }
              onRemove={(i) =>
                updTariffs({ weldPriceTiers: removeRow(s.tariffs.weldPriceTiers, i, "legMm") })
              }
            />
            <RangeHint rows={s.tariffs.weldPriceTiers as unknown as Record<string, unknown>[]} firstKey="legMm" secondKey="pricePerMeter" unit="₽/м" />
            <small>Катет — размер треугольника шва (К3 = 3 мм). Если на чертеже катет не указан, в расчёте берётся 4 мм.</small>
          </Group>

          <Group title="Цинкование" hint="Влияет на строку «Цинкование»: вес × цена">
            <NumField label="За тонну" unit="₽/т" value={s.tariffs.zincPerTon} onChange={(v) => updTariffs({ zincPerTon: v })} />
          </Group>

          <Group title="Итог сметы" hint="Наценка добавляется к полной сумме; отход — только при расчёте металла по весу">
            <NumField label="Наценка по умолчанию" unit="%" value={s.tariffs.markupPct} onChange={(v) => updTariffs({ markupPct: v })} />
            <NumField label="Отход металла (без раскладки)" unit="доля" value={s.tariffs.wasteRate} onChange={(v) => updTariffs({ wasteRate: v })} step="0.01" />
          </Group>

          <Group title="Раскладка на листе" hint="Зазор по толщине — подставляется на экране расчёта автоматически. Строки можно добавлять и убирать">
            <TierTable
              rows={s.tariffs.gapByThickness as unknown as Record<string, unknown>[]}
              firstHeader="Толщина до, мм"
              secondHeader="Зазор, мм"
              firstKey="maxMm"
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
                  gapByThickness: insertBeforeLast(s.tariffs.gapByThickness, (last) => ({
                    maxMm: 0,
                    gapMm: last.gapMm,
                  })),
                })
              }
              onRemove={(i) =>
                updTariffs({ gapByThickness: removeRow(s.tariffs.gapByThickness, i, "maxMm") })
              }
            />
            <RangeHint rows={s.tariffs.gapByThickness as unknown as Record<string, unknown>[]} firstKey="maxMm" secondKey="gapMm" unit="мм" />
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
          Влияет на строку «Металл»: вес × цена ₽/т по толщине. Вес считается из DXF:
          площадь × толщина × <b>плотность</b> — поэтому плотность обязательна для каждого материала.
          Отход и раскладка — выше, в «Раскладке на листе».
        </small>
        <table className="smeta-table materials-table">
          <thead>
            <tr>
              <th>Материал</th>
              <th>Толщина до, мм</th>
              <th>Цена, ₽/т</th>
              <th>Без цинка</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {s.materials.map((m, mi) => {
              const hasTiers = !!m.priceTiers?.length;
              const rows = hasTiers ? m.priceTiers! : [{ maxMm: Infinity as number, pricePerTon: m.pricePerTon }];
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
                    {ti === rows.length - 1
                      ? (ti > 0 ? `свыше ${rows[ti - 1].maxMm === Infinity ? "∞" : rows[ti - 1].maxMm} мм` : "любая толщина")
                      : hasTiers ? (
                          <input
                            type="number"
                            value={t.maxMm === Infinity ? "" : t.maxMm}
                            onChange={(e) => {
                              const next = m.priceTiers!.map((x, xi) =>
                                xi === ti ? { ...x, maxMm: num(e.target.value) } : x,
                              );
                              updMaterial(idxOf, { priceTiers: next });
                            }}
                          />
                        )
                      : "базовая"}
                  </td>
                  <td>
                    {hasTiers ? (
                      <input
                        type="number"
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
                        title="Добавить диапазон цен по толщине"
                        onClick={() =>
                          updMaterial(idxOf, {
                            priceTiers: addPriceTier(m.priceTiers, m.pricePerTon),
                          })
                        }
                      >
                        <Icon name="plus" size={14} />
                      </button>
                    )}
                    {ti === rows.length - 1 && hasTiers && m.priceTiers!.length > 1 && (
                      <button
                        className="button ghost small"
                        title="Убрать последний диапазон"
                        onClick={() => {
                          const next = m.priceTiers!.slice(0, -1);
                          next[next.length - 1] = { ...next[next.length - 1], maxMm: Infinity };
                          updMaterial(idxOf, { priceTiers: next });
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
          Как считается: для каждой детали берётся цена её диапазона толщины (см. строку «Материал» на экране расчёта).
          Кнопка «+» на строке добавляет диапазоны цен по толщине — задайте любые пороги, хоть «до 0,5 мм».
        </small>
        <small className="group-hint">Вводите пороги толщины по возрастанию (0,5 → 2 → 4 → 8 → «выше»).</small>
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
