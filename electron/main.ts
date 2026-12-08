import { app, BrowserWindow, ipcMain } from "electron";
import path from "node:path";

const isDev = !!process.env.VITE_DEV;

let win: BrowserWindow | null = null;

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
  ipcMain.handle("settings:get", () => null);
  ipcMain.handle("settings:set", (_e, s) => s);
  ipcMain.handle("history:list", () => []);
  ipcMain.handle("history:save", (_e, c) => c);
  ipcMain.handle("history:update", (_e, c) => c);
  ipcMain.handle("history:delete", (_e, id) => id);
  ipcMain.handle("ai:models", () => []);
  ipcMain.handle("ai:analyze", (_e, p) => p);
  ipcMain.handle("dxf:metrics", (_e, p) => p);
  ipcMain.handle("export:pdf", (_e, p) => p);

  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
