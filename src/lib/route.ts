/**
 * Route geometry, computed at build time:
 *  - the loop from src/data/parcours.gpx (Strava export)
 *  - its surroundings from src/data/parcours-osm.json (scripts/fetch-osm.mjs)
 * Everything is projected to a flat map in metres (fine at this scale), north up.
 */
import gpx from "../data/parcours.gpx?raw";
import osm from "../data/parcours-osm.json";

export type Pt = { lat: number; lon: number; ele: number; d: number };

export const pts: Pt[] = [];
for (const m of gpx.matchAll(/<trkpt lat="([\d.-]+)" lon="([\d.-]+)">\s*<ele>([\d.-]+)<\/ele>/g)) {
  pts.push({ lat: +m[1], lon: +m[2], ele: +m[3], d: 0 });
}

const rad = (x: number) => (x * Math.PI) / 180;
for (let i = 1; i < pts.length; i++) {
  const a = pts[i - 1], b = pts[i];
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  b.d = a.d + 2 * 6371000 * Math.asin(Math.sqrt(h));
}
/** Loop length in metres. */
export const total = pts[pts.length - 1].d;

// Local equirectangular projection centred on the loop
const lat0 = pts.reduce((s, p) => s + p.lat, 0) / pts.length;
const lon0 = pts.reduce((s, p) => s + p.lon, 0) / pts.length;
const kx = 111320 * Math.cos(rad(lat0));
const ky = 110540;
export const mx = (lon: number) => (lon - lon0) * kx;
export const my = (lat: number) => -(lat - lat0) * ky;

export type Feature = { k: string; n?: string; c: number[][][] };
export const features = osm.features as Feature[];

/** Map window in metres: the loop plus a margin, widened/heightened to `aspect` if given. */
export function frame(aspect?: number, pad = 170) {
  const xs = pts.map((p) => mx(p.lon)), ys = pts.map((p) => my(p.lat));
  let x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad;
  let y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
  if (aspect) {
    const w = x1 - x0, h = y1 - y0;
    if (w / h > aspect) {
      const extra = (w / aspect - h) / 2;
      y0 -= extra; y1 += extra;
    } else {
      const extra = (h * aspect - w) / 2;
      x0 -= extra; x1 += extra;
    }
  }
  return { x0, y0, x1, y1 };
}

/** Distance in metres from a projected point to the loop. */
const loopXY = pts.map((p) => [mx(p.lon), my(p.lat)]);
export function distToLoop(x: number, y: number) {
  let best = Infinity;
  for (let i = 1; i < loopXY.length; i++) {
    const [ax, ay] = loopXY[i - 1], [bx, by] = loopXY[i];
    const dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(x - (ax + t * dx), y - (ay + t * dy)));
  }
  return best;
}
