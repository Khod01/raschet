/// <reference types="vite/client" />
import type { DxfGeometry, DrawingData } from "./core/types";
import type { Calculation, Settings } from "./core/store";
import type { UpdateState } from "./core/update";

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
        models: () => Promise<{ models: { id: string; name: string }[]; error: string | null }>;
        analyze: (payload: { images: string[] }) => Promise<DrawingData>;
      };
      dxf: {
        metrics: (text: string) => Promise<DxfGeometry>;
      };
      export: {
        pdf: (payload: { html: string; suggestedName: string }) => Promise<{ path: string }>;
      };
      updater: {
        state: () => Promise<UpdateState>;
        action: () => Promise<UpdateState>;
        onState: (cb: (s: UpdateState) => void) => () => void;
      };
    };
  }
}

export {};
