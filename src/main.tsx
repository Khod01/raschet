import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// тему применяем до первого рендера, чтобы не было вспышки светлого экрана
try {
  if (localStorage.getItem("raschet.theme") === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch {
  /* localStorage может быть недоступен */
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
