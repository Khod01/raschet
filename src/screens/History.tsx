import { useEffect, useState } from "react";
import { Icon } from "../components/Icon";
import type { Calculation } from "../core/store";
import type { Draft } from "./NewCalc";

export default function History({
  onOpen,
}: {
  onOpen: (calc: { id: string; draft: Draft; markup: number | null }) => void;
}) {
  const [items, setItems] = useState<Calculation[]>([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    window.api.history.list().then(setItems);
  }, []);

  const filtered = items.filter((c) =>
    c.title.toLowerCase().includes(q.toLowerCase().trim()),
  );

  const open = async (c: Calculation) => {
    const payload = JSON.parse(c.payload) as { draft: Draft; markup?: number };
    onOpen({ id: c.id, draft: payload.draft, markup: payload.markup ?? null });
  };

  const remove = async (id: string) => {
    await window.api.history.delete(id);
    setItems(items.filter((c) => c.id !== id));
  };

  const fmt = (x: number) => x.toLocaleString("ru-RU", { maximumFractionDigits: 2 });

  return (
    <section className="kit-section">
      <div className="section-heading">
        <div>
          <span>АРХИВ</span>
          <h2>История расчётов</h2>
        </div>
        <p>Сохранённые расчёты доступны для повторного открытия и правки.</p>
      </div>

      <label className="header-search history-search">
        <Icon name="search" size={17} />
        <input
          placeholder="Поиск по названию…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </label>

      {filtered.length === 0 ? (
        <div className="component-board">
          <p>{items.length ? "Ничего не найдено." : "Расчётов пока нет — создайте первый."}</p>
        </div>
      ) : (
        <div className="card-examples">
          {filtered.map((c) => (
            <article className="example-card" key={c.id}>
              <div className="example-card-head">
                <div className="file-icon">
                  <Icon name="file" />
                </div>
                <span className={`status ${c.status === "ready" ? "ready" : "draft"}`}>
                  {c.status === "ready" ? "Готово" : "Черновик"}
                </span>
              </div>
              <span className="card-overline">РАСЧЁТ #{c.id}</span>
              <h3>{c.title}</h3>
              <p>
                {new Date(c.createdAt).toLocaleDateString("ru-RU")} · {c.qty} шт.
              </p>
              <div className="card-footer">
                <strong>{fmt(c.total)} ₽</strong>
                <div className="card-actions">
                  <button aria-label="Открыть" onClick={() => open(c)}>
                    <Icon name="arrow" size={17} />
                  </button>
                  <button aria-label="Удалить" onClick={() => remove(c.id)}>
                    <Icon name="close" size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
