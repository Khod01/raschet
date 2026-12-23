import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { addPriceTier, addTierRow, removeTierRow, STD_LEGS, STD_THICKNESSES } from "../core/calc";
import type { Material, Tariffs } from "../core/types";
import { pageBounds, plural } from "../core/paging";
import { DEFAULT_MODEL } from "../core/defaults";
import type { Settings } from "../core/store";

const num = (v: string) => (Number.isFinite(parseFloat(v.replace(",", "."))) ? parseFloat(v.replace(",", ".")) : 0);

/** Сколько строк таблицы и сколько материалов показывать на одной странице */
const TIER_PAGE = 6;
const MATERIAL_PAGE = 4;

function Pager({
  page,
  pageCount,
  from,
  to,
  total,
  unit,
  onChange,
}: {
  page: number;
  pageCount: number;
  from: number;
  to: number;
  total: number;
  unit?: string;
  onChange: (p: number) => void;
}) {
  if (pageCount <= 1) return null;
  return (
    <div className="pager">
      <button
        type="button"
        className="pager-btn"
        disabled={page <= 0}
        onClick={() => onChange(page - 1)}
        aria-label="Предыдущая страница"
        title="Предыдущая страница"
      >
        <span className="pager-prev">
          <Icon name="chevron" size={15} />
        </span>
      </button>
      <span>
        {unit ? `${unit} ` : ""}
        {from}–{to} из {total}
      </span>
      <button
        type="button"
        className="pager-btn"
        disabled={page >= pageCount - 1}
        onClick={() => onChange(page + 1)}
        aria-label="Следующая страница"
        title="Следующая страница"
      >
        <Icon name="chevron" size={15} />
      </button>
    </div>
  );
}

