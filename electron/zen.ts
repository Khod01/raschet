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

async function call<T>(url: string, init: RequestInit, retries = 1): Promise<T> {
  let res: Response;
  for (let attempt = 0; ; attempt++) {
    try {
      res = await fetch(url, init);
      break;
    } catch (err) {
      const e = err as Error;
      if (e.name === "TimeoutError" || e.name === "AbortError") {
        throw new Error("Не дождались ответа ИИ (таймаут 2 мин). Попробуйте ещё раз.");
      }
      if (attempt < retries) continue; // разовый сетевой сбой — повторяем
      throw new Error("Нет подключения к серверу ИИ. Проверьте интернет.");
    }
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

const PROMPT = `Ты — опытный технолог-расчётчик. Перед тобой чертёж детали из листового металла (возможно, сборочный чертёж с развёрткой и сечением). Найди на нём:

1. ЛИНИИ ГИБА — сколько раз деталь согнута:
   • На развёртке (плоская заготовка) линии гиба — прямые параллельные линии через деталь, часто со штриховой осевой.
   • В сечении/разрезе изогнутой детали каждый поворот контура с радиусом (R5,5, R2 и т.п.) — это ОДИН гиб.
   • Изогнутый П- или Ш-образный профиль = 2 гиба. Уголок Г-образный = 1 гиб.
   Считай аккуратно по всем видам чертежа.

2. СВАРНЫЕ ШВЫ — для каждого шва длина в метрах и катет в мм:
   • Обозначения на чертеже: Т1/Т3/У4 с выноской, «№1», «Сварные швы по ГОСТ 14771-76».
   • Катет — цифра после «К» (К3, К4, К5) или текстом «катет 4». Если катет нигде не указан — прими 4.
   • Длину шва бери из размеров или по длине кромки.

Ответь СТРОГО одним JSON-объектом без пояснений:
{"bends": <число>, "welds": [{"lengthM": <метры>, "legMm": <мм>}]}
Дробные значения — через точку. Если швов нет — пустой список; если деталь плоская без гибов — bends: 0.`;

function chatBody(model: string, images: string[], retryNote: string) {
  return {
    model,
    temperature: 0,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: PROMPT + retryNote },
          ...images.map((url) => ({ type: "image_url", image_url: { url } })),
        ],
      },
    ],
  };
}

interface AnalyzeArgs {
  key: string;
  model: string;
  /** data:URL изображений страниц чертежа (PNG/JPEG), готовые в рендерере из PDF */
  images: string[];
}

export async function analyzeDrawing(args: AnalyzeArgs): Promise<DrawingData> {
  const { key, model, images } = args;
  const ask = (retryNote = "") =>
    call<{ choices: { message: { content: string } }[] }>(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: headers(key),
      body: JSON.stringify(chatBody(model, images, retryNote)),
      signal: AbortSignal.timeout(120_000),
    });

  const read = (data: { choices: { message: { content: string } }[] }) => {
    const raw = data.choices?.[0]?.message?.content ?? "";
    return parseDrawingData(raw);
  };

  let parsed = read(await ask());
  // переспрос при пустом результате: модель могла пропустить гибы/швы
  if (parsed && parsed.bends === 0 && parsed.welds.length === 0) {
    parsed = read(await ask("\n\nВНИМАНИЕ: перепроверь чертёж ещё раз. Плоская деталь без единого гиба и без швов — редкость. Ищи линии гиба на развёртке и в сечении."));
  }
  if (!parsed) {
    throw new Error("ИИ не смог разобрать чертёж. Введите гибы и швы вручную.");
  }
  return parsed;
}
