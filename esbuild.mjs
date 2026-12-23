import * as esbuild from "esbuild";

await Promise.all([
  esbuild.build({
    entryPoints: ["electron/main.ts"],
    outfile: "electron-dist/main.cjs",
    bundle: true,
    platform: "node",
    format: "cjs",
    external: ["electron", "better-sqlite3", "electron-updater"],
    sourcemap: "inline",
  }),
  esbuild.build({
    entryPoints: ["electron/preload.ts"],
    outfile: "electron-dist/preload.cjs",
    bundle: true,
    platform: "node",
    format: "cjs",
    external: ["electron"],
    sourcemap: "inline",
  }),
]);

console.log("electron build ok");
