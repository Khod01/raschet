"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// electron/preload.ts
var preload_exports = {};
module.exports = __toCommonJS(preload_exports);
var import_electron = require("electron");
var api = {
  settings: {
    get: () => import_electron.ipcRenderer.invoke("settings:get"),
    set: (s) => import_electron.ipcRenderer.invoke("settings:set", s)
  },
  history: {
    list: () => import_electron.ipcRenderer.invoke("history:list"),
    save: (c) => import_electron.ipcRenderer.invoke("history:save", c),
    update: (c) => import_electron.ipcRenderer.invoke("history:update", c),
    delete: (id) => import_electron.ipcRenderer.invoke("history:delete", id)
  },
  ai: {
    models: () => import_electron.ipcRenderer.invoke("ai:models"),
    analyze: (payload) => import_electron.ipcRenderer.invoke("ai:analyze", payload)
  },
  dxf: {
    metrics: (text) => import_electron.ipcRenderer.invoke("dxf:metrics", text)
  },
  export: {
    pdf: (payload) => import_electron.ipcRenderer.invoke("export:pdf", payload)
  }
};
import_electron.contextBridge.exposeInMainWorld("api", api);
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vZWxlY3Ryb24vcHJlbG9hZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHsgY29udGV4dEJyaWRnZSwgaXBjUmVuZGVyZXIgfSBmcm9tIFwiZWxlY3Ryb25cIjtcblxuY29uc3QgYXBpID0ge1xuICBzZXR0aW5nczoge1xuICAgIGdldDogKCkgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwic2V0dGluZ3M6Z2V0XCIpLFxuICAgIHNldDogKHM6IHVua25vd24pID0+IGlwY1JlbmRlcmVyLmludm9rZShcInNldHRpbmdzOnNldFwiLCBzKSxcbiAgfSxcbiAgaGlzdG9yeToge1xuICAgIGxpc3Q6ICgpID0+IGlwY1JlbmRlcmVyLmludm9rZShcImhpc3Rvcnk6bGlzdFwiKSxcbiAgICBzYXZlOiAoYzogdW5rbm93bikgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiaGlzdG9yeTpzYXZlXCIsIGMpLFxuICAgIHVwZGF0ZTogKGM6IHVua25vd24pID0+IGlwY1JlbmRlcmVyLmludm9rZShcImhpc3Rvcnk6dXBkYXRlXCIsIGMpLFxuICAgIGRlbGV0ZTogKGlkOiBzdHJpbmcpID0+IGlwY1JlbmRlcmVyLmludm9rZShcImhpc3Rvcnk6ZGVsZXRlXCIsIGlkKSxcbiAgfSxcbiAgYWk6IHtcbiAgICBtb2RlbHM6ICgpID0+IGlwY1JlbmRlcmVyLmludm9rZShcImFpOm1vZGVsc1wiKSxcbiAgICBhbmFseXplOiAocGF5bG9hZDogdW5rbm93bikgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiYWk6YW5hbHl6ZVwiLCBwYXlsb2FkKSxcbiAgfSxcbiAgZHhmOiB7XG4gICAgbWV0cmljczogKHRleHQ6IHN0cmluZykgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiZHhmOm1ldHJpY3NcIiwgdGV4dCksXG4gIH0sXG4gIGV4cG9ydDoge1xuICAgIHBkZjogKHBheWxvYWQ6IHVua25vd24pID0+IGlwY1JlbmRlcmVyLmludm9rZShcImV4cG9ydDpwZGZcIiwgcGF5bG9hZCksXG4gIH0sXG59O1xuXG5jb250ZXh0QnJpZGdlLmV4cG9zZUluTWFpbldvcmxkKFwiYXBpXCIsIGFwaSk7XG5cbmV4cG9ydCB0eXBlIEFwaSA9IHR5cGVvZiBhcGk7XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLHNCQUEyQztBQUUzQyxJQUFNLE1BQU07QUFBQSxFQUNWLFVBQVU7QUFBQSxJQUNSLEtBQUssTUFBTSw0QkFBWSxPQUFPLGNBQWM7QUFBQSxJQUM1QyxLQUFLLENBQUMsTUFBZSw0QkFBWSxPQUFPLGdCQUFnQixDQUFDO0FBQUEsRUFDM0Q7QUFBQSxFQUNBLFNBQVM7QUFBQSxJQUNQLE1BQU0sTUFBTSw0QkFBWSxPQUFPLGNBQWM7QUFBQSxJQUM3QyxNQUFNLENBQUMsTUFBZSw0QkFBWSxPQUFPLGdCQUFnQixDQUFDO0FBQUEsSUFDMUQsUUFBUSxDQUFDLE1BQWUsNEJBQVksT0FBTyxrQkFBa0IsQ0FBQztBQUFBLElBQzlELFFBQVEsQ0FBQyxPQUFlLDRCQUFZLE9BQU8sa0JBQWtCLEVBQUU7QUFBQSxFQUNqRTtBQUFBLEVBQ0EsSUFBSTtBQUFBLElBQ0YsUUFBUSxNQUFNLDRCQUFZLE9BQU8sV0FBVztBQUFBLElBQzVDLFNBQVMsQ0FBQyxZQUFxQiw0QkFBWSxPQUFPLGNBQWMsT0FBTztBQUFBLEVBQ3pFO0FBQUEsRUFDQSxLQUFLO0FBQUEsSUFDSCxTQUFTLENBQUMsU0FBaUIsNEJBQVksT0FBTyxlQUFlLElBQUk7QUFBQSxFQUNuRTtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ04sS0FBSyxDQUFDLFlBQXFCLDRCQUFZLE9BQU8sY0FBYyxPQUFPO0FBQUEsRUFDckU7QUFDRjtBQUVBLDhCQUFjLGtCQUFrQixPQUFPLEdBQUc7IiwKICAibmFtZXMiOiBbXQp9Cg==
