import DxfParser from "dxf-parser";
import type { DxfGeometry } from "./types";

interface Seg {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface Circle {
  cx: number;
  cy: number;
  r: number;
}

const EPS = 1e-6;

function unitsScale(header: Record<string, unknown> | undefined): number {
  const v = header?.["$INSUNITS"] as number | undefined;
  // 0/4/по умолчанию — мм; 1 — дюйм, 2 — фут, 5 — см, 6 — м
  switch (v) {
    case 1:
      return 25.4;
    case 2:
      return 304.8;
    case 5:
      return 10;
    case 6:
      return 1000;
    default:
      return 1;
  }
}

/** Замыкает отрезки в контуры и считает площадь каждого (формула шнурования). */
function chainLoops(segs: Seg[]): { area: number; perimeter: number }[] {
  const remaining = [...segs];
  const loops: { area: number; perimeter: number }[] = [];

  while (remaining.length > 0) {
    const loop: Seg[] = [remaining.pop()!];
    let closed = false;
    while (!closed && remaining.length > 0) {
      const tail = loop[loop.length - 1].x2;
      const tailY = loop[loop.length - 1].y2;
      let idx = remaining.findIndex(
        (s) =>
          (Math.abs(s.x1 - tail) < EPS && Math.abs(s.y1 - tailY) < EPS) ||
          (Math.abs(s.x2 - tail) < EPS && Math.abs(s.y2 - tailY) < EPS),
      );
      if (idx === -1) break;
      const seg = remaining.splice(idx, 1)[0];
      if (Math.abs(seg.x2 - tail) < EPS && Math.abs(seg.y2 - tailY) < EPS) {
        loop.push({ x1: seg.x2, y1: seg.y2, x2: seg.x1, y2: seg.y1 });
      } else {
        loop.push(seg);
      }
      const head = loop[0].x1;
      const headY = loop[0].y1;
      const last = loop[loop.length - 1];
      if (Math.abs(last.x2 - head) < EPS && Math.abs(last.y2 - headY) < EPS) closed = true;
    }
    if (!closed) continue; // незамкнутые пути не образуют деталь

    let area = 0;
    let perimeter = 0;
    for (const s of loop) {
      area += s.x1 * s.y2 - s.x2 * s.y1;
      perimeter += Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
    }
    loops.push({ area: Math.abs(area) / 2, perimeter });
  }
  return loops;
}

export function analyzeDxf(text: string): DxfGeometry {
  const parser = new DxfParser();
  let parsed: { entities?: unknown[]; header?: Record<string, unknown> };
  try {
    parsed = parser.parseSync(text) as typeof parsed;
  } catch {
    throw new Error("Не удалось прочитать DXF-файл");
  }
  const scale = unitsScale(parsed?.header);

  const segs: Seg[] = [];
  const circles: Circle[] = [];
  const previewSegs: number[][] = [];
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let cutM = 0;

  const track = (x: number, y: number) => {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  };

  for (const e of (parsed?.entities ?? []) as Record<string, never>[]) {
    const type = e.type as string;
    if (type === "LINE") {
      const v = e as unknown as { vertices: { x: number; y: number }[] };
      const [a, b] = v.vertices ?? [];
      if (!a || !b) continue;
      segs.push({ x1: a.x * scale, y1: a.y * scale, x2: b.x * scale, y2: b.y * scale });
      track(a.x * scale, a.y * scale);
      track(b.x * scale, b.y * scale);
      previewSegs.push([a.x * scale, a.y * scale, b.x * scale, b.y * scale]);
      cutM += Math.hypot((b.x - a.x) * scale, (b.y - a.y) * scale) / 1000;
    } else if (type === "CIRCLE") {
      const c = e as unknown as { center: { x: number; y: number }; radius: number };
      if (!c?.center || c.radius == null) continue;
      const r = c.radius * scale;
      circles.push({ cx: c.center.x * scale, cy: c.center.y * scale, r });
      track(c.center.x * scale - r, c.center.y * scale - r);
      track(c.center.x * scale + r, c.center.y * scale + r);
      cutM += (2 * Math.PI * r) / 1000;
    } else if (type === "LWPOLYLINE" || type === "POLYLINE") {
      const v = e as unknown as { vertices: { x: number; y: number }[]; shape?: boolean; closed?: boolean };
      const pts = (v.vertices ?? []).map((p) => ({ x: p.x * scale, y: p.y * scale }));
      if (pts.length < 2) continue;
      const closedFlag = type === "LWPOLYLINE" ? Boolean(v.shape) : Boolean(v.closed);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const isClosing = i === pts.length - 1;
        if (isClosing && !closedFlag) break;
        const b = pts[(i + 1) % pts.length];
        segs.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
        previewSegs.push([a.x, a.y, b.x, b.y]);
        track(a.x, a.y);
        track(b.x, b.y);
        cutM += Math.hypot(b.x - a.x, b.y - a.y) / 1000;
      }
    } else if (type === "ARC") {
      const c = e as unknown as {
        center: { x: number; y: number };
        radius: number;
        startAngle?: number;
        endAngle?: number;
        angleLength?: number;
      };
      if (!c?.center || c.radius == null) continue;
      const r = c.radius * scale;
      const a0 = c.startAngle ?? 0;
      const sweep =
        c.angleLength != null && c.angleLength > 0
          ? c.angleLength
          : (c.endAngle ?? 0) - a0 + ((c.endAngle ?? 0) <= a0 ? 2 * Math.PI : 0);
      cutM += (r * sweep) / 1000;
      // дуга аппроксимируется хордами — для площади, замыкания контура и предпросмотра
      const steps = Math.max(6, Math.ceil((sweep / (2 * Math.PI)) * 32));
      let prev = { x: c.center.x * scale + r * Math.cos(a0), y: c.center.y * scale + r * Math.sin(a0) };
      track(prev.x, prev.y);
      for (let i = 1; i <= steps; i++) {
        const ang = a0 + (sweep * i) / steps;
        const pt = { x: c.center.x * scale + r * Math.cos(ang), y: c.center.y * scale + r * Math.sin(ang) };
        segs.push({ x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y });
        previewSegs.push([prev.x, prev.y, pt.x, pt.y]);
        track(pt.x, pt.y);
        prev = pt;
      }
    } else if (type === "ELLIPSE") {
      const c = e as unknown as {
        center: { x: number; y: number };
        majorAxisEndPoint: { x: number; y: number };
        axisRatio?: number;
        startAngleDegrees?: number;
        endAngleDegrees?: number;
      };
      if (!c?.center || !c.majorAxisEndPoint) continue;
      const rx = Math.hypot(c.majorAxisEndPoint.x, c.majorAxisEndPoint.y) * scale;
      const ry = rx * (c.axisRatio ?? 1);
      const rot = Math.atan2(c.majorAxisEndPoint.y, c.majorAxisEndPoint.x);
      const a0 = c.startAngleDegrees ?? 0;
      const a1 = c.endAngleDegrees ?? 2 * Math.PI;
      let prev: { x: number; y: number } | null = null;
      for (let i = 0; i <= 48; i++) {
        const t = a0 + ((a1 - a0) * i) / 48;
        const ex = rx * Math.cos(t);
        const ey = ry * Math.sin(t);
        const pt = {
          x: c.center.x * scale + ex * Math.cos(rot) - ey * Math.sin(rot),
          y: c.center.y * scale + ex * Math.sin(rot) + ey * Math.cos(rot),
        };
        track(pt.x, pt.y);
        if (prev) {
          segs.push({ x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y });
          previewSegs.push([prev.x, prev.y, pt.x, pt.y]);
          cutM += Math.hypot(pt.x - prev.x, pt.y - prev.y) / 1000;
        }
        prev = pt;
      }
    } else if (type === "SPLINE") {
      // аппроксимация по опорным точкам — близко к реальному контуру реза
      const v = e as unknown as { controlPoints: { x: number; y: number }[]; closed?: boolean };
      const pts = (v.controlPoints ?? []).map((p) => ({ x: p.x * scale, y: p.y * scale }));
      if (pts.length < 2) continue;
      if (v.closed && pts.length > 2) pts.push(pts[0]);
      let prev: { x: number; y: number } | null = null;
      for (const pt of pts) {
        track(pt.x, pt.y);
        if (prev) {
          segs.push({ x1: prev.x, y1: prev.y, x2: pt.x, y2: pt.y });
          previewSegs.push([prev.x, prev.y, pt.x, pt.y]);
          cutM += Math.hypot(pt.x - prev.x, pt.y - prev.y) / 1000;
        }
        prev = pt;
      }
    }
  }

