import { app, BrowserWindow, ipcMain } from "electron";
import path from "node:path";
import fs from "node:fs";
import Database from "better-sqlite3";
import { analyzeDrawing, listModels } from "./zen";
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
  const file = path.join(app.getPath("userData"), "raschet.db");
  db = new Database(file) as unknown as Db;
  db.pragma("journal_mode = WAL");
  createSchema(db);
  return db;
}

export function registerIpc(): void {
  ipcMain.handle("settings:get", () => getSettings(openDb()));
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
  ipcMain.handle("ai:models", async (_e, key: string) => {
    try {
      return { models: await listModels(key), error: null };
    } catch (err) {
      return { models: [], error: (err as Error).message };
    }
  });
  ipcMain.handle("ai:analyze", async (_e, payload: { pdfBase64: string; filename?: string }) => {
    const s = getSettings(openDb());
    try {
      return await analyzeDrawing({
        key: s.apiKey,
        model: s.model,
        pdfBase64: payload.pdfBase64,
        filename: payload.filename,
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
    const res = await win.webContents.printToPDF({
      printBackground: true,
      pageSize: "A4",
    });
    const dir = app.getPath("documents");
    const file = path.join(dir, payload.suggestedName);
    fs.writeFileSync(file, Buffer.from(res));
    return { path: file };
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
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
