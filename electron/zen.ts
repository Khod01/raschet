import type { DrawingData } from "../src/core/types";

const BASE_URL = "https://opencode.ai/zen/go/v1";
const SESSION_ID = "raschet-app";

function headers(key: string): Record<string, string> {
  return {
    Authorization: `Bearer ${key}`,
    "x-opencode-session": SESSION_ID,
    "Content-Type": "application/json",
  };
}

async function call<T>(url: string, init: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, init);
  } catch {
    throw new Error("Нет подключения к серверу ИИ. Проверьте интернет.");
  }
  if (!res.ok) {
    let detail = "";
    try {
      const body = await res.text();
      detail = body.slice(0, 120);
    } catch {
      /* тело недоступно */
    }
    const hint =
      res.status === 401 || res.status === 403
        ? "Проверьте, что ключ вставлен целиком (начинается с oc_sk_)."
        : "Повторите попытку позже.";
    throw new Error(`Ошибка сервера ИИ (HTTP ${res.status}). ${hint} ${detail}`.trim());
  }
  return (await res.json()) as T;
}

export async function listModels(key: string): Promise<{ id: string; name: string }[]> {
  const data = await call<{ data: { id: string; name?: string }[] }>(`${BASE_URL}/models`, {
    headers: headers(key),
  });
  return (data.data ?? []).map((m) => ({ id: m.id, name: m.name ?? m.id }));
}

/** Строгая валидация ответа ИИ → DrawingData | null */
export function parseDrawingData(raw: string): DrawingData | null {
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) return null;
  let obj: unknown;
  try {
    obj = JSON.parse(match[0]);
  } catch {
    return null;
  }
  if (typeof obj !== "object" || obj === null) return null;
  const o = obj as Record<string, unknown>;
  const bends = typeof o.bends === "number" && o.bends >= 0 ? Math.round(o.bends) : null;
  if (bends === null) return null;
  const welds: { lengthM: number; legMm: number }[] = [];
  if (Array.isArray(o.welds)) {
    for (const w of o.welds as unknown[]) {
      const rec = w as Record<string, unknown> | null;
      if (
        typeof rec === "object" &&
        rec !== null &&
        typeof rec.lengthM === "number" &&
        rec.lengthM > 0 &&
        typeof rec.legMm === "number" &&
        rec.legMm > 0
      ) {
        welds.push({ lengthM: rec.lengthM as number, legMm: rec.legMm as number });
      }
    }
  }
  return { bends, welds };
}

const PROMPT = `Ты — технолог-расчётчик. Перед тобой чертёж детали (PDF).
Найди на чертеже:
1. Линии гиба — количество линий сгиба детали.
2. Сварные швы — для каждого шва: длина в метрах (суммируй одинаковые участки в один шов) и катет шва в мм (обозначается как К3, К4, К5 и т.п. — цифра и есть катет).
Если швов или гибов нет — верни пустой список/ноль.
Ответь СТРОГО одним JSON-объектом без пояснений:
{"bends": <число>, "welds": [{"lengthM": <метры>, "legMm": <мм>}]}
Дробные значения — через точку. Если на чертеже нет данных о катете, используй 4.`;

interface AnalyzeArgs {
  key: string;
  model: string;
  /** data:URL изображений страниц чертежа (PNG/JPEG), готовые в рендерере из PDF */
  images: string[];
}

export async function analyzeDrawing(args: AnalyzeArgs): Promise<DrawingData> {
  const { key, model, images } = args;
  const body = {
    model,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: PROMPT },
          ...images.map((url) => ({ type: "image_url", image_url: { url } })),
        ],
      },
    ],
  };
  const data = await call<{ choices: { message: { content: string } }[] }>(
    `${BASE_URL}/chat/completions`,
    { method: "POST", headers: headers(key), body: JSON.stringify(body), signal: AbortSignal.timeout(120_000) },
  );
  const raw = data.choices?.[0]?.message?.content ?? "";
  const parsed = parseDrawingData(raw);
  if (!parsed) {
    throw new Error("ИИ не смог разобрать чертёж. Введите гибы и швы вручную.");
  }
  return parsed;
}
