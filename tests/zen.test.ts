import { describe, it, expect, vi, afterEach } from "vitest";
import { listModels, analyzeDrawing, parseDrawingData } from "../electron/zen";

const fetchJson = (body: unknown, status = 200) =>
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify(body), { status })),
  );

afterEach(() => vi.unstubAllGlobals());

describe("listModels", () => {
  it("возвращает список моделей из /models", async () => {
    fetchJson({ data: [{ id: "subq-savant-1.4-free", name: "SubQ Savant 1.4 Free" }] });
    const models = await listModels("oc_sk_test");
    expect(models).toEqual([{ id: "subq-savant-1.4-free", name: "SubQ Savant 1.4 Free" }]);
    const [, init] = (globalThis.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(init.headers.Authorization).toBe("Bearer oc_sk_test");
    expect(init.headers["x-opencode-session"]).toBeTruthy();
  });

  it("401 — понятная ошибка про ключ", async () => {
    fetchJson({ error: "bad key" }, 401);
    await expect(listModels("oc_sk_bad")).rejects.toThrow("ключ");
  });
});

describe("parseDrawingData", () => {
  it("валидный JSON → DrawingData", () => {
    expect(parseDrawingData('{"bends":2,"welds":[{"lengthM":0.4,"legMm":4}]}')).toEqual({
      bends: 2,
      welds: [{ lengthM: 0.4, legMm: 4 }],
    });
  });
  it("мусор → null", () => {
    expect(parseDrawingData("не json")).toBeNull();
    expect(parseDrawingData('{"bends":"много"}')).toBeNull();
  });
});

describe("analyzeDrawing", () => {
  it("POST /chat/completions с изображениями страниц и разбором ответа", async () => {
    fetchJson({
      choices: [
        { message: { content: '```json\n{"bends":3,"welds":[{"lengthM":0.2,"legMm":3}]}\n```' } },
      ],
    });
    const data = await analyzeDrawing({
      key: "k",
      model: "subq-savant-1.4-free",
      images: ["data:image/png;base64,AAAA"],
    });
    expect(data).toEqual({ bends: 3, welds: [{ lengthM: 0.2, legMm: 3 }] });
    const [url, init] = (globalThis.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(url).toContain("/chat/completions");
    expect(init.body).toContain("AAAA");
    expect(init.body).toContain("subq-savant-1.4-free");
  });

  it("сеть недоступна — понятное сообщение", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("ECONNREFUSED"); }));
    await expect(
      analyzeDrawing({ key: "k", model: "m", images: ["data:image/png;base64,AAAA"] }),
    ).rejects.toThrow("подключени");
  });

  it("ИИ вернул мусор — понятное сообщение", async () => {
    fetchJson({ choices: [{ message: { content: "не могу разобрать чертёж" } }] });
    await expect(
      analyzeDrawing({ key: "k", model: "m", images: ["data:image/png;base64,AAAA"] }),
    ).rejects.toThrow("ИИ");
  });
});
