import { app, BrowserWindow, ipcMain, shell } from "electron";
import { autoUpdater } from "electron-updater";
import { isNewerVersion, type UpdateState } from "../src/core/update";

const REPO = "Khod01/raschet";
const CHECK_INTERVAL = 4 * 60 * 60 * 1000; // раз в 4 часа

let state: UpdateState = { status: "idle", currentVersion: "0.0.0", mode: "auto" };
let initialized = false;

function setState(patch: Partial<UpdateState>): void {
  state = { ...state, ...patch };
  for (const w of BrowserWindow.getAllWindows()) {
    if (!w.isDestroyed()) w.webContents.send("updater:state", state);
  }
}

/** Портативная сборка: electron-updater её не обновляет — проверяем последний релиз на GitHub */
async function checkPortable(): Promise<void> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "raschet-app" },
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) return;
    const rel = (await res.json()) as { tag_name?: string; html_url?: string };
    const ver = String(rel.tag_name ?? "").replace(/^v/i, "");
    if (ver && isNewerVersion(ver, app.getVersion())) {
      // открываем только страницу релиза на GitHub
      const rawUrl = typeof rel.html_url === "string" ? rel.html_url : "";
      const url = rawUrl.startsWith("https://github.com/") ? rawUrl : `https://github.com/${REPO}/releases`;
      setState({ status: "available", version: ver, mode: "manual", url, error: undefined });
    }
  } catch {
    /* нет сети — молча, попробуем при следующей проверке */
  }
}

export function initUpdater(): void {
  if (initialized) return;
  initialized = true;
  state = { ...state, currentVersion: app.getVersion() };

  ipcMain.handle("updater:state", () => state);
  ipcMain.handle("updater:action", async () => {
    if (state.status === "available") {
      if (state.mode === "manual") {
        if (state.url) await shell.openExternal(state.url);
        return state;
      }
      setState({ status: "downloading", percent: 0, error: undefined });
      autoUpdater.downloadUpdate().catch((err: unknown) => {
        setState({ status: "available", error: String((err as Error)?.message ?? err) });
      });
      return state;
    }
    if (state.status === "downloaded") {
      // тихая установка и автоматический запуск новой версии
      autoUpdater.quitAndInstall(true, true);
    }
    return state;
  });

  // в режиме разработки обновления не проверяем
  if (!app.isPackaged) return;

  if (process.env.PORTABLE_EXECUTABLE_DIR) {
    setState({ mode: "manual" });
    void checkPortable();
    setInterval(() => void checkPortable(), CHECK_INTERVAL);
    return;
  }

  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on("update-available", (info) => {
    setState({ status: "available", version: info.version, mode: "auto", error: undefined });
  });
  autoUpdater.on("update-not-available", () => {
    if (state.status !== "downloading" && state.status !== "downloaded") setState({ status: "idle" });
  });
  autoUpdater.on("download-progress", (p) => {
    setState({
      status: "downloading",
      percent: Math.max(0, Math.min(100, Math.round(p.percent))),
    });
  });
  autoUpdater.on("update-downloaded", (info) => {
    setState({ status: "downloaded", version: info.version, percent: 100 });
  });
  autoUpdater.on("error", (err) => {
    // ошибка проверки (нет сети, релиза ещё нет) — не показываем; ошибку скачивания — даём повторить
    if (state.status === "downloading") {
      setState({ status: "available", error: String((err as Error)?.message ?? err) });
    }
  });

  const check = () => {
    autoUpdater.checkForUpdates().catch(() => {
      /* нет сети или релизов — молча */
    });
  };
  check();
  setInterval(check, CHECK_INTERVAL);
}