  const loops = chainLoops(segs);
  const w = maxX > minX ? maxX - minX : 0;
  const h = maxY > minY ? maxY - minY : 0;

  // Внешний контур — наибольшая по площади петля; остальные петли и окружности — отверстия
  let outerArea = 0;
  let holesArea = 0;
  for (const l of loops) {
    if (l.area > outerArea) {
      holesArea += outerArea;
      outerArea = l.area;
    } else {
      holesArea += l.area;
    }
  }
  const holeLimit = Math.min(w, h) / 2 || Infinity;
  const holesByD = new Map<number, number>();
  for (const c of circles) {
    cutM += 0; // длина окружности уже учтена при разборе сущностей
    if (c.r * 2 < holeLimit) {
      holesArea += Math.PI * c.r ** 2;
      const d = round1(c.r * 2);
      holesByD.set(d, (holesByD.get(d) ?? 0) + 1);
    }
  }
  const holes = [...holesByD.entries()].map(([d, n]) => ({ d, n }));

  return {
    cutLengthM: round4(cutM),
    holes,
    areaM2: round9(outerArea / 1e6),
    holesAreaM2: round9(holesArea / 1e6),
    boundsMm: { w: round1(w), h: round1(h) },
    preview: {
      segs: previewSegs,
      circles: circles.map((c) => [c.cx, c.cy, c.r]),
    },
  };
}

const round4 = (x: number) => Math.round(x * 10000) / 10000;
const round9 = (x: number) => Math.round(x * 1e9) / 1e9;
const round1 = (x: number) => Math.round(x * 10) / 10;
