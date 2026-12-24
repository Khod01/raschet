import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { addPriceTier, addTierRow, removeTierRow, STD_THICKNESSES, withMarkup } from "../core/calc";
import {
  BEND_RANGES,
  round2,
  type BendPriceTier,
  type Material,
  type Tariffs,
  type WeldPriceTier,
} from "../core/types";
import { pageBounds, plural } from "../core/paging";
import { DEFAULT_MODEL } from "../core/defaults";
import type { Settings } from "../core/store";

const num = (v: string) => (Number.isFinite(parseFloat(v.replace(",", "."))) ? parseFloat(v.replace(",", ".")) : 0);
const fmtPrice = (x: number) => x.toLocaleString("ru-RU", { maximumFractionDigits: 2 });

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
  textKey,
  textHeader,
  textPlaceholder,
  onTextChange,
  onAdd,
  onRemove,
  step = "0.5",
  pageSize = TIER_PAGE,
  addLabel = "Добавить строку",
  removeLabel = "Удалить строку",
  minRows = 1,
  effective,
  effectiveHeader,
}: {
  rows: Record<string, unknown>[];
  firstHeader: string;
  secondHeader: string;
  firstKey: string;
  secondKey: string;
  onRowChange: (i: number, patch: Record<string, number>) => void;
  /** необязательная справочная текстовая колонка (например катет шва) */
  textKey?: string;
  textHeader?: string;
  textPlaceholder?: string;
  onTextChange?: (i: number, key: string, value: string) => void;
  onAdd?: () => void;
  onRemove?: (i: number) => void;
  step?: string;
  pageSize?: number;
  addLabel?: string;
  removeLabel?: string;
  minRows?: number;
  /** цена с наценкой операции — показывается отдельной колонкой и обновляется сразу */
  effective?: (row: Record<string, unknown>) => number;
  effectiveHeader?: string;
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
      <div className="tier-table-wrap">
      <table className="smeta-table coeff-table">
        <thead>
          <tr>
            <th>{firstHeader}</th>
            {textKey && <th>{textHeader}</th>}
            <th>{secondHeader}</th>
            {effective && <th className="eff-col">{effectiveHeader ?? "С наценкой"}</th>}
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
                {textKey && (
                  <td>
                    <input
                      type="text"
                      className="leg-input"
                      maxLength={60}
                      placeholder={textPlaceholder}
                      value={(r[textKey] as string) ?? ""}
                      onChange={(e) => onTextChange?.(i, textKey, e.target.value)}
                    />
                  </td>
                )}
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
                {effective && <td className="eff-col">{fmtPrice(effective(r))}</td>}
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
      </div>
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
      по ближайшему (при равенстве — большему). Значение должно быть больше 0, цены — не
      отрицательными, иначе строка не сохранится.
    </small>
  );
}

