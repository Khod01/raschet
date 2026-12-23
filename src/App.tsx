import { useEffect, useState } from "react";
import { Icon } from "./components/Icon";
import { UpdateButton } from "./components/UpdateButton";
import NewCalc, { type Draft } from "./screens/NewCalc";
import Smeta from "./screens/Smeta";
import History from "./screens/History";
import Settings from "./screens/Settings";

type Screen = "new" | "smeta" | "history" | "settings";
type Theme = "light" | "dark";
const THEME_KEY = "raschet.theme";

const nav: { id: Screen; label: string; icon: "file" | "card" | "settings" }[] = [
  { id: "new", label: "Новый расчёт", icon: "file" },
  { id: "history", label: "История", icon: "card" },
  { id: "settings", label: "Настройки", icon: "settings" },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>("new");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [historyId, setHistoryId] = useState<string | null>(null);
  const [initialMarkup, setInitialMarkup] = useState<number | null>(null);
  const [ver, setVer] = useState("1.0.0");
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* localStorage может быть недоступен */
    }
  }, [theme]);

  useEffect(() => {
    window.api.updater
      .state()
      .then((s) => {
        if (s.currentVersion) setVer(s.currentVersion);
      })
      .catch(() => {});
  }, []);

  const open = (s: Screen) => {
    if (s === "new") {
      setDraft(null);
      setHistoryId(null);
      setInitialMarkup(null);
    }
    setScreen(s);
  };

  const navActive = (id: Screen) =>
    (screen === "new" || screen === "smeta") && id === "new" ? "active" : screen === id ? "active" : "";

  return (
    <div className="kit-shell">
      <aside className="kit-sidebar">
        <div className="brand">
          <div className="brand-mark">
            <span />
            <span />
            <span />
          </div>
          <div>
            <strong>РАСЧЁТ</strong>
            <small>ПРОИЗВОДСТВО</small>
          </div>
        </div>

        <div className="kit-version">
          <span>КАЛЬКУЛЯТОР</span>
          <b>Версия {ver}</b>
        </div>

        <nav>
          {nav.map((item) => (
            <button key={item.id} className={navActive(item.id)} onClick={() => open(item.id)}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <UpdateButton />

        <div className="sidebar-note">
          <Icon name="info" size={17} />
          <p>Резка · гибка · сварка · цинкование. DXF и PDF — в смету за минуту.</p>
        </div>
      </aside>

      <main className="kit-main">
        <header>
          <div className="mobile-logo">РАСЧЁТ / ПРОИЗВОДСТВО</div>
          <div className="header-actions">
            <button
              className="theme-toggle"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              title={theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"}
              aria-label="Сменить тему"
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={17} />
            </button>
            <div className="avatar">Р</div>
          </div>
        </header>

        <div className="kit-content">
          {screen === "new" && (
            <NewCalc
              onComputed={(d) => {
                setDraft(d);
                setHistoryId(null);
                setInitialMarkup(null);
                setScreen("smeta");
              }}
            />
          )}
          {screen === "smeta" && draft && (
            <Smeta
              draft={draft}
              historyId={historyId}
              initialMarkup={initialMarkup}
              onBack={() => setScreen("new")}
              onSaved={(id) => setHistoryId(id)}
            />
          )}
          {screen === "history" && (
            <History
              onOpen={(calc) => {
                setDraft(calc.draft);
                setHistoryId(calc.id);
                setInitialMarkup(calc.markup ?? null);
                setScreen("smeta");
              }}
            />
          )}
          {screen === "settings" && <Settings />}
          <footer>
            <p>Расчёт стоимости производства деталей</p>
            <span>v{ver} · 2026</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
