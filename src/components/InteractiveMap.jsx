// Simulación del mapa coroplético interactivo que construí en Power BI con
// Deneb/Vega: 4 niveles territoriales (províncies → vegueries → comarques →
// municipis) que cambian según el zoom, escala de color en raíz cuadrada por
// nivel, burbujas con % del total, arrastrar/zoom y tooltip.
//
// Geometrías: TopoJSON reales de los límites administrativos (públicos).
// Valores: 100 % ficticios, generados con una semilla fija; no hay ningún
// dato del cliente en este componente.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { geoCentroid, geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import provTopo from "../data/geo/prov.topo.json";
import vegTopo from "../data/geo/veg.topo.json";
import comTopo from "../data/geo/com.topo.json";
import geoIndex from "../data/geo/index.json";

const W = 600;
const H = 440;
const LEVELS = ["prov", "veg", "com", "mun"];
const MIN_Z = [1, 1.9, 3.4, 6.5]; // zoom mínimo al hacer clic para entrar a cada nivel

const T = {
  ca: {
    title: "Distribució en el territori",
    level: "Nivell",
    levels: ["Províncies", "Vegueries", "Comarques", "Municipis"],
    metrics: ["Sol·licituds", "Resolucions", "Incidències"],
    share: "% del total",
    hint: "Arrossega per moure · Ctrl + roda per fer zoom · clic per entrar",
    note: "Dades fictícies",
    loading: "Carregant municipis…",
  },
  es: {
    title: "Distribución en el territorio",
    level: "Nivel",
    levels: ["Provincias", "Vegueríes", "Comarcas", "Municipios"],
    metrics: ["Solicitudes", "Resoluciones", "Incidencias"],
    share: "% del total",
    hint: "Arrastra para mover · Ctrl + rueda para zoom · clic para entrar",
    note: "Datos ficticios",
    loading: "Cargando municipios…",
  },
  en: {
    title: "Distribution across the territory",
    level: "Level",
    levels: ["Provinces", "Vegueries", "Counties", "Municipalities"],
    metrics: ["Requests", "Resolutions", "Incidents"],
    share: "% of total",
    hint: "Drag to pan · Ctrl + wheel to zoom · click to drill in",
    note: "Made-up data",
    loading: "Loading municipalities…",
  },
};

const STOPS = ["#e6eaf1", "#b8c3d3", "#7d8fa9"].map((h) => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
]);
const colorFor = (t) => {
  const x = Math.min(1, Math.max(0, t)) * (STOPS.length - 1);
  const i = Math.min(STOPS.length - 2, Math.floor(x));
  const f = x - i;
  const c = STOPS[i].map((v, k) => Math.round(v + (STOPS[i + 1][k] - v) * f));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

// --- datos ficticios deterministas -----------------------------------------
const hash = (s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};
const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) >>> 0;
  let t = seed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const gauss = (r) => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());

const WEIGHT = {
  Barcelonès: 9, "Baix Llobregat": 4, "Vallès Occidental": 4.5, Maresme: 3,
  "Vallès Oriental": 2.2, Gironès: 2, Tarragonès: 2, Segrià: 2, "Baix Camp": 1.6,
  Garraf: 1.4, "Baix Penedès": 1.2,
};
const MODE_FACTOR = [1, 0.82, 0.09];

const provFeats = feature(provTopo, provTopo.objects.obj).features;
const vegFeats = feature(vegTopo, vegTopo.objects.obj).features;
const comFeats = feature(comTopo, comTopo.objects.obj).features;
const comName = Object.fromEntries(comFeats.map((f) => [f.properties.k, f.properties.n]));

const buildValues = (mode) => {
  const mun = {}, com = {}, veg = {}, prov = {};
  for (const [k, c] of Object.entries(geoIndex.munToCom)) {
    const r = rng(hash(k + "|" + mode));
    const w = WEIGHT[comName[c]] || 1;
    const v = Math.max(1, Math.round(35 * w * Math.exp(1.05 * gauss(r)) * MODE_FACTOR[mode]));
    mun[k] = v;
    com[c] = (com[c] || 0) + v;
    prov[k.slice(0, 2)] = (prov[k.slice(0, 2)] || 0) + v;
  }
  for (const [c, vg] of Object.entries(geoIndex.comToVeg)) veg[vg] = (veg[vg] || 0) + (com[c] || 0);
  const total = Object.values(prov).reduce((a, b) => a + b, 0);
  return { prov, veg, com, mun, total };
};

const PROV_LABEL = { "25": [-96, -34], "17": [84, -30], "08": [118, 52], "43": [88, 40] };
const fmt = (n) => n.toLocaleString("es-ES");

