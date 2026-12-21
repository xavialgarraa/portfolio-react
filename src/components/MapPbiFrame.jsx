// Página de informe "estilo Power BI" (HTML) que contiene el mapa interactivo.
// Los KPIs se calculan a partir de los mismos datos ficticios del mapa y
// reaccionan a la métrica y al nivel de zoom.

import { Suspense, lazy, useState } from "react";

const InteractiveMap = lazy(() => import("./InteractiveMap"));

const PROV = { "08": "Barcelona", "17": "Girona", "25": "Lleida", "43": "Tarragona" };

const T = {
  ca: {
    title: "Quadre de comandament territorial",
    sub: "Pàgina d'exemple · dades fictícies",
    tabs: ["Resum", "Territori", "Evolució", "Info"],
    filters: "Filtres",
    f: [["Any", "2026"], ["Mes", "Abril"], ["Servei", "Tots"]],
    kpis: ["Total", "Província amb més volum", "% de la més gran", "Nivell del mapa"],
    metrics: ["Sol·licituds", "Resolucions", "Incidències"],
    levels: ["Províncies", "Vegueries", "Comarques", "Municipis"],
    footer: "Font: dades sintètiques generades per a la demostració",
  },
  es: {
    title: "Cuadro de mando territorial",
    sub: "Página de ejemplo · datos ficticios",
    tabs: ["Resumen", "Territorio", "Evolución", "Info"],
    filters: "Filtros",
    f: [["Año", "2026"], ["Mes", "Abril"], ["Servicio", "Todos"]],
    kpis: ["Total", "Provincia con más volumen", "% de la mayor", "Nivel del mapa"],
    metrics: ["Solicitudes", "Resoluciones", "Incidencias"],
    levels: ["Provincias", "Vegueríes", "Comarcas", "Municipios"],
    footer: "Fuente: datos sintéticos generados para la demostración",
  },
  en: {
    title: "Territorial dashboard",
    sub: "Sample page · made-up data",
    tabs: ["Overview", "Territory", "Trend", "Info"],
    filters: "Filters",
    f: [["Year", "2026"], ["Month", "April"], ["Service", "All"]],
    kpis: ["Total", "Province with most volume", "% of the largest", "Map level"],
    metrics: ["Requests", "Resolutions", "Incidents"],
    levels: ["Provinces", "Vegueries", "Counties", "Municipalities"],
    footer: "Source: synthetic data generated for demonstration",
  },
};

const ACCENT = "#7a1f1f";

export default function MapPbiFrame({ language = "es" }) {
  const t = T[language] || T.es;
  const [st, setSt] = useState(null);

  let top = "—", share = "—";
  if (st) {
    const [k, v] = Object.entries(st.prov).sort((a, b) => b[1] - a[1])[0];
    top = PROV[k] || k;
    share = `${((v / st.total) * 100).toFixed(1)} %`;
  }
  const kpis = st
    ? [
        st.total.toLocaleString("es-ES"),
        top,
        share,
        t.levels[st.level],
      ]
    : ["…", "…", "…", "…"];

  return (
    <div className="bg-[#E5E7EB] p-2 sm:p-4" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div className="overflow-hidden rounded-md bg-white text-[#1F2937] shadow-lg">
        <div className="flex items-stretch justify-between gap-4 border-b border-[#E5E7EB] px-4 pt-3">
          <div className="pb-2">
            <p className="text-sm font-bold sm:text-base">{t.title}</p>
            <p className="text-[10px] text-[#6B7280]">{t.sub}</p>
          </div>
          <nav className="hidden items-stretch gap-6 text-xs text-[#374151] sm:flex">
            {t.tabs.map((x, i) => (
              <span
                key={x}
                className="flex items-center px-0.5"
                style={i === 1 ? { color: ACCENT, fontWeight: 700, borderBottom: `3px solid ${ACCENT}` } : undefined}
              >
                {x}
              </span>
            ))}
          </nav>
        </div>

        <div className="flex gap-3 p-3">
          <aside className="hidden w-32 shrink-0 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-[11px] md:block">
            <p className="mb-2 border-l-[3px] pl-2 text-sm font-bold" style={{ borderColor: ACCENT }}>
              {t.filters}
            </p>
            {t.f.map(([l, v]) => (
              <div key={l} className="mb-3">
                <p className="mb-1 font-bold text-[#374151]">{l}</p>
                <div className="rounded border border-[#D1D5DB] bg-white px-2 py-1">{v}</div>
              </div>
            ))}
          </aside>

          <div className="min-w-0 flex-1 space-y-3">
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {t.kpis.map((label, i) => {
                const l = i === 0 && st ? `${label} · ${t.metrics[st.mode]}` : label;
                return (
                <div key={l} className="rounded-lg border border-[#E5E7EB] px-2 py-2 text-center">
                  <p className="text-[10px] font-bold text-[#4B5563] sm:text-[11px]">{l}</p>
                  <p className="truncate text-base text-[#111827] sm:text-xl">{kpis[i]}</p>
                </div>
              );})}
            </div>
            <div className="overflow-hidden rounded-lg border border-[#E5E7EB]">
              <Suspense fallback={<div className="aspect-[600/440] bg-white" />}>
                <InteractiveMap language={language} bare onState={setSt} />
              </Suspense>
            </div>
          </div>
        </div>
        <p className="px-4 pb-2 text-[10px] text-[#6B7280]">{t.footer}</p>
      </div>
    </div>
  );
}