/** Наценка операции: процент и пояснение, к каким ценам он применяется сразу */
function MarkupField({
  label,
  value,
  hint,
  onChange,
}: {
  label: string;
  value: number;
  hint: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="markup-row">
      <NumField label={label} unit="%" value={value} onChange={(v) => onChange(Math.max(0, v))} />
      <small className="markup-note">{hint}</small>
    </div>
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
  const [weldMatId, setWeldMatId] = useState("");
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

  /** Меняет таблицу цен по толщине внутри выбранного диапазона полупериметра гибки */
  const updBendTiers = (
    maxHalfPerimMm: number,
    update: (tiers: BendPriceTier[]) => BendPriceTier[],
  ) => {
    if (!s) return;
    const cur = s.tariffs.bendPriceRanges ?? [];
    updTariffs({
      bendPriceRanges: BEND_RANGES.map((r) => {
        const found = cur.find((x) => x.maxHalfPerimMm === r.maxHalfPerimMm);
        const tiers = Array.isArray(found?.tiers) ? found!.tiers : [];
        return {
          maxHalfPerimMm: r.maxHalfPerimMm,
          tiers: r.maxHalfPerimMm === maxHalfPerimMm ? update(tiers) : tiers,
        };
      }),
    });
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
        {
          id: `m${Date.now().toString(36)}`,
          name: "Новый материал",
          density: 7850,
          pricePerTon: 75000,
          noZinc: false,
          pierceEach: s.tariffs.pierceEach ?? 10,
          weldPriceTiers: (s.tariffs.weldPriceTiers ?? []).map((t) => ({ ...t })),
        },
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

  // таблица цен сварки выбранного материала (в интерфейсе — ₽/см, в данных — ₽/м)
  const weldMatIdx = Math.max(0, s.materials.findIndex((m) => m.id === weldMatId));
  const weldMat = s.materials[weldMatIdx] ?? null;
  const weldTiers: WeldPriceTier[] =
    weldMat?.weldPriceTiers?.length ? weldMat.weldPriceTiers : s.tariffs.weldPriceTiers;
  const weldRows = weldTiers.map((t) => ({
    thicknessMm: t.thicknessMm,
    legLabel: t.legLabel ?? "",
    pricePerCm: round2(t.pricePerMeter / 100),
    pricePerMeter: t.pricePerMeter,
  }));
  const updWeldTiers = (next: WeldPriceTier[]) => {
    if (!weldMat) return;
    updMaterial(weldMatIdx, { weldPriceTiers: next });
  };

  return (
    <section className="kit-section">
      <div className="section-heading">
        <div>
          <span>КОНФИГУРАЦИЯ</span>
          <h2>Настройки</h2>
        </div>
        <p>
          Разделы сворачиваются — нажмите на заголовок, чтобы раскрыть. Изменения применяются к новым
          расчётам и сохраняются автоматически. У каждой операции своя наценка; врезка задаётся для
          каждого материала отдельно.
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
        summary="6 разделов · цены, наценки операций, итог и раскладка"
        open={!!openBlocks.tariffs}
        onToggle={() => toggleBlock("tariffs")}
      >
        <div className="settings-groups">
          <Group
            title="Лазерная резка"
            hint="Влияет на строку «Лазерная резка»: длина реза × цена для толщины детали + проколы. Цены задаются для конкретных толщин, строки можно добавлять и убирать"
            summary={`${tiersWord(s.tariffs.cutPriceTiers.length)} · наценка ${fmt(s.tariffs.cutMarkupPct)}%`}
            open={!!openGroups.cut}
            onToggle={() => toggleGroup("cut")}
          >
            <MarkupField
              label="Наценка резки"
              value={s.tariffs.cutMarkupPct}
              hint="Применяется сразу к резке и врезке — колонка «С наценкой» обновляется при вводе"
              onChange={(v) => updTariffs({ cutMarkupPct: v })}
            />
            <TierTable
              rows={s.tariffs.cutPriceTiers as unknown as Record<string, unknown>[]}
              firstHeader="Толщина, мм"
              secondHeader="Резка, ₽/м"
              firstKey="thicknessMm"
              secondKey="pricePerMeter"
              effective={(row) => withMarkup(Number(row.pricePerMeter), s.tariffs.cutMarkupPct)}
              effectiveHeader="С наценкой, ₽/м"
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
            <LookupHint subject="толщине листа" />
            <small>
              Врезка (прокол) задаётся для каждого материала отдельно — в разделе «Материалы»; наценка
              резки применяется и к ней. Прокол — это каждый контур на детали (внешний + каждое
              отверстие/паз): их считаем из DXF.
            </small>
          </Group>

          <Group
            title="Гибка"
            hint="Влияет на строку «Гибка»: количество гибов × цена. Сначала выбирается диапазон по полупериметру детали (ширина + высота), внутри диапазона — цена по толщине металла"
            summary={`3 диапазона · наценка ${fmt(s.tariffs.bendMarkupPct)}%`}
            open={!!openGroups.bend}
            onToggle={() => toggleGroup("bend")}
          >
            <MarkupField
              label="Наценка гибки"
              value={s.tariffs.bendMarkupPct}
              hint="Применяется сразу ко всем трём таблицам — колонка «С наценкой» обновляется при вводе"
              onChange={(v) => updTariffs({ bendMarkupPct: v })}
            />
            <small className="range-hint">
              Полупериметр детали = ширина + высота габарита (подставляется из DXF, при ручном вводе
              можно поправить). До 499 мм — первый диапазон, 500–1500 мм — второй, свыше 1500 до
              3000 мм — третий; больше 3000 мм считается по третьему. Внутри диапазона цена берётся по
              толщине металла: ближайшая строка, при равенстве — большая. Для строки-диапазона вроде
              «1,2–1,5 мм» укажите нижнюю границу 1,2 — тогда в неё попадут обе толщины.
            </small>
            {BEND_RANGES.map((r) => {
              const range = s.tariffs.bendPriceRanges.find(
                (x) => x.maxHalfPerimMm === r.maxHalfPerimMm,
              );
              const tiers = (range?.tiers ?? []) as BendPriceTier[];
              return (
                <div className="bend-range" key={r.maxHalfPerimMm}>
                  <div className="range-label">
                    Полупериметр <b>{r.label}</b>
                  </div>
                  <TierTable
                    rows={tiers as unknown as Record<string, unknown>[]}
                    firstHeader="Толщина, мм"
                    secondHeader="Гибка, ₽/гиб"
                    firstKey="thicknessMm"
                    secondKey="priceEach"
                    step="0.1"
                    effective={(row) =>
                      withMarkup(Number(row.priceEach), s.tariffs.bendMarkupPct)
                    }
                    effectiveHeader="С наценкой, ₽/гиб"
                    onRowChange={(i, patch) =>
                      updBendTiers(r.maxHalfPerimMm, (rows) =>
                        rows.map((x, idx) => (idx === i ? { ...x, ...patch } : x)),
                      )
                    }
                    onAdd={() =>
                      updBendTiers(r.maxHalfPerimMm, (rows) =>
                        addTierRow(rows, "thicknessMm", STD_THICKNESSES),
                      )
                    }
                    onRemove={(i) =>
                      updBendTiers(r.maxHalfPerimMm, (rows) => removeTierRow(rows, i))
                    }
                  />
                </div>
              );
            })}
          </Group>

          <Group
            title="Сварка"
            hint="Влияет на строку «Сварка»: длина швов × цена. Цены свои для каждого материала и заданы за сантиметр шва, как в прайсах; по толщине металла берётся ближайшая строка (при равенстве — большая). Катет шва — справочная колонка для сверки с прайсом, на цену не влияет: она уже определяется толщиной металла и материалом"
            summary={`по материалам · наценка ${fmt(s.tariffs.weldMarkupPct)}%`}
            open={!!openGroups.weld}
            onToggle={() => toggleGroup("weld")}
          >
            <MarkupField
              label="Наценка сварки"
              value={s.tariffs.weldMarkupPct}
              hint="Применяется сразу ко всем материалам — колонка «С наценкой» обновляется при вводе"
              onChange={(v) => updTariffs({ weldMarkupPct: v })}
            />
            {s.materials.length === 0 ? (
              <div className="materials-empty">
                Сначала добавьте материал в разделе «Материалы» — у каждого материала своя таблица цен
                сварки.
              </div>
            ) : (
              <>
                <div className="mat-tabs" role="tablist" aria-label="Материал для цен сварки">
                  {s.materials.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={m.id === weldMat?.id}
                      className={m.id === weldMat?.id ? "active" : ""}
                      onClick={() => setWeldMatId(m.id)}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
                <TierTable
                  key={weldMat?.id ?? "none"}
                  rows={weldRows as unknown as Record<string, unknown>[]}
                  firstHeader="Толщина, мм"
                  textKey="legLabel"
                  textHeader="Катет (справочно)"
                  textPlaceholder="напр. 2–3"
                  secondHeader="Сварка, ₽/см"
                  firstKey="thicknessMm"
                  secondKey="pricePerCm"
                  pageSize={TIER_PAGE}
                  // считаем от полной цены ₽/м, а не от округлённой для показа ₽/см
                  effective={(row) =>
                    withMarkup(Number(row.pricePerMeter), s.tariffs.weldMarkupPct) / 100
                  }
                  effectiveHeader="С наценкой, ₽/см"
                  onRowChange={(i, patch) => {
                    const cur = weldMat?.weldPriceTiers?.length
                      ? weldMat.weldPriceTiers
                      : s.tariffs.weldPriceTiers;
                    updWeldTiers(
                      cur.map((t, idx) =>
                        idx === i
                          ? {
                              ...t,
                              thicknessMm: patch.thicknessMm ?? t.thicknessMm,
                              pricePerMeter:
                                patch.pricePerCm !== undefined
                                  ? round2(patch.pricePerCm * 100)
                                  : t.pricePerMeter,
                            }
                          : t,
                      ),
                    );
                  }}
                  onTextChange={(i, _key, value) => {
                    const cur = weldMat?.weldPriceTiers?.length
                      ? weldMat.weldPriceTiers
                      : s.tariffs.weldPriceTiers;
                    updWeldTiers(
                      cur.map((t, idx) => {
                        if (idx !== i) return t;
                        const next = { ...t };
                        if (value.trim()) next.legLabel = value;
                        else delete next.legLabel;
                        return next;
                      }),
                    );
                  }}
                  onAdd={() => {
                    const next = addTierRow(weldTiers, "thicknessMm", STD_THICKNESSES);
                    if (next.length > weldTiers.length) {
                      next[next.length - 1] = { ...next[next.length - 1], legLabel: "" };
                    }
                    updWeldTiers(next);
                  }}
                  onRemove={(i) => updWeldTiers(removeTierRow(weldTiers, i))}
                />
              </>
            )}
            <small>
              Цена вводится за сантиметр шва (₽/см); в расчёте длина швов переводится в метры и
              умножается на цену за метр. Например, шов 300 мм при цене 2 ₽/см = 6 ₽ (0,3 м × 200 ₽/м).
              Катет шва хранится только как подпись строки для сверки с прайсом и на расчёт не
              влияет. Наценка сварки применяется ко всем швам детали.
            </small>
          </Group>

          <Group
            title="Цинкование"
            hint="Влияет на строку «Цинкование»: вес детали × цена за тонну × (1 + наценка)"
            summary={`${fmt(s.tariffs.zincPerTon)} ₽/т · наценка ${fmt(s.tariffs.zincMarkupPct)}%`}
            open={!!openGroups.zinc}
            onToggle={() => toggleGroup("zinc")}
          >
            <NumField label="За тонну" unit="₽/т" value={s.tariffs.zincPerTon} onChange={(v) => updTariffs({ zincPerTon: v })} />
            <MarkupField
              label="Наценка цинкования"
              value={s.tariffs.zincMarkupPct}
              hint="Применяется сразу к цене за тонну"
              onChange={(v) => updTariffs({ zincMarkupPct: v })}
            />
            <div className="price-preview">
              <span>Цена с наценкой</span>
              <b>{fmtPrice(withMarkup(s.tariffs.zincPerTon, s.tariffs.zincMarkupPct))} ₽/т</b>
            </div>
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
          Здесь же задаётся цена врезки (прокола) для каждого материала — она входит в строку
          «Лазерная резка». Цены сварки по толщине — в разделе «Тарифы производства» → «Сварка». Отход
          и раскладка — там же.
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
                <div className="field-demo material-pierce">
                  <label>Врезка (прокол), ₽/шт</label>
                  <div
                    className={
                      (m.pierceEach ?? s.tariffs.pierceEach ?? 10) < 0
                        ? "text-field error-field"
                        : "text-field"
                    }
                  >
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className={(m.pierceEach ?? s.tariffs.pierceEach ?? 10) < 0 ? "invalid" : ""}
                      value={m.pierceEach ?? s.tariffs.pierceEach ?? 10}
                      onChange={(e) => updMaterial(idxOf, { pierceEach: num(e.target.value) })}
                      aria-label={`Цена врезки для материала ${m.name}`}
                    />
                    <b>₽/шт</b>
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