export default function InteractiveMap({ language = "es", bare = false, onState }) {
  const t = T[language] || T.es;
  const [view, setView] = useState({ z: 1, tx: 0, ty: 0 });
  const [mode, setMode] = useState(0);
  const [mun, setMun] = useState(null);
  const [hover, setHover] = useState(null);
  const box = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);

  const level = view.z < 1.7 ? 0 : view.z < 3 ? 1 : view.z < 6 ? 2 : 3;

  useEffect(() => {
    if (level === 3 && !mun) {
      import("../data/geo/mun.topo.json").then((m) => {
        const topo = m.default;
        setMun(feature(topo, topo.objects.obj).features);
      });
    }
  }, [level, mun]);

  const { path, projection } = useMemo(() => {
    const projection = geoMercator()
      .center([1.74579, 41.70277])
      .scale(Math.min(W / 0.0553861, H / 0.05466883) * 0.92)
      .translate([W / 2, H / 2]);
    return { projection, path: geoPath(projection) };
  }, []);

  const featsByLevel = useMemo(() => [provFeats, vegFeats, comFeats, mun || []], [mun]);
  const geom = useMemo(
    () =>
      featsByLevel.map((fs, l) =>
        fs.map((f) => ({
          k: f.properties.k,
          n: f.properties.n,
          d: path(f),
          c: l < 3 ? projection(geoCentroid(f)) : null,
          b: path.bounds(f),
        }))
      ),
    [featsByLevel, path, projection]
  );

  const values = useMemo(() => buildValues(mode), [mode]);
  useEffect(() => {
    onState?.({ mode, level, total: values.total, prov: values.prov });
  }, [mode, level, values, onState]);
  const lvKey = LEVELS[level];
  const lvValues = values[lvKey];
  const lvMax = Math.max(1, ...Object.values(lvValues));

  const clampView = useCallback((z, tx, ty) => {
    z = Math.min(80, Math.max(1, z));
    if (z === 1) return { z, tx: 0, ty: 0 };
    const mx = (z - 1) * W * 0.55, my = (z - 1) * H * 0.55;
    return { z, tx: Math.max(-mx, Math.min(mx, tx)), ty: Math.max(-my, Math.min(my, ty)) };
  }, []);

  const zoomAt = useCallback(
    (factor, px = W / 2, py = H / 2) =>
      setView((v) => {
        const z = Math.min(80, Math.max(1, v.z * factor));
        const k = z / v.z;
        // mantiene fijo el punto bajo el cursor
        const tx = px - W / 2 - (px - W / 2 - v.tx) * k;
        const ty = py - H / 2 - (py - H / 2 - v.ty) * k;
        return clampView(z, tx, ty);
      }),
    [clampView]
  );

  // Ctrl/Cmd + rueda (sin secuestrar el scroll normal de la página)
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const onWheel = (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * W;
      const py = ((e.clientY - r.top) / r.height) * H;
      zoomAt(Math.pow(1.0025, -e.deltaY * (e.deltaMode ? 16 : 1)), px, py);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  const toLocal = (e) => {
    const r = box.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, sx: W / r.width, sy: H / r.height };
  };

  const onPointerDown = (e) => {
    if (e.target.closest("[data-ui]")) return;
    moved.current = false;
    drag.current = { x: e.clientX, y: e.clientY, tx: view.tx, ty: view.ty, id: e.pointerId };
  };
  const onPointerMove = (e) => {
    const p = toLocal(e);
    const d = drag.current;
    if (d) {
      const dx = (e.clientX - d.x) * p.sx, dy = (e.clientY - d.y) * p.sy;
      if (Math.abs(dx) + Math.abs(dy) > 3) {
        moved.current = true;
        setHover(null);
        setView((v) => clampView(v.z, d.tx + dx, d.ty + dy));
      }
    }
    const k = e.target.getAttribute && e.target.getAttribute("data-k");
    if (k && !d?.moving && !moved.current) setHover({ k, x: p.x, y: p.y });
    else if (!k) setHover(null);
  };
  const onPointerUp = (e) => {
    drag.current = null;
    if (moved.current) return;
    const k = e.target.getAttribute && e.target.getAttribute("data-k");
    if (!k) return;
    const g = geom[level].find((x) => x.k === k);
    if (!g) return;
    const [[x0, y0], [x1, y1]] = g.b;
    const z = Math.min(80, Math.max(MIN_Z[Math.min(level + 1, 3)], 0.7 * Math.min(W / (x1 - x0), H / (y1 - y0))));
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    setView(clampView(z, -z * (cx - W / 2), -z * (cy - H / 2)));
  };

  const hovered = hover && geom[level].find((g) => g.k === hover.k);
  const tx = (x) => W / 2 + view.z * (x - W / 2) + view.tx;
  const ty = (y) => H / 2 + view.z * (y - H / 2) + view.ty;

  const showBubbles = level < 3;
  const rMax = [34, 26, 15][level] ?? 0;
  const rMin = [10, 6, 4][level] ?? 0;

  return (
    <div
      ref={box}
      className={`relative w-full select-none overflow-hidden bg-white text-[#222] ${bare ? "" : "rounded-xl border border-border"}`}
      style={{ aspectRatio: `${W} / ${H}`, fontFamily: "Arial, Helvetica, sans-serif", touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={() => { drag.current = null; setHover(null); }}
      onDoubleClick={() => setView({ z: 1, tx: 0, ty: 0 })}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="img" aria-label={t.title}>
        <g transform={`translate(${W / 2 + view.tx} ${H / 2 + view.ty}) scale(${view.z}) translate(${-W / 2} ${-H / 2})`}>
          {geom[level].map((g) => {
            const v = lvValues[g.k];
            return (
              <path
                key={g.k}
                data-k={g.k}
                d={g.d}
                fill={v ? colorFor(Math.pow(v / lvMax, 0.5)) : "#e7e7e7"}
                stroke="#fff"
                strokeWidth={level === 3 ? 0.4 : 0.8}
                vectorEffect="non-scaling-stroke"
                style={{ cursor: "pointer" }}
              />
            );
          })}
          {hovered && (
            <path d={hovered.d} fill="none" stroke="#5a0000" strokeWidth="1.6" vectorEffect="non-scaling-stroke" pointerEvents="none" />
          )}
        </g>

        {showBubbles &&
          geom[level].map((g) => {
            const v = lvValues[g.k];
            if (!v || !g.c) return null;
            const x = tx(g.c[0]), y = ty(g.c[1]);
            if (x < -30 || x > W + 30 || y < -30 || y > H + 30) return null;
            const r = rMin + (rMax - rMin) * Math.sqrt(v / lvMax);
            const pct = Math.round((v / values.total) * 100);
            const off = level === 0 ? PROV_LABEL[g.k] : null;
            return (
              <g key={g.k} pointerEvents="none">
                {off && (
                  <>
                    <line x1={x} y1={y} x2={x + off[0]} y2={y + off[1]} stroke="#c98f90" strokeWidth="0.8" />
                    <text x={x + off[0]} y={y + off[1] - 3} textAnchor={off[0] < 0 ? "end" : "start"} fontSize="15" fontWeight="700" fill="#5a0000">
                      {g.n}
                    </text>
                    <text x={x + off[0]} y={y + off[1] + 13} textAnchor={off[0] < 0 ? "end" : "start"} fontSize="12" fontWeight="700" fontStyle="italic" fill="#333">
                      {fmt(v)}
                    </text>
                  </>
                )}
                <circle cx={x} cy={y} r={r + (level === 0 ? 7 : 4)} fill="#8c2b2b" opacity="0.32" />
                <circle cx={x} cy={y} r={r} fill="#5a0000" />
                {r >= 8 && (
                  <text x={x} y={y + 3.5} textAnchor="middle" fontSize={r > 18 ? 12 : 8} fontWeight="700" fontStyle="italic" fill="#fff">
                    {Math.max(pct, 0)}%
                  </text>
                )}
              </g>
            );
          })}
      </svg>

      <div className="pointer-events-none absolute left-0 right-0 top-2 text-center text-[11px] font-bold sm:text-[13px]">{t.title}</div>
      <div className="pointer-events-none absolute right-2 top-2 text-[9px] text-[#555] sm:text-[11px]">
        {t.level}: {t.levels[level]}
      </div>
      {level === 3 && !mun && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-[#555]">{t.loading}</div>
      )}

      <div data-ui className="absolute left-2 top-1/2 flex -translate-y-1/2 flex-col overflow-hidden rounded border border-[#ccc] bg-white shadow-sm">
        {[
          ["⌂", () => setView({ z: 1, tx: 0, ty: 0 }), "Reset"],
          ["+", () => zoomAt(1.8), "Zoom in"],
          ["−", () => zoomAt(1 / 1.8), "Zoom out"],
        ].map(([s, fn, label]) => (
          <button key={label} type="button" aria-label={label} onClick={fn} className="h-6 w-6 text-sm text-[#333] hover:bg-[#eee] sm:h-7 sm:w-7">
            {s}
          </button>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-2 left-2 text-[9px] text-[#555]">
        <div>{t.metrics[mode]}</div>
        <div className="mt-0.5 h-2 w-28 rounded-sm" style={{ background: `linear-gradient(90deg, ${colorFor(0)}, ${colorFor(0.5)}, ${colorFor(1)})` }} />
        <div className="flex w-28 justify-between"><span>0</span><span>{fmt(lvMax)}</span></div>
      </div>

      <div data-ui className="absolute bottom-2 right-2 flex gap-1">
        {t.metrics.map((m, i) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(i)}
            aria-pressed={mode === i}
            className={`rounded border px-1.5 py-1 text-[8px] font-bold uppercase sm:px-3 sm:text-[10px] ${
              mode === i ? "border-[#b04a4a] bg-[#f0c9c9] text-[#5a0000]" : "border-[#ccc] bg-white text-[#444] hover:bg-[#f3f3f3]"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-[9px] text-[#777] sm:block">{t.hint}</div>

      {hovered && hover && (
        <div
          className="pointer-events-none absolute z-10 rounded border border-[#ccc] bg-white px-2 py-1 text-[11px] shadow-md"
          style={{ left: Math.min(hover.x + 12, (box.current?.clientWidth || 300) - 150), top: Math.max(hover.y - 8, 4) }}
        >
          <div className="font-bold">{hovered.n}</div>
          <div>{t.metrics[mode]}: <b>{fmt(lvValues[hovered.k] || 0)}</b></div>
          <div>{t.share}: <b>{(((lvValues[hovered.k] || 0) / values.total) * 100).toFixed(1)}%</b></div>
        </div>
      )}
    </div>
  );
}
