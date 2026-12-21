// Genera las portadas (SVG, datos ficticios) de los proyectos de SDG.
import fs from "node:fs";
import { geoMercator, geoPath, geoCentroid } from "d3-geo";
import { feature } from "topojson-client";

const OUT = "src/assets/projects/sdg";
const W = 800, H = 500;
const svg = (body, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${bg}"/>${body}</svg>`;

// ---- mapa ----
{
  const t = JSON.parse(fs.readFileSync("src/data/geo/prov.topo.json", "utf8"));
  const fc = feature(t, t.objects.obj);
  const proj = geoMercator().fitExtent([[60, 30], [W - 60, H - 30]], fc);
  const path = geoPath(proj);
  const fills = { "08": "#7d8fa9", "17": "#b8c3d3", "25": "#a9b6ca", "43": "#b8c3d3" };
  const pct = { "08": 47, "17": 17, "25": 21, "43": 16 };
  const rad = { "08": 44, "17": 28, "25": 31, "43": 28 };
  let b = "";
  for (const f of fc.features) b += `<path d="${path(f)}" fill="${fills[f.properties.k] || "#b8c3d3"}" stroke="#fff" stroke-width="2"/>`;
  for (const f of fc.features) {
    const [x, y] = proj(geoCentroid(f)), k = f.properties.k, r = rad[k] || 26;
    b += `<circle cx="${x}" cy="${y}" r="${r + 9}" fill="#8c2b2b" opacity=".32"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5a0000"/>` +
      `<text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${r > 35 ? 22 : 16}" font-weight="700" font-style="italic" fill="#fff">${pct[k]}%</text>`;
  }
  fs.writeFileSync(`${OUT}/map-cover.svg`, svg(b, "#ffffff"));
}

// ---- dashboard ----
{
  const a = "#0F766E";
  let b = `<rect x="0" y="0" width="${W}" height="54" fill="#fff"/><line x1="0" x2="${W}" y1="54" y2="54" stroke="#E5E7EB"/>` +
    `<rect x="28" y="18" width="190" height="14" rx="3" fill="#1F2937"/><rect x="28" y="37" width="120" height="7" rx="3" fill="#9CA3AF"/>`;
  [0, 1, 2, 3].forEach((i) => (b += `<rect x="${[420, 500, 570, 650][i]}" y="${i === 3 ? 20 : 22}" width="${[56, 52, 54, 60][i]}" height="12" rx="3" fill="${i === 3 ? a : "#D1D5DB"}"/>`));
  b += `<rect x="662" y="48" width="70" height="6" fill="${a}"/>`;
  [0, 1, 2, 3, 4].forEach((i) => {
    const x = 28 + i * 148;
    b += `<rect x="${x}" y="76" width="136" height="64" rx="8" fill="#fff" stroke="#E5E7EB"/><rect x="${x + 28}" y="88" width="80" height="8" rx="3" fill="#9CA3AF"/><rect x="${x + 36}" y="108" width="${[60, 74, 54, 80, 66][i]}" height="20" rx="4" fill="#111827"/>`;
  });
  // barras
  b += `<rect x="28" y="158" width="236" height="316" rx="8" fill="#fff" stroke="#E5E7EB"/>`;
  [60, 100, 150, 230, 250, 236].forEach((h, i) => (b += `<rect x="${48 + i * 36}" y="${440 - h}" width="24" height="${h}" fill="${a}" opacity="${0.5 + i * 0.09}"/>`));
  // línea
  b += `<rect x="282" y="158" width="236" height="316" rx="8" fill="#fff" stroke="#E5E7EB"/><polyline fill="none" stroke="${a}" stroke-width="4" points="300,400 350,370 400,250 450,310 500,280"/>`;
  [[300, 400], [350, 370], [400, 250], [450, 310], [500, 280]].forEach(([x, y]) => (b += `<circle cx="${x}" cy="${y}" r="6" fill="${a}"/>`));
  b += `<line x1="296" x2="506" y1="330" y2="330" stroke="#9CA3AF" stroke-dasharray="6 5"/>`;
  // columnas con signo
  b += `<rect x="536" y="158" width="236" height="316" rx="8" fill="#fff" stroke="#E5E7EB"/><line x1="552" x2="756" y1="320" y2="320" stroke="#9CA3AF"/>`;
  [[-40, 0], [120, 1], [-60, 2], [50, 3], [-90, 4]].forEach(([h, i]) => (b += `<rect x="${566 + i * 38}" y="${h > 0 ? 320 - h : 320}" width="24" height="${Math.abs(h)}" fill="${a}"/>`));
  fs.writeFileSync(`${OUT}/dashboard-cover.svg`, svg(b, "#E5E7EB"));
}

// ---- monitorización ----
{
  const rows = [["PL_APP_A_DAILY", "OK", "#10b981"], ["PL_APP_B_DAILY", "LENTO", "#f59e0b"], ["PL_APP_C_DAILY", "ERROR", "#ef4444"], ["PL_APP_D_MONTHLY", "EN CURSO", "#38bdf8"], ["PL_APP_E_DAILY", "OK", "#10b981"], ["PL_APP_F_DAILY", "OK", "#10b981"]];
  let b = `<rect x="40" y="40" width="720" height="420" rx="14" fill="#161a22" stroke="#2a303c"/>` +
    `<text x="68" y="84" font-family="monospace" font-size="18" fill="#34d399">script diario</text><text x="740" y="84" text-anchor="end" font-family="monospace" font-size="16" fill="#6b7280">07:30</text>` +
    `<line x1="68" x2="732" y1="104" y2="104" stroke="#2a303c"/>`;
  rows.forEach(([n, s, c], i) => {
    const y = 140 + i * 50;
    b += `<text x="68" y="${y}" font-family="monospace" font-size="20" fill="#e5e7eb">${n}</text>` +
      `<rect x="${732 - 120}" y="${y - 22}" width="120" height="32" rx="7" fill="${c}" opacity=".18" stroke="${c}"/><text x="${732 - 60}" y="${y}" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="${c}">${s}</text>` +
      `<line x1="68" x2="732" y1="${y + 20}" y2="${y + 20}" stroke="#222833"/>`;
  });
  b += `<rect x="68" y="420" width="26" height="18" rx="3" fill="none" stroke="#9ca3af" stroke-width="2"/><path d="M68 421l13 9 13-9" fill="none" stroke="#9ca3af" stroke-width="2"/><text x="108" y="435" font-family="monospace" font-size="15" fill="#9ca3af">2 incidencias · 13 OK</text>`;
  fs.writeFileSync(`${OUT}/monitoring-cover.svg`, svg(b, "#0b0d12"));
}
console.log("covers ok");

// ---- UPF (editor con fragmentos de código) ----
{
  const lines = [
    ["#c084fc", "template", "#e5e7eb", " <typename T>"],
    ["#60a5fa", "class", "#fbbf24", " Graph {"],
    ["#e5e7eb", "  std::vector<std::vector<int>> adj;", null, ""],
    ["#60a5fa", "  void", "#fbbf24", " bfs(int s) {"],
    ["#e5e7eb", "    std::queue<int> q; q.push(s);", null, ""],
    ["#c084fc", "    while", "#e5e7eb", " (!q.empty()) { ... }"],
    ["#e5e7eb", "  }", null, ""],
    ["#e5e7eb", "};", null, ""],
  ];
  let b = `<rect x="40" y="36" width="720" height="428" rx="14" fill="#13161c" stroke="#2a303c"/>` +
    `<circle cx="68" cy="62" r="6" fill="#ef4444"/><circle cx="90" cy="62" r="6" fill="#f59e0b"/><circle cx="112" cy="62" r="6" fill="#22c55e"/>` +
    ["C++", "Java", "Python"].map((l, i) => `<rect x="${430 + i * 106}" y="48" width="96" height="28" rx="6" fill="${i === 0 ? "#22c55e" : "#1f2430"}" opacity="${i === 0 ? ".25" : "1"}"/><text x="${478 + i * 106}" y="67" text-anchor="middle" font-family="monospace" font-size="14" fill="${i === 0 ? "#4ade80" : "#9ca3af"}">${l}</text>`).join("");
  lines.forEach(([c1, t1, c2, t2], i) => {
    const y = 128 + i * 38;
    b += `<text x="64" y="${y}" font-family="monospace" font-size="14" fill="#4b5563">${i + 1}</text><text x="100" y="${y}" font-family="monospace" font-size="19" xml:space="preserve"><tspan fill="${c1}">${t1.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</tspan>${c2 ? `<tspan fill="${c2}">${t2.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</tspan>` : ""}</text>`;
  });
  fs.writeFileSync(`${OUT}/upf-cover.svg`, svg(b, "#0b0d12"));
}
