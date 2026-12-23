import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import type { UpdateState } from "../core/update";

/**
 * Кнопка в левой панели: появляется, только когда на GitHub есть новая версия.
 * Установленная программа сама скачивает обновление и перезапускается,
 * портативная — открывает страницу загрузки релиза.
 */
export function UpdateButton() {
  const [st, setSt] = useState<UpdateState | null>(null);

  useEffect(() => {
    let alive = true;
    window.api.updater
      .state()
      .then((s) => {
        if (alive) setSt(s);
      })
      .catch(() => {});
    const off = window.api.updater.onState((s) => setSt(s));
    return () => {
      alive = false;
      off();
    };
  }, []);

  if (!st || st.status === "idle") return null;

  const click = () => {
    window.api.updater
      .action()
      .then((s) => setSt(s))
      .catch(() => {});
  };

  if (st.status === "downloading") {
    return (
      <button className="update-btn downloading" disabled>
        <Icon name="download" size={17} />
        <span>
          <b>Загрузка обновления…</b>
          <small>
            {st.version ? `v${st.version} · ` : ""}
            {st.percent ?? 0}%
          </small>
        </span>
      </button>
    );
  }

  if (st.status === "downloaded") {
    return (
      <button
        className="update-btn ready"
        onClick={click}
        title="Программа закроется, установит обновление и запустится заново"
      >
        <Icon name="download" size={17} />
        <span>
          <b>Перезапустить и обновить</b>
          <small>Версия {st.version} готова к установке</small>
        </span>
      </button>
    );
  }

  return (
    <button
      className="update-btn"
      onClick={click}
      title={
        st.mode === "manual"
          ? "Откроется страница загрузки обновления на GitHub"
          : "Скачать и установить обновление"
      }
    >
      <Icon name="download" size={17} />
      <span>
        <b>Доступно обновление</b>
        <small>
          {st.version ? `v${st.version} · ` : ""}
          {st.error ? "ошибка загрузки — повторить" : st.mode === "manual" ? "скачать" : "скачать и установить"}
        </small>
      </span>
    </button>
  );
}
