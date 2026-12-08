/// <reference types="vite/client" />

declare global {
  interface Window {
    api: {
      settings: {
        get: () => Promise<unknown>;
        set: (s: unknown) => Promise<unknown>;
      };
      history: {
        list: () => Promise<unknown[]>;
        save: (c: unknown) => Promise<unknown>;
        update: (c: unknown) => Promise<unknown>;
        delete: (id: string) => Promise<unknown>;
      };
      ai: {
        models: () => Promise<{ id: string; name: string }[]>;
        analyze: (payload: unknown) => Promise<unknown>;
      };
      dxf: {
        metrics: (text: string) => Promise<unknown>;
      };
      export: {
        pdf: (payload: unknown) => Promise<unknown>;
      };
    };
  }
}

export {};
