/// <reference types="vite/client" />
import type { DxfGeometry, DrawingData } from "./core/types";
import type { Calculation, Settings } from "./core/store";

declare global {
  interface Window {
    api: {
      settings: {
        get: () => Promise<Settings>;
        set: (s: Settings) => Promise<boolean>;
      };
      history: {
        list: () => Promise<Calculation[]>;
        save: (c: Calculation) => Promise<boolean>;
        update: (c: Calculation) => Promise<boolean>;
        delete: (id: string) => Promise<boolean>;
      };
      ai: {
        models: (key: string) => Promise<{ models: { id: string; name: string }[]; error: string | null }>;
        analyze: (payload: { pdfBase64: string; filename?: string }) => Promise<DrawingData>;
      };
      dxf: {
        metrics: (text: string) => Promise<DxfGeometry>;
      };
      export: {
        pdf: (payload: { html: string; suggestedName: string }) => Promise<{ path: string }>;
      };
    };
  }
}

export {};
