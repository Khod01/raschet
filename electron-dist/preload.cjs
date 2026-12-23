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
  },
  updater: {
    state: () => import_electron.ipcRenderer.invoke("updater:state"),
    action: () => import_electron.ipcRenderer.invoke("updater:action"),
    onState: (cb) => {
      const listener = (_e, s) => cb(s);
      import_electron.ipcRenderer.on("updater:state", listener);
      return () => {
        import_electron.ipcRenderer.removeListener("updater:state", listener);
      };
    }
  }
};
import_electron.contextBridge.exposeInMainWorld("api", api);
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vZWxlY3Ryb24vcHJlbG9hZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHsgY29udGV4dEJyaWRnZSwgaXBjUmVuZGVyZXIgfSBmcm9tIFwiZWxlY3Ryb25cIjtcblxuY29uc3QgYXBpID0ge1xuICBzZXR0aW5nczoge1xuICAgIGdldDogKCkgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwic2V0dGluZ3M6Z2V0XCIpLFxuICAgIHNldDogKHM6IHVua25vd24pID0+IGlwY1JlbmRlcmVyLmludm9rZShcInNldHRpbmdzOnNldFwiLCBzKSxcbiAgfSxcbiAgaGlzdG9yeToge1xuICAgIGxpc3Q6ICgpID0+IGlwY1JlbmRlcmVyLmludm9rZShcImhpc3Rvcnk6bGlzdFwiKSxcbiAgICBzYXZlOiAoYzogdW5rbm93bikgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiaGlzdG9yeTpzYXZlXCIsIGMpLFxuICAgIHVwZGF0ZTogKGM6IHVua25vd24pID0+IGlwY1JlbmRlcmVyLmludm9rZShcImhpc3Rvcnk6dXBkYXRlXCIsIGMpLFxuICAgIGRlbGV0ZTogKGlkOiBzdHJpbmcpID0+IGlwY1JlbmRlcmVyLmludm9rZShcImhpc3Rvcnk6ZGVsZXRlXCIsIGlkKSxcbiAgfSxcbiAgICAgIGFpOiB7XG4gICAgICAgIG1vZGVsczogKCkgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiYWk6bW9kZWxzXCIpLFxuICAgICAgICBhbmFseXplOiAocGF5bG9hZDogdW5rbm93bikgPT4gaXBjUmVuZGVyZXIuaW52b2tlKFwiYWk6YW5hbHl6ZVwiLCBwYXlsb2FkKSxcbiAgICAgIH0sXG4gIGR4Zjoge1xuICAgIG1ldHJpY3M6ICh0ZXh0OiBzdHJpbmcpID0+IGlwY1JlbmRlcmVyLmludm9rZShcImR4ZjptZXRyaWNzXCIsIHRleHQpLFxuICB9LFxuICBleHBvcnQ6IHtcbiAgICBwZGY6IChwYXlsb2FkOiB1bmtub3duKSA9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJleHBvcnQ6cGRmXCIsIHBheWxvYWQpLFxuICB9LFxuICB1cGRhdGVyOiB7XG4gICAgc3RhdGU6ICgpID0+IGlwY1JlbmRlcmVyLmludm9rZShcInVwZGF0ZXI6c3RhdGVcIiksXG4gICAgYWN0aW9uOiAoKSA9PiBpcGNSZW5kZXJlci5pbnZva2UoXCJ1cGRhdGVyOmFjdGlvblwiKSxcbiAgICBvblN0YXRlOiAoY2I6IChzOiB1bmtub3duKSA9PiB2b2lkKSA9PiB7XG4gICAgICBjb25zdCBsaXN0ZW5lciA9IChfZTogdW5rbm93biwgczogdW5rbm93bikgPT4gY2Iocyk7XG4gICAgICBpcGNSZW5kZXJlci5vbihcInVwZGF0ZXI6c3RhdGVcIiwgbGlzdGVuZXIpO1xuICAgICAgcmV0dXJuICgpID0+IHtcbiAgICAgICAgaXBjUmVuZGVyZXIucmVtb3ZlTGlzdGVuZXIoXCJ1cGRhdGVyOnN0YXRlXCIsIGxpc3RlbmVyKTtcbiAgICAgIH07XG4gICAgfSxcbiAgfSxcbn07XG5cbmNvbnRleHRCcmlkZ2UuZXhwb3NlSW5NYWluV29ybGQoXCJhcGlcIiwgYXBpKTtcblxuZXhwb3J0IHR5cGUgQXBpID0gdHlwZW9mIGFwaTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsc0JBQTJDO0FBRTNDLElBQU0sTUFBTTtBQUFBLEVBQ1YsVUFBVTtBQUFBLElBQ1IsS0FBSyxNQUFNLDRCQUFZLE9BQU8sY0FBYztBQUFBLElBQzVDLEtBQUssQ0FBQyxNQUFlLDRCQUFZLE9BQU8sZ0JBQWdCLENBQUM7QUFBQSxFQUMzRDtBQUFBLEVBQ0EsU0FBUztBQUFBLElBQ1AsTUFBTSxNQUFNLDRCQUFZLE9BQU8sY0FBYztBQUFBLElBQzdDLE1BQU0sQ0FBQyxNQUFlLDRCQUFZLE9BQU8sZ0JBQWdCLENBQUM7QUFBQSxJQUMxRCxRQUFRLENBQUMsTUFBZSw0QkFBWSxPQUFPLGtCQUFrQixDQUFDO0FBQUEsSUFDOUQsUUFBUSxDQUFDLE9BQWUsNEJBQVksT0FBTyxrQkFBa0IsRUFBRTtBQUFBLEVBQ2pFO0FBQUEsRUFDSSxJQUFJO0FBQUEsSUFDRixRQUFRLE1BQU0sNEJBQVksT0FBTyxXQUFXO0FBQUEsSUFDNUMsU0FBUyxDQUFDLFlBQXFCLDRCQUFZLE9BQU8sY0FBYyxPQUFPO0FBQUEsRUFDekU7QUFBQSxFQUNKLEtBQUs7QUFBQSxJQUNILFNBQVMsQ0FBQyxTQUFpQiw0QkFBWSxPQUFPLGVBQWUsSUFBSTtBQUFBLEVBQ25FO0FBQUEsRUFDQSxRQUFRO0FBQUEsSUFDTixLQUFLLENBQUMsWUFBcUIsNEJBQVksT0FBTyxjQUFjLE9BQU87QUFBQSxFQUNyRTtBQUFBLEVBQ0EsU0FBUztBQUFBLElBQ1AsT0FBTyxNQUFNLDRCQUFZLE9BQU8sZUFBZTtBQUFBLElBQy9DLFFBQVEsTUFBTSw0QkFBWSxPQUFPLGdCQUFnQjtBQUFBLElBQ2pELFNBQVMsQ0FBQyxPQUE2QjtBQUNyQyxZQUFNLFdBQVcsQ0FBQyxJQUFhLE1BQWUsR0FBRyxDQUFDO0FBQ2xELGtDQUFZLEdBQUcsaUJBQWlCLFFBQVE7QUFDeEMsYUFBTyxNQUFNO0FBQ1gsb0NBQVksZUFBZSxpQkFBaUIsUUFBUTtBQUFBLE1BQ3REO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFDRjtBQUVBLDhCQUFjLGtCQUFrQixPQUFPLEdBQUc7IiwKICAibmFtZXMiOiBbXQp9Cg==
