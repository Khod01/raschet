import { app, BrowserWindow, dialog, ipcMain } from "electron";
import path from "node:path";
import fs from "node:fs";
import { analyzeDrawing, listModels } from "./zen";
import { initUpdater } from "./updater";
import { analyzeDxf } from "../src/core/dxf";
import {
  createSchema,
  getSettings,
  saveSettings,
  listHistory,
  saveCalculation,
  updateCalculation,
  deleteCalculation,
  type Db,
} from "../src/core/store";

const isDev = !!process.env.VITE_DEV;

let db: Db | null = null;
let win: BrowserWindow | null = null;

function openDb(): Db {
  if (db) return db;
  db = path.join(app.getPath("userData"), "raschet.json");
  createSchema(db);
  return db;
}

export function registerIpc(): void {
  ipcMain.handle("settings:get", () => getSettings(openDb(), { maskKey: true }));
  ipcMain.handle("settings:set", (_e, s) => {
    saveSettings(openDb(), s);
    return true;
  });
  ipcMain.handle("history:list", () => listHistory(openDb()));
  ipcMain.handle("history:save", (_e, c) => {
    saveCalculation(openDb(), c);
    return true;
  });
  ipcMain.handle("history:update", (_e, c) => {
    updateCalculation(openDb(), c);
    return true;
  });
  ipcMain.handle("history:delete", (_e, id) => {
    deleteCalculation(openDb(), id);
    return true;
  });
  ipcMain.handle("ai:models", async () => {
    const key = getSettings(openDb()).apiKey;
    try {
      return { models: await listModels(key), error: null };
    } catch (err) {
      return { models: [], error: (err as Error).message };
    }
  });
  ipcMain.handle("ai:analyze", async (_e, payload: { images: string[] }) => {
    const s = getSettings(openDb());
    try {
      return await analyzeDrawing({
        key: s.apiKey,
        model: s.model,
        images: payload.images,
      });
    } catch (err) {
      throw new Error((err as Error).message);
    }
  });
  ipcMain.handle("dxf:metrics", (_e, text: string) => {
    try {
      return analyzeDxf(text);
    } catch (err) {
      throw new Error((err as Error).message);
    }
  });
  ipcMain.handle("export:pdf", async (_e, payload: { html: string; suggestedName: string }) => {
    if (!win) throw new Error("Окно не открыто");
    const safe = payload.suggestedName.replace(/[\\/:*?"<>|]/g, " ").trim() || "Расчёт.pdf";
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      defaultPath: path.join(app.getPath("documents"), `${safe}.pdf`),
      filters: [{ name: "PDF", extensions: ["pdf"] }],
    });
    if (canceled || !filePath) return { path: null };
    const pdfWin = new BrowserWindow({
      show: false,
      webPreferences: { offscreen: true },
    });
    try {
      await pdfWin.loadURL(
        `data:text/html;charset=utf-8,${encodeURIComponent(payload.html)}`,
      );
      const res = await pdfWin.webContents.printToPDF({ printBackground: true, pageSize: "A4" });
      fs.writeFileSync(filePath, Buffer.from(res));
      return { path: filePath };
    } finally {
      pdfWin.destroy();
    }
  });
}

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1000,
    minHeight: 640,
    backgroundColor: "#17231E",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isDev) {
    win.loadURL("http://localhost:5173");
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    win.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }
}

app.whenReady().then(() => {
  registerIpc();
  initUpdater();
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
