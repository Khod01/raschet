import { contextBridge, ipcRenderer } from "electron";

const api = {
  settings: {
    get: () => ipcRenderer.invoke("settings:get"),
    set: (s: unknown) => ipcRenderer.invoke("settings:set", s),
  },
  history: {
    list: () => ipcRenderer.invoke("history:list"),
    save: (c: unknown) => ipcRenderer.invoke("history:save", c),
    update: (c: unknown) => ipcRenderer.invoke("history:update", c),
    delete: (id: string) => ipcRenderer.invoke("history:delete", id),
  },
      ai: {
        models: () => ipcRenderer.invoke("ai:models"),
        analyze: (payload: unknown) => ipcRenderer.invoke("ai:analyze", payload),
      },
  dxf: {
    metrics: (text: string) => ipcRenderer.invoke("dxf:metrics", text),
  },
  export: {
    pdf: (payload: unknown) => ipcRenderer.invoke("export:pdf", payload),
  },
  updater: {
    state: () => ipcRenderer.invoke("updater:state"),
    action: () => ipcRenderer.invoke("updater:action"),
    onState: (cb: (s: unknown) => void) => {
      const listener = (_e: unknown, s: unknown) => cb(s);
      ipcRenderer.on("updater:state", listener);
      return () => {
        ipcRenderer.removeListener("updater:state", listener);
      };
    },
  },
};

contextBridge.exposeInMainWorld("api", api);

export type Api = typeof api;
