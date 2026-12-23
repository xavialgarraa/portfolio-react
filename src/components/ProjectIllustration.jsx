import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Maximize, Minimize } from "lucide-react";

import { MonitoringIllustration } from "./MonitoringIllustration";

const MapPbiFrame = lazy(() => import("./MapPbiFrame"));

// Ilustraciones esquemáticas con datos inventados. Sirven para explicar el
// proyecto sin enseñar nunca datos reales de un cliente.

const NOTE = {
  ca: "Il·lustració amb dades fictícies",
  es: "Ilustración con datos ficticios",
  en: "Illustration with made-up data",
};

// Mapa abstracto de celdas hexagonales (no representa ningún territorio real).
const MapIllustration = () => {
  const cols = 7;
  const rows = 4;
  const level = [2, 4, 3, 1, 5, 3, 2, 3, 5, 4, 2, 1, 4, 5, 1, 2, 3, 4, 5, 3, 2, 4, 1, 3, 5, 2, 3, 1];
  const r = 30;
  const w = Math.sqrt(3) * r;
  return (
    <svg viewBox="0 0 480 270" className="w-full h-auto" role="img" aria-label="Map">
      <rect width="480" height="270" rx="12" className="fill-card" />
      {Array.from({ length: rows * cols }).map((_, i) => {
        const row = Math.floor(i / cols);
        const col = i % cols;
        const cx = 52 + col * w + (row % 2 ? w / 2 : 0);
        const cy = 76 + row * r * 1.5;
        const pts = [0, 1, 2, 3, 4, 5]
          .map((k) => {
            const a = (Math.PI / 180) * (60 * k - 30);
            return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
          })
          .join(" ");
        return (
          <polygon
            key={i}
            points={pts}
            className="fill-primary stroke-card"
            strokeWidth="3"
            opacity={0.15 + level[i] * 0.17}
          />
        );
      })}
      <g transform="translate(446 80)">
        {[1, 2, 3, 4, 5].map((l) => (
          <rect key={l} y={(5 - l) * 22} width="16" height="18" rx="3" className="fill-primary" opacity={0.15 + l * 0.17} />
        ))}
      </g>
    </svg>
  );
};

const Pipeline = () => {
  const nodes = ["Auth", "Data Factory", "Resource Graph", "Report"];
  return (
    <svg viewBox="0 0 480 190" className="w-full h-auto" role="img" aria-label="Pipeline">
      <rect width="480" height="190" rx="12" className="fill-card" />
      {nodes.map((n, i) => (
        <g key={n} transform={`translate(${24 + i * 112} 56)`}>
          <rect width="92" height="56" rx="10" className="fill-foreground/5 stroke-primary/60" />
          <text x="46" y="33" textAnchor="middle" className="fill-foreground" fontSize="11" fontFamily="monospace">
            {n}
          </text>
          {i < nodes.length - 1 && (
            <path d="M96 28 h16" className="stroke-primary" strokeWidth="2" markerEnd="url(#arrow)" />
          )}
        </g>
      ))}
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" className="fill-primary" />
        </marker>
      </defs>
      {["OK", "OK", "ERROR", "OK"].map((s, i) => (
        <g key={i} transform={`translate(${46 + i * 112} 138)`}>
          <circle r="5" className={s === "OK" ? "fill-primary" : "fill-red-500"} />
          <text x="12" y="4" fontSize="10" fontFamily="monospace" className="fill-muted-foreground">
            {s}
          </text>
        </g>
      ))}
    </svg>
  );
};

const KINDS = { map: MapIllustration, pipeline: Pipeline };

const MapLive = ({ language }) => (
  <Suspense fallback={<MapIllustration />}>
    <MapPbiFrame language={language} />
  </Suspense>
);

const DASH_CAPTION = {
  ca: "Pàgina de mostra estil Power BI i dades de prova · interactiva (canvia de pestanya, passa el ratolí)",
  es: "Página de muestra estilo Power BI con datos de prueba · interactiva (cambia de pestaña, pasa el ratón)",
  en: "Sample Power BI-style page with test data · interactive (switch tabs, hover the charts)",
};

const DashboardEmbed = () => (
  <iframe
    src={`${import.meta.env.BASE_URL}demos/pbi-sample.html`}
    title="Dashboard sample"
    loading="lazy"
    sandbox="allow-scripts"
    className="block aspect-video w-full border-0 bg-[#E5E7EB]"
  />
);

/**
 * Ampliar una ilustración. Primero se intenta la pantalla completa nativa; si el navegador
 * no la ofrece para elementos sueltos (iPhone/Safari) o la rechaza, la figura se amplía
 * sobre la propia página (clase figure-pseudo). Se cierra con el botón o con Esc.
 */
const useExpand = (ref) => {
  const [pseudo, setPseudo] = useState(false);

  useEffect(() => {
    if (!pseudo) return;
    const onKey = (e) => { if (e.key === "Escape") setPseudo(false); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [pseudo]);

  const toggle = async () => {
    const el = ref.current;
    if (!el) return;
    if (pseudo) { setPseudo(false); return; }
    if (document.fullscreenElement) { await document.exitFullscreen?.(); return; }
    const request = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!request) { setPseudo(true); return; }
    try {
      await request.call(el);
    } catch {
      setPseudo(true);
    }
  };
  return { pseudo, toggle };
};

const FullscreenButton = ({ expanded, onToggle }) => (
  <button
    type="button"
    aria-label={expanded ? "Close full screen" : "Full screen"}
    onClick={onToggle}
    className="absolute right-2 top-2 z-10 rounded-md bg-black/55 p-1.5 text-white backdrop-blur transition-colors hover:bg-black/75"
  >
    {expanded ? <Minimize size={16} /> : <Maximize size={16} />}
  </button>
);

const Figure = ({ kind, language }) => {
  const ref = useRef(null);
  const { pseudo, toggle } = useExpand(ref);
  const figClass = `figure-fs relative overflow-hidden rounded-xl border border-border${pseudo ? " figure-pseudo" : ""}`;
  if (kind === "dashboard") {
    return (
      <figure ref={ref} className={figClass}>
        <FullscreenButton expanded={pseudo} onToggle={toggle} />
        <DashboardEmbed />
        <figcaption className="border-t border-border px-3 py-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
          {DASH_CAPTION[language]}
        </figcaption>
      </figure>
    );
  }
  const Kind = KINDS[kind];
  if (!Kind) return null;
  return (
    <figure ref={ref} className={figClass}>
      <FullscreenButton expanded={pseudo} onToggle={toggle} />
      {kind === "map" ? (
        <MapLive language={language} />
      ) : kind === "pipeline" ? (
        <MonitoringIllustration language={language} />
      ) : (
        <Kind />
      )}
      <figcaption className="border-t border-border px-3 py-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
        {NOTE[language]}
      </figcaption>
    </figure>
  );
};

export const ProjectIllustration = ({ kind, language }) => (
  <div className="space-y-6">
    {(Array.isArray(kind) ? kind : [kind]).map((k) => (
      <Figure key={k} kind={k} language={language} />
    ))}
  </div>
);
