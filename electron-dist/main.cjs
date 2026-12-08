"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// electron/main.ts
var import_electron = require("electron");
var import_node_path = __toESM(require("node:path"), 1);
var isDev = !!process.env.VITE_DEV;
var win = null;
function createWindow() {
  win = new import_electron.BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1e3,
    minHeight: 640,
    backgroundColor: "#17231E",
    autoHideMenuBar: true,
    webPreferences: {
      preload: import_node_path.default.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  if (isDev) {
    win.loadURL("http://localhost:5173");
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    win.loadFile(import_node_path.default.join(__dirname, "..", "dist", "index.html"));
  }
}
import_electron.app.whenReady().then(() => {
  import_electron.ipcMain.handle("settings:get", () => null);
  import_electron.ipcMain.handle("settings:set", (_e, s) => s);
  import_electron.ipcMain.handle("history:list", () => []);
  import_electron.ipcMain.handle("history:save", (_e, c) => c);
  import_electron.ipcMain.handle("history:update", (_e, c) => c);
  import_electron.ipcMain.handle("history:delete", (_e, id) => id);
  import_electron.ipcMain.handle("ai:models", () => []);
  import_electron.ipcMain.handle("ai:analyze", (_e, p) => p);
  import_electron.ipcMain.handle("dxf:metrics", (_e, p) => p);
  import_electron.ipcMain.handle("export:pdf", (_e, p) => p);
  createWindow();
  import_electron.app.on("activate", () => {
    if (import_electron.BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
import_electron.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") import_electron.app.quit();
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vZWxlY3Ryb24vbWFpbi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHsgYXBwLCBCcm93c2VyV2luZG93LCBpcGNNYWluIH0gZnJvbSBcImVsZWN0cm9uXCI7XG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCI7XG5cbmNvbnN0IGlzRGV2ID0gISFwcm9jZXNzLmVudi5WSVRFX0RFVjtcblxubGV0IHdpbjogQnJvd3NlcldpbmRvdyB8IG51bGwgPSBudWxsO1xuXG5mdW5jdGlvbiBjcmVhdGVXaW5kb3coKSB7XG4gIHdpbiA9IG5ldyBCcm93c2VyV2luZG93KHtcbiAgICB3aWR0aDogMTI4MCxcbiAgICBoZWlnaHQ6IDgwMCxcbiAgICBtaW5XaWR0aDogMTAwMCxcbiAgICBtaW5IZWlnaHQ6IDY0MCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6IFwiIzE3MjMxRVwiLFxuICAgIGF1dG9IaWRlTWVudUJhcjogdHJ1ZSxcbiAgICB3ZWJQcmVmZXJlbmNlczoge1xuICAgICAgcHJlbG9hZDogcGF0aC5qb2luKF9fZGlybmFtZSwgXCJwcmVsb2FkLmNqc1wiKSxcbiAgICAgIGNvbnRleHRJc29sYXRpb246IHRydWUsXG4gICAgICBub2RlSW50ZWdyYXRpb246IGZhbHNlLFxuICAgIH0sXG4gIH0pO1xuXG4gIGlmIChpc0Rldikge1xuICAgIHdpbi5sb2FkVVJMKFwiaHR0cDovL2xvY2FsaG9zdDo1MTczXCIpO1xuICAgIHdpbi53ZWJDb250ZW50cy5vcGVuRGV2VG9vbHMoeyBtb2RlOiBcImRldGFjaFwiIH0pO1xuICB9IGVsc2Uge1xuICAgIHdpbi5sb2FkRmlsZShwYXRoLmpvaW4oX19kaXJuYW1lLCBcIi4uXCIsIFwiZGlzdFwiLCBcImluZGV4Lmh0bWxcIikpO1xuICB9XG59XG5cbmFwcC53aGVuUmVhZHkoKS50aGVuKCgpID0+IHtcbiAgaXBjTWFpbi5oYW5kbGUoXCJzZXR0aW5nczpnZXRcIiwgKCkgPT4gbnVsbCk7XG4gIGlwY01haW4uaGFuZGxlKFwic2V0dGluZ3M6c2V0XCIsIChfZSwgcykgPT4gcyk7XG4gIGlwY01haW4uaGFuZGxlKFwiaGlzdG9yeTpsaXN0XCIsICgpID0+IFtdKTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OnNhdmVcIiwgKF9lLCBjKSA9PiBjKTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJoaXN0b3J5OnVwZGF0ZVwiLCAoX2UsIGMpID0+IGMpO1xuICBpcGNNYWluLmhhbmRsZShcImhpc3Rvcnk6ZGVsZXRlXCIsIChfZSwgaWQpID0+IGlkKTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJhaTptb2RlbHNcIiwgKCkgPT4gW10pO1xuICBpcGNNYWluLmhhbmRsZShcImFpOmFuYWx5emVcIiwgKF9lLCBwKSA9PiBwKTtcbiAgaXBjTWFpbi5oYW5kbGUoXCJkeGY6bWV0cmljc1wiLCAoX2UsIHApID0+IHApO1xuICBpcGNNYWluLmhhbmRsZShcImV4cG9ydDpwZGZcIiwgKF9lLCBwKSA9PiBwKTtcblxuICBjcmVhdGVXaW5kb3coKTtcbiAgYXBwLm9uKFwiYWN0aXZhdGVcIiwgKCkgPT4ge1xuICAgIGlmIChCcm93c2VyV2luZG93LmdldEFsbFdpbmRvd3MoKS5sZW5ndGggPT09IDApIGNyZWF0ZVdpbmRvdygpO1xuICB9KTtcbn0pO1xuXG5hcHAub24oXCJ3aW5kb3ctYWxsLWNsb3NlZFwiLCAoKSA9PiB7XG4gIGlmIChwcm9jZXNzLnBsYXRmb3JtICE9PSBcImRhcndpblwiKSBhcHAucXVpdCgpO1xufSk7XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsc0JBQTRDO0FBQzVDLHVCQUFpQjtBQUVqQixJQUFNLFFBQVEsQ0FBQyxDQUFDLFFBQVEsSUFBSTtBQUU1QixJQUFJLE1BQTRCO0FBRWhDLFNBQVMsZUFBZTtBQUN0QixRQUFNLElBQUksOEJBQWM7QUFBQSxJQUN0QixPQUFPO0FBQUEsSUFDUCxRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixXQUFXO0FBQUEsSUFDWCxpQkFBaUI7QUFBQSxJQUNqQixpQkFBaUI7QUFBQSxJQUNqQixnQkFBZ0I7QUFBQSxNQUNkLFNBQVMsaUJBQUFBLFFBQUssS0FBSyxXQUFXLGFBQWE7QUFBQSxNQUMzQyxrQkFBa0I7QUFBQSxNQUNsQixpQkFBaUI7QUFBQSxJQUNuQjtBQUFBLEVBQ0YsQ0FBQztBQUVELE1BQUksT0FBTztBQUNULFFBQUksUUFBUSx1QkFBdUI7QUFDbkMsUUFBSSxZQUFZLGFBQWEsRUFBRSxNQUFNLFNBQVMsQ0FBQztBQUFBLEVBQ2pELE9BQU87QUFDTCxRQUFJLFNBQVMsaUJBQUFBLFFBQUssS0FBSyxXQUFXLE1BQU0sUUFBUSxZQUFZLENBQUM7QUFBQSxFQUMvRDtBQUNGO0FBRUEsb0JBQUksVUFBVSxFQUFFLEtBQUssTUFBTTtBQUN6QiwwQkFBUSxPQUFPLGdCQUFnQixNQUFNLElBQUk7QUFDekMsMEJBQVEsT0FBTyxnQkFBZ0IsQ0FBQyxJQUFJLE1BQU0sQ0FBQztBQUMzQywwQkFBUSxPQUFPLGdCQUFnQixNQUFNLENBQUMsQ0FBQztBQUN2QywwQkFBUSxPQUFPLGdCQUFnQixDQUFDLElBQUksTUFBTSxDQUFDO0FBQzNDLDBCQUFRLE9BQU8sa0JBQWtCLENBQUMsSUFBSSxNQUFNLENBQUM7QUFDN0MsMEJBQVEsT0FBTyxrQkFBa0IsQ0FBQyxJQUFJLE9BQU8sRUFBRTtBQUMvQywwQkFBUSxPQUFPLGFBQWEsTUFBTSxDQUFDLENBQUM7QUFDcEMsMEJBQVEsT0FBTyxjQUFjLENBQUMsSUFBSSxNQUFNLENBQUM7QUFDekMsMEJBQVEsT0FBTyxlQUFlLENBQUMsSUFBSSxNQUFNLENBQUM7QUFDMUMsMEJBQVEsT0FBTyxjQUFjLENBQUMsSUFBSSxNQUFNLENBQUM7QUFFekMsZUFBYTtBQUNiLHNCQUFJLEdBQUcsWUFBWSxNQUFNO0FBQ3ZCLFFBQUksOEJBQWMsY0FBYyxFQUFFLFdBQVcsRUFBRyxjQUFhO0FBQUEsRUFDL0QsQ0FBQztBQUNILENBQUM7QUFFRCxvQkFBSSxHQUFHLHFCQUFxQixNQUFNO0FBQ2hDLE1BQUksUUFBUSxhQUFhLFNBQVUscUJBQUksS0FBSztBQUM5QyxDQUFDOyIsCiAgIm5hbWVzIjogWyJwYXRoIl0KfQo=