/** Компактная таблица «толщина/катет → значение»: конкретные значения, без диапазонов «до/свыше», с постраничным выводом */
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
  pageSize = TIER_PAGE,
  addLabel = "Добавить строку",
  removeLabel = "Удалить строку",
  minRows = 1,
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
  pageSize?: number;
  addLabel?: string;
  removeLabel?: string;
  minRows?: number;
}) {
  const [page, setPage] = useState(0);
  const prevLen = useRef(rows.length);
  const { pageCount, page: safePage, start, end } = pageBounds(rows.length, page, pageSize);
  const visible = rows.slice(start, end);

  // новая строка добавляется в конец — сразу показываем страницу с ней
  useEffect(() => {
    if (rows.length > prevLen.current) {
      setPage(Math.max(0, Math.ceil(rows.length / pageSize) - 1));
    }
    prevLen.current = rows.length;
  }, [rows.length, pageSize]);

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
          {visible.map((r, vi) => {
            const i = start + vi;
            return (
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
                        type="button"
                        className="button ghost small row-remove"
                        disabled={rows.length <= minRows}
                        title={removeLabel}
                        aria-label={removeLabel}
                        onClick={() => onRemove(i)}
                      >
                        <Icon name="close" size={14} />
                      </button>
                    )}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="tier-footer">
        {onAdd ? (
          <button type="button" className="button secondary small" onClick={onAdd}>
            <Icon name="plus" size={14} /> {addLabel}
          </button>
        ) : (
          <span />
        )}
        <Pager
          page={safePage}
          pageCount={pageCount}
          from={rows.length ? start + 1 : 0}
          to={end}
          total={rows.length}
          unit="Строки"
          onChange={setPage}
        />
      </div>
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

/** Сворачиваемый раздел внутри блока настроек */
function Collapsible({
  title,
  summary,
  open,
  onToggle,
  children,
}: {
  title: string;
  summary: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className={`collapsible ${open ? "open" : ""}`}>
      <button type="button" className="collapsible-head" onClick={onToggle} aria-expanded={open} title={summary}>
        <span className="collapsible-chevron">
          <Icon name="chevron" size={16} />
        </span>
        <b className="collapsible-title">{title}</b>
        <span className="collapsible-summary">{summary}</span>
      </button>
      {open && <div className="collapsible-body">{children}</div>}
    </div>
  );
}

function Group({
  title,
  hint,
  summary,
  open,
  onToggle,
  children,
}: {
  title: string;
  hint: string;
  summary: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <Collapsible title={title} summary={summary} open={open} onToggle={onToggle}>
      <small className="group-hint">{hint}</small>
      {children}
    </Collapsible>
  );
}

/** Крупный сворачиваемый блок настроек */
function SettingsBlock({
  overline,
  title,
  summary,
  open,
  onToggle,
  children,
}: {
  overline: string;
  title: string;
  summary: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className={`component-board settings-block ${open ? "open" : ""}`}>
      <button type="button" className="settings-block-head" onClick={onToggle} aria-expanded={open}>
        <span className="settings-block-chevron">
          <Icon name="chevron" size={18} />
        </span>
        <span className="settings-block-titles">
          <span className="board-label">{overline}</span>
          <b>{title}</b>
        </span>
        <span className="settings-block-summary">{summary}</span>
      </button>
      {open && <div className="settings-block-body">{children}</div>}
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
  const [loadFailed, setLoadFailed] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);
  const [openBlocks, setOpenBlocks] = useState<Record<string, boolean>>({});
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [openTiers, setOpenTiers] = useState<Record<string, boolean>>({});
  const [matPage, setMatPage] = useState(0);
  const loadedRef = useRef<Settings | null>(null);
  const latestRef = useRef<Settings | null>(null);
  const dirtyRef = useRef(false);

  useEffect(() => {
    setLoadFailed(false);
    window.api.settings
      .get()
      .then((loaded) => {
        loadedRef.current = loaded;
        latestRef.current = loaded;
        setS(loaded);
      })
      .catch(() => setLoadFailed(true));
  }, [reloadKey]);

  // автосохранение: любое изменение применяется автоматически (пауза 600 мс после последнего)
  useEffect(() => {
    if (!s) return;
    latestRef.current = s;
    if (s === loadedRef.current) return; // только что загрузили — не сохраняем
    dirtyRef.current = true;
    const t = setTimeout(() => {
      dirtyRef.current = false;
      window.api.settings
        .set(s)
        .then(() => {
          loadedRef.current = s;
          setSaveFailed(false);
          setAutoSaved(true);
          setTimeout(() => setAutoSaved(false), 2000);
        })
        .catch(() => {
          // несохранённые изменения остаются «грязными» — уход с экрана попробует записать их ещё раз
          dirtyRef.current = true;
          setSaveFailed(true);
          setAutoSaved(false);
        });
    }, 600);
    return () => clearTimeout(t);
  }, [s]);

  // при уходе с экрана не теряем несохранённые изменения (дебаунс ещё не сработал)
  useEffect(() => {
    return () => {
      if (dirtyRef.current && latestRef.current) {
        dirtyRef.current = false;
        window.api.settings.set(latestRef.current).catch(() => {});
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

  const toggleBlock = (k: string) => setOpenBlocks((o) => ({ ...o, [k]: !o[k] }));
  const toggleGroup = (k: string) => setOpenGroups((o) => ({ ...o, [k]: !o[k] }));
  const toggleTiers = (id: string) => setOpenTiers((o) => ({ ...o, [id]: !o[id] }));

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
    const nextLen = s.materials.length + 1;
    setS({
      ...s,
      materials: [
        ...s.materials,
        { id: `m${Date.now().toString(36)}`, name: "Новый материал", density: 7850, pricePerTon: 75000, noZinc: false },
      ],
    });
    // новый материал добавляется в конец — переходим на последнюю страницу
    setMatPage(Math.max(0, Math.ceil(nextLen / MATERIAL_PAGE) - 1));
  };

  const removeMaterial = (i: number) => {
    if (!s) return;
    setS({ ...s, materials: s.materials.filter((_, idx) => idx !== i) });
  };

  const fmt = (x: number) => x.toLocaleString("ru-RU");

  if (!s) {
    return (
      <section className="kit-section">
        {loadFailed ? (
          <div className="component-board">
            <small className="error-text">
              Не удалось загрузить настройки.{" "}
              <button type="button" className="button secondary small" onClick={() => setReloadKey((k) => k + 1)}>
                Повторить
              </button>
            </small>
          </div>
        ) : (
          <p>Загрузка…</p>
        )}
      </section>
    );
  }

  const tiersWord = (n: number) => `${n} ${plural(n, "толщина", "толщины", "толщин")}`;
  const matBounds = pageBounds(s.materials.length, matPage, MATERIAL_PAGE);
  const matPageCount = matBounds.pageCount;
  const safeMatPage = matBounds.page;
  const matStart = matBounds.start;
  const visibleMaterials = s.materials.slice(matBounds.start, matBounds.end);

  return (
    <section className="kit-section">
      <div className="section-heading">
        <div>
          <span>КОНФИГУРАЦИЯ</span>
          <h2>Настройки</h2>
        </div>
        <p>
          Разделы сворачиваются — нажмите на заголовок, чтобы раскрыть. Изменения применяются к новым
          расчётам и сохраняются автоматически.
        </p>
      </div>

      <SettingsBlock
        overline="ИИ (OPENCODE ZEN)"
        title="Подключение и модель"
        summary={`${s.apiKey ? "ключ сохранён" : "ключ не задан"} · модель ${DEFAULT_MODEL}`}
        open={!!openBlocks.ai}
        onToggle={() => toggleBlock("ai")}
      >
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
          <button type="button" className="button secondary small" disabled={testing} onClick={loadModels}>
            <Icon name="check" size={14} /> Проверить API
          </button>
          {testResult && <small>{testResult}</small>}
        </div>
      </SettingsBlock>

      <SettingsBlock
        overline="ТАРИФЫ ПРОИЗВОДСТВА"
        title="Цены операций и раскладки"
        summary="6 разделов · резка, гибка, сварка, цинкование, итог, раскладка"
        open={!!openBlocks.tariffs}
        onToggle={() => toggleBlock("tariffs")}
      >
        <div className="settings-groups">
          <Group
            title="Лазерная резка"
            hint="Влияет на строку «Лазерная резка»: длина реза × цена для толщины детали + проколы. Цены задаются для конкретных толщин, строки можно добавлять и убирать"
            summary={`${tiersWord(s.tariffs.cutPriceTiers.length)} · врезка ${fmt(s.tariffs.pierceEach)} ₽/шт`}
            open={!!openGroups.cut}
            onToggle={() => toggleGroup("cut")}
          >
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

          <Group
            title="Гибка"
            hint="Влияет на строку «Гибка»: количество гибов × цена для толщины детали. Чем толще металл — тем выше цена гиба"
            summary={tiersWord(s.tariffs.bendPriceTiers.length)}
            open={!!openGroups.bend}
            onToggle={() => toggleGroup("bend")}
          >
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

          <Group
            title="Сварка"
            hint="Влияет на строку «Сварка»: длина швов × цена для катета шва. Цены задаются для конкретных катетов"
            summary={`${s.tariffs.weldPriceTiers.length} ${plural(s.tariffs.weldPriceTiers.length, "катет", "катета", "катетов")}`}
            open={!!openGroups.weld}
            onToggle={() => toggleGroup("weld")}
          >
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

          <Group
            title="Цинкование"
            hint="Влияет на строку «Цинкование»: вес × цена"
            summary={`${fmt(s.tariffs.zincPerTon)} ₽/т`}
            open={!!openGroups.zinc}
            onToggle={() => toggleGroup("zinc")}
          >
            <NumField label="За тонну" unit="₽/т" value={s.tariffs.zincPerTon} onChange={(v) => updTariffs({ zincPerTon: v })} />
          </Group>

          <Group
            title="Итог сметы"
            hint="Наценка добавляется к полной сумме; отход — только при расчёте металла по весу"
            summary={`наценка ${fmt(s.tariffs.markupPct)}% · отход ${fmt(s.tariffs.wasteRate)}`}
            open={!!openGroups.total}
            onToggle={() => toggleGroup("total")}
          >
            <NumField label="Наценка по умолчанию" unit="%" value={s.tariffs.markupPct} onChange={(v) => updTariffs({ markupPct: v })} />
            <NumField label="Отход металла (без раскладки)" unit="доля" value={s.tariffs.wasteRate} onChange={(v) => updTariffs({ wasteRate: v })} step="0.01" />
          </Group>

          <Group
            title="Раскладка на листе"
            hint="Зазор по толщине — подставляется на экране расчёта автоматически. Цены задаются для конкретных толщин, строки можно добавлять и убирать"
            summary={`${tiersWord(s.tariffs.gapByThickness.length)} · лист ${fmt(s.sheet.w)}×${fmt(s.sheet.h)} мм`}
            open={!!openGroups.nest}
            onToggle={() => toggleGroup("nest")}
          >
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
      </SettingsBlock>

      <SettingsBlock
        overline="МАТЕРИАЛЫ И ЦЕНА МЕТАЛЛА"
        title="Материалы и цены по толщинам"
        summary={`${s.materials.length} ${plural(s.materials.length, "материал", "материала", "материалов")} · цены по толщинам`}
        open={!!openBlocks.materials}
        onToggle={() => toggleBlock("materials")}
      >
        <small className="group-hint">
          Влияет на строку «Металл»: вес × цена ₽/т для толщины детали. Вес считается из DXF:
          площадь × толщина × <b>плотность</b> — поэтому плотность обязательна для каждого материала.
          Отход и раскладка — в разделе «Тарифы производства».
        </small>

        {visibleMaterials.length === 0 && (
          <div className="materials-empty">Материалов пока нет — нажмите «Добавить материал».</div>
        )}

        {visibleMaterials.map((m, vi) => {
          const idxOf = matStart + vi;
          const hasTiers = !!m.priceTiers?.length;
          const tiers = hasTiers ? m.priceTiers! : [];
          const prices = tiers.map((t) => t.pricePerTon);
          const min = prices.length ? Math.min(...prices) : m.pricePerTon;
          const max = prices.length ? Math.max(...prices) : m.pricePerTon;
          const isOpen = !!openTiers[m.id];
          return (
            <div className="material-card" key={m.id}>
              <div className="material-head">
                <div className="field-demo material-name">
                  <label>Материал</label>
                  <div className="text-field">
                    <input
                      value={m.name}
                      onChange={(e) => updMaterial(idxOf, { name: e.target.value })}
                      aria-label="Название материала"
                    />
                  </div>
                </div>
                <div className="field-demo material-density">
                  <label>Плотность, кг/м³</label>
                  <div className="text-field">
                    <input
                      type="number"
                      value={m.density}
                      onChange={(e) => updMaterial(idxOf, { density: num(e.target.value) })}
                      aria-label="Плотность материала"
                    />
                    <b>кг/м³</b>
                  </div>
                </div>
                <button
                  type="button"
                  className={`material-nozinc ${m.noZinc ? "checked" : ""}`}
                  onClick={() => updMaterial(idxOf, { noZinc: !m.noZinc })}
                  aria-pressed={m.noZinc}
                  title="Материал не покрывается цинкованием (нержавейка, алюминий)"
                >
                  <span className={`checkbox ${m.noZinc ? "checked" : ""}`}>
                    {m.noZinc && <Icon name="check" size={13} />}
                  </span>
                  <span>Без цинкования</span>
                </button>
                <button
                  type="button"
                  className="button ghost small material-remove"
                  title="Удалить материал"
                  aria-label={`Удалить материал ${m.name}`}
                  onClick={() => removeMaterial(idxOf)}
                >
                  <Icon name="close" size={14} /> Удалить
                </button>
              </div>

              <div className="material-prices">
                {hasTiers ? (
                  <>
                    <div className="material-price-row">
                      <span>
                        Цены по толщинам: <b>{tiers.length}</b>{" "}
                        {plural(tiers.length, "значение", "значения", "значений")} ·{" "}
                        {min === max ? `${fmt(min)} ₽/т` : `${fmt(min)}–${fmt(max)} ₽/т`}
                      </span>
                      <button
                        type="button"
                        className="button secondary small"
                        aria-expanded={isOpen}
                        onClick={() => toggleTiers(m.id)}
                      >
                        {isOpen ? "Скрыть цены" : "Изменить цены"}
                      </button>
                    </div>
                    {isOpen && (
                      <TierTable
                        rows={tiers as unknown as Record<string, unknown>[]}
                        firstHeader="Толщина, мм"
                        secondHeader="Цена, ₽/т"
                        firstKey="thicknessMm"
                        secondKey="pricePerTon"
                        minRows={0}
                        addLabel="Добавить толщину"
                        removeLabel="Удалить толщину"
                        onRowChange={(i, patch) =>
                          updMaterial(idxOf, {
                            priceTiers: m.priceTiers!.map((x, xi) =>
                              xi === i ? { ...x, ...patch } : x,
                            ),
                          })
                        }
                        onAdd={() =>
                          updMaterial(idxOf, {
                            priceTiers: addPriceTier(m.priceTiers, m.pricePerTon),
                          })
                        }
                        onRemove={(i) => {
                          const next = m.priceTiers!.filter((_, xi) => xi !== i);
                          updMaterial(idxOf, { priceTiers: next.length ? next : undefined });
                        }}
                      />
                    )}
                  </>
                ) : (
                  <div className="material-price-row">
                    <div className="field-demo material-base-price">
                      <label>Цена за тонну (для любой толщины)</label>
                      <div className={m.pricePerTon < 0 ? "text-field error-field" : "text-field"}>
                        <input
                          type="number"
                          className={m.pricePerTon < 0 ? "invalid" : ""}
                          value={m.pricePerTon}
                          onChange={(e) => updMaterial(idxOf, { pricePerTon: num(e.target.value) })}
                        />
                        <b>₽/т</b>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="button secondary small"
                      title="Задать разные цены для конкретных толщин"
                      onClick={() => {
                        updMaterial(idxOf, { priceTiers: addPriceTier(m.priceTiers, m.pricePerTon) });
                        setOpenTiers((o) => ({ ...o, [m.id]: true }));
                      }}
                    >
                      <Icon name="plus" size={14} /> Задать цены по толщинам
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div className="tier-footer">
          <button type="button" className="button secondary small" onClick={addMaterial}>
            <Icon name="plus" size={14} /> Добавить материал
          </button>
          <Pager
            page={safeMatPage}
            pageCount={matPageCount}
            from={matBounds.start + 1}
            to={matBounds.end}
            total={s.materials.length}
            unit="Материалы"
            onChange={setMatPage}
          />
        </div>

        <small className="range-hint">
          Как считается: для каждой детали берётся цена для её толщины из таблицы материала (см. строку
          «Материал» на экране расчёта). Если толщины в таблице нет — по ближайшей (при равенстве — более
          толстой). Кнопка «Добавить толщину» добавляет цену для следующей стандартной толщины. Толщина
          должна быть больше 0, цена — не отрицательной, иначе строка не сохранится.
        </small>
      </SettingsBlock>

      <div className="component-board save-bar">
        <small className={saveFailed ? "error-text" : "success-text"}>
          <Icon name={saveFailed ? "close" : "check"} size={14} />{" "}
          {saveFailed
            ? "Не удалось сохранить настройки — проверьте доступ к диску и измените поле ещё раз"
            : `Настройки применяются автоматически сразу после изменения${autoSaved ? " — сохранено" : ""}`}
        </small>
      </div>
    </section>
  );
}
