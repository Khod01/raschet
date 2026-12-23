/** Состояние автообновления, общее для main-процесса и интерфейса */
export type UpdateStatus = "idle" | "available" | "downloading" | "downloaded";

export interface UpdateState {
  status: UpdateStatus;
  /** текущая версия приложения */
  currentVersion: string;
  /** версия, доступная в релизе GitHub */
  version?: string;
  /** прогресс загрузки 0–100 */
  percent?: number;
  /** auto — установщик сам скачает и перезапустит; manual — портативная версия, открываем страницу релиза */
  mode: "auto" | "manual";
  url?: string;
  error?: string;
}

/** Сравнивает версии «1.2.3» / «v1.2.3»: true, если candidate новее current */
export function isNewerVersion(candidate: string, current: string): boolean {
  const parse = (v: string): number[] =>
    v
      .trim()
      .replace(/^v/i, "")
      .split("-")[0]
      .split(".")
      .map((x) => parseInt(x, 10) || 0);
  const a = parse(candidate);
  const b = parse(current);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i] ?? 0;
    const y = b[i] ?? 0;
    if (x !== y) return x > y;
  }
  return false;
}
