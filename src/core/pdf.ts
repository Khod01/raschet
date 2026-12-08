import * as pdfjs from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const MAX_PAGES = 4;
const SCALE = 2;

/** Рендерит страницы PDF в data:URL изображений для ИИ */
export async function renderPdfToImages(buf: ArrayBuffer): Promise<string[]> {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buf) }).promise;
  const count = Math.min(doc.numPages, MAX_PAGES);
  const images: string[] = [];
  for (let i = 1; i <= count; i++) {
    const page = await doc.getPage(i);
    const viewport = page.getViewport({ scale: SCALE });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext("2d")!;
    await page.render({ canvasContext: ctx, viewport } as never).promise;
    images.push(canvas.toDataURL("image/png"));
  }
  await doc.destroy();
  return images;
}
