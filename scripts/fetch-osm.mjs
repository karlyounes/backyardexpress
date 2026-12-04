// Downloads the OpenStreetMap features around the loop (streets, paths, forest,
// water, railway, buildings) and saves a compact copy to src/data/parcours-osm.json.
// The site is built from that file only: nothing is fetched at build time or in the browser.
//
// Run again after changing src/data/parcours.gpx:   node scripts/fetch-osm.mjs
// Data © OpenStreetMap contributors, ODbL (credited on the map).
import fs from "node:fs";

const ENDPOINTS = [
  "https://overpass.osm.ch/api/interpreter", // Swiss mirror
  "https://overpass-api.de/api/interpreter",
];

const gpx = fs.readFileSync("src/data/parcours.gpx", "utf8");
const pts = [...gpx.matchAll(/lat="([\d.-]+)" lon="([\d.-]+)"/g)].map((m) => [+m[1], +m[2]]);
const lats = pts.map((p) => p[0]);
const lons = pts.map((p) => p[1]);
const cLat = (Math.min(...lats) + Math.max(...lats)) / 2;
// Tall enough for a 16:10 frame around the whole loop, plus a margin
const bbox = [
  cLat - 0.0078,
  Math.min(...lons) - 0.004,
  cLat + 0.0078,
  Math.max(...lons) + 0.004,
].map((n) => n.toFixed(5));
const b = bbox.join(",");

const query = `[out:json][timeout:120];
(
  way["highway"](${b});
  way["railway"="rail"](${b});
  way["waterway"~"river|stream"](${b});
  nwr["natural"~"^(wood|water)$"](${b});
  nwr["landuse"~"^(forest|meadow|grass|farmland|residential|orchard|vineyard)$"](${b});
  way["building"](${b});
  way["name"="Gymnase de Bussigny"](${b});
);
out geom;`;

let data;
for (const url of ENDPOINTS) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "User-Agent": "static-site-build/1.0", "Content-Type": "application/x-www-form-urlencoded" },
      body: "data=" + encodeURIComponent(query),
    });
    const text = await res.text();
    if (res.ok && text.trimStart().startsWith("{")) {
      data = JSON.parse(text);
      console.log(`OK from ${url}: ${data.elements.length} elements`);
      break;
    }
    console.warn(`${url}: HTTP ${res.status}, skipping`);
  } catch (e) {
    console.warn(`${url}: ${e.message}, skipping`);
  }
}
if (!data) throw new Error("No Overpass endpoint answered; try again later.");

const r5 = (n) => Math.round(n * 1e5) / 1e5;
const line = (geom) => geom.map((g) => [r5(g.lat), r5(g.lon)]);

// Join the outer/inner member ways of a multipolygon into closed rings
function rings(members) {
  const parts = members.filter((m) => m.type === "way" && m.geometry).map((m) => line(m.geometry));
  const out = [];
  const same = (a, b) => a[0] === b[0] && a[1] === b[1];
  while (parts.length) {
    let ring = parts.shift();
    let grew = true;
    while (!same(ring[0], ring[ring.length - 1]) && grew) {
      grew = false;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const end = ring[ring.length - 1];
        if (same(end, p[0])) ring = ring.concat(p.slice(1));
        else if (same(end, p[p.length - 1])) ring = ring.concat(p.slice(0, -1).reverse());
        else continue;
        parts.splice(i, 1);
        grew = true;
        break;
      }
    }
    out.push(ring);
  }
  return out;
}

function kindOf(t) {
  if (t.name === "Gymnase de Bussigny") return "gymnase";
  if (t.building) return "building";
  if (t.landuse === "forest" || t.natural === "wood") return "forest";
  if (t.natural === "water") return "water";
  if (t.landuse === "residential") return "residential";
  if (t.landuse) return "field";
  if (t.waterway) return "river";
  if (t.railway) return "rail";
  const h = t.highway;
  if (!h || h === "platform" || h === "proposed" || h === "construction") return null;
  if (/^motorway/.test(h) || /^trunk/.test(h)) return "motorway";
  if (/^(primary|secondary|tertiary)/.test(h)) return "major";
  if (/^(residential|unclassified|living_street|service|pedestrian)$/.test(h)) return "minor";
  return "path"; // track, path, footway, cycleway, steps, bridleway
}

const features = [];
for (const e of data.elements) {
  const t = e.tags || {};
  const k = kindOf(t);
  if (!k) continue;
  const f = { k };
  if (t.name && (k === "major" || k === "minor" || k === "path" || k === "river")) f.n = t.name;
  if (e.type === "way" && e.geometry) f.c = [line(e.geometry)];
  else if (e.type === "relation" && e.members) f.c = rings(e.members);
  else continue;
  features.push(f);
}

const out = {
  source: "© OpenStreetMap contributors, ODbL — fetched by scripts/fetch-osm.mjs",
  bbox: bbox.map(Number),
  features,
};
fs.writeFileSync("src/data/parcours-osm.json", JSON.stringify(out));
const counts = {};
for (const f of features) counts[f.k] = (counts[f.k] || 0) + 1;
console.log(counts, `${(JSON.stringify(out).length / 1024).toFixed(0)} KB`);
