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
    models: (key) => import_electron.ipcRenderer.invoke("ai:models", key),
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vZWxlY3Ryb24vcHJlbG9hZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHsgY29udGV4dEJyaWRnZSwgaXBjUmVuZGVyZXIgfSBmcm9tIFwiZWxlY3Ryb25cIjtcblxuY29uc3QgYXBpID0ge1xuICBzZXR0aW5nczoge1xuICAgIGdldDogKCkgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwic2V0dGluZ3M6Z2V0XCIpLFxuICAgIHNldDogKHM6IHVua25vd24pID0+IGlwY1JlbmRlcmVyLmludm9rZShcInNldHRpbmdzOnNldFwiLCBzKSxcbiAgfSxcbiAgaGlzdG9yeToge1xuICAgIGxpc3Q6ICgpID0+IGlwY1JlbmRlcmVyLmludm9rZShcImhpc3Rvcnk6bGlzdFwiKSxcbiAgICBzYXZlOiAoYzogdW5rbm93bikgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiaGlzdG9yeTpzYXZlXCIsIGMpLFxuICAgIHVwZGF0ZTogKGM6IHVua25vd24pID0+IGlwY1JlbmRlcmVyLmludm9rZShcImhpc3Rvcnk6dXBkYXRlXCIsIGMpLFxuICAgIGRlbGV0ZTogKGlkOiBzdHJpbmcpID0+IGlwY1JlbmRlcmVyLmludm9rZShcImhpc3Rvcnk6ZGVsZXRlXCIsIGlkKSxcbiAgfSxcbiAgYWk6IHtcbiAgICBtb2RlbHM6IChrZXk6IHN0cmluZykgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiYWk6bW9kZWxzXCIsIGtleSksXG4gICAgYW5hbHl6ZTogKHBheWxvYWQ6IHVua25vd24pID0+IGlwY1JlbmRlcmVyLmludm9rZShcImFpOmFuYWx5emVcIiwgcGF5bG9hZCksXG4gIH0sXG4gIGR4Zjoge1xuICAgIG1ldHJpY3M6ICh0ZXh0OiBzdHJpbmcpID0+IGlwY1JlbmRlcmVyLmludm9rZShcImR4ZjptZXRyaWNzXCIsIHRleHQpLFxuICB9LFxuICBleHBvcnQ6IHtcbiAgICBwZGY6IChwYXlsb2FkOiB1bmtub3duKSA9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJleHBvcnQ6cGRmXCIsIHBheWxvYWQpLFxuICB9LFxufTtcblxuY29udGV4dEJyaWRnZS5leHBvc2VJbk1haW5Xb3JsZChcImFwaVwiLCBhcGkpO1xuXG5leHBvcnQgdHlwZSBBcGkgPSB0eXBlb2YgYXBpO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxzQkFBMkM7QUFFM0MsSUFBTSxNQUFNO0FBQUEsRUFDVixVQUFVO0FBQUEsSUFDUixLQUFLLE1BQU0sNEJBQVksT0FBTyxjQUFjO0FBQUEsSUFDNUMsS0FBSyxDQUFDLE1BQWUsNEJBQVksT0FBTyxnQkFBZ0IsQ0FBQztBQUFBLEVBQzNEO0FBQUEsRUFDQSxTQUFTO0FBQUEsSUFDUCxNQUFNLE1BQU0sNEJBQVksT0FBTyxjQUFjO0FBQUEsSUFDN0MsTUFBTSxDQUFDLE1BQWUsNEJBQVksT0FBTyxnQkFBZ0IsQ0FBQztBQUFBLElBQzFELFFBQVEsQ0FBQyxNQUFlLDRCQUFZLE9BQU8sa0JBQWtCLENBQUM7QUFBQSxJQUM5RCxRQUFRLENBQUMsT0FBZSw0QkFBWSxPQUFPLGtCQUFrQixFQUFFO0FBQUEsRUFDakU7QUFBQSxFQUNBLElBQUk7QUFBQSxJQUNGLFFBQVEsQ0FBQyxRQUFnQiw0QkFBWSxPQUFPLGFBQWEsR0FBRztBQUFBLElBQzVELFNBQVMsQ0FBQyxZQUFxQiw0QkFBWSxPQUFPLGNBQWMsT0FBTztBQUFBLEVBQ3pFO0FBQUEsRUFDQSxLQUFLO0FBQUEsSUFDSCxTQUFTLENBQUMsU0FBaUIsNEJBQVksT0FBTyxlQUFlLElBQUk7QUFBQSxFQUNuRTtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ04sS0FBSyxDQUFDLFlBQXFCLDRCQUFZLE9BQU8sY0FBYyxPQUFPO0FBQUEsRUFDckU7QUFDRjtBQUVBLDhCQUFjLGtCQUFrQixPQUFPLEdBQUc7IiwKICAibmFtZXMiOiBbXQp9Cg==
