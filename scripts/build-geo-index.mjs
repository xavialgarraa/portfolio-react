// Genera src/data/geo/index.json: relación municipio -> comarca -> vegueria
// (por centroide), para poder agregar valores entre niveles en el mapa demo.
import fs from "node:fs";
import { geoCentroid, geoContains } from "d3-geo";
import { feature } from "topojson-client";

const load = (n) => {
  const t = JSON.parse(fs.readFileSync(`src/data/geo/${n}.topo.json`, "utf8"));
  return feature(t, t.objects.obj).features;
};
const com = load("com"), veg = load("veg"), mun = load("mun");

const containing = (pt, feats) => {
  const hit = feats.find((f) => geoContains(f, pt));
  if (hit) return hit.properties.k;
  let best = null, bd = Infinity;
  for (const f of feats) {
    const c = geoCentroid(f);
    const d = (c[0] - pt[0]) ** 2 + (c[1] - pt[1]) ** 2;
    if (d < bd) { bd = d; best = f.properties.k; }
  }
  return best;
};

const munToCom = {}, comToVeg = {};
for (const m of mun) munToCom[m.properties.k] = containing(geoCentroid(m), com);
for (const c of com) comToVeg[c.properties.k] = containing(geoCentroid(c), veg);
const orphans = Object.values(munToCom).filter((v) => !v).length;
fs.writeFileSync("src/data/geo/index.json", JSON.stringify({ munToCom, comToVeg }));
console.log("municipis", mun.length, "orfes", orphans, "comarques", com.length);
