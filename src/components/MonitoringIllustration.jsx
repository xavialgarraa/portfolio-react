// Esquema del sistema de monitorización: dos scripts programados + un informe
// de ejemplo. Nombres de pipelines y duraciones inventados.

import { ChevronRight, ChevronDown, Clock, FileSpreadsheet, Gauge, Mail, ServerCog, ShieldCheck, Workflow } from "lucide-react";

const T = {
  ca: {
    laneA: "Càrregues · script diari",
    laneB: "Infraestructura · script setmanal",
    a: [
      ["Dl–Dv 07:30", "Tasca programada"],
      ["15 pipelines", "Última execució de cadascun"],
      ["Classificació", "Compara amb la durada habitual"],
      ["Informe", "Excel · fitxer diari · correu de resum"],
    ],
    b: [
      ["Dilluns 07:45", "Tasca programada"],
      ["Linked services", "SQL, Blob, HTTP, SharePoint…"],
      ["Comprovació ARM", "Servidors SQL i emmagatzematge actius"],
      ["Pestanya Infra", "Verd · vermell · groc · gris"],
    ],
    states: { ok: "OK", slow: "Lent", error: "Error", run: "En curs" },
    table: ["Pipeline", "Durada", "Habitual", "Estat"],
    tableTitle: "Informe d'execucions (exemple)",
  },
  es: {
    laneA: "Cargas · script diario",
    laneB: "Infraestructura · script setmanal",
    a: [
      ["Lu–Vi 07:30", "Tarea programada"],
      ["15 pipelines", "Última ejecución de cada uno"],
      ["Clasificación", "Compara con la duración habitual"],
      ["Informe", "Excel · fichero diario · correo de resumen"],
    ],
    b: [
      ["Lunes 07:45", "Tarea programada"],
      ["Linked services", "SQL, Blob, HTTP, SharePoint…"],
      ["Comprobación ARM", "Servidores SQL y almacenamiento activos"],
      ["Pestaña Infra", "Verde · rojo · amarillo · gris"],
    ],
    states: { ok: "OK", slow: "Lento", error: "Error", run: "En curso" },
    table: ["Pipeline", "Duración", "Habitual", "Estado"],
    tableTitle: "Informe de ejecuciones (ejemplo)",
  },
  en: {
    laneA: "Loads · daily script",
    laneB: "Infrastructure · weekly script",
    a: [
      ["Mon–Fri 07:30", "Scheduled task"],
      ["15 pipelines", "Latest run of each"],
      ["Classification", "Compared with the usual duration"],
      ["Report", "Spreadsheet · daily file · summary email"],
    ],
    b: [
      ["Monday 07:45", "Scheduled task"],
      ["Linked services", "SQL, Blob, HTTP, SharePoint…"],
      ["ARM check", "SQL servers and storage are up"],
      ["Infra tab", "Green · red · yellow · grey"],
    ],
    states: { ok: "OK", slow: "Slow", error: "Error", run: "Running" },
    table: ["Pipeline", "Duration", "Usual", "State"],
    tableTitle: "Run report (example)",
  },
};


const MAIL = {
  ca: {
    title: "Correu de resum (exemple)",
    from: "De: monitoritzacio@exemple.cat",
    subject: "[Monitorització] Estat a 21/12/2026 — 2 incidències (13 OK)",
    hello: "Bon dia,",
    intro: "S'han detectat 2 incidències a revisar avui 21/12/2026.",
    summary: ["13 correctes", "1 error", "1 en curs lent"],
    total: "(15 pipelines en total)",
    incidents: "Incidències",
    items: [["PL_APP_C_DAILY", "error: l'última execució ha fallat"], ["PL_APP_D_MONTHLY", "en curs, més lent del que és habitual"]],
    okTitle: "Pipelines sense incidències (13)",
    okItems: ["PL_APP_A_DAILY", "PL_APP_B_DAILY", "PL_APP_E_DAILY"],
    more: "… i 10 més",
    panel: "Per veure el panell detallat, executa el fitxer:",
    path: "monitoritzacio/panell.vbs",
  },
  es: {
    title: "Correo de resumen (ejemplo)",
    from: "De: monitorizacion@ejemplo.es",
    subject: "[Monitorización] Estado a 21/12/2026 — 2 incidencias (13 OK)",
    hello: "Buenos días,",
    intro: "Se han detectado 2 incidencias a revisar hoy 21/12/2026.",
    summary: ["13 correctas", "1 error", "1 en curso lento"],
    total: "(15 pipelines en total)",
    incidents: "Incidencias",
    items: [["PL_APP_C_DAILY", "error: la última ejecución ha fallado"], ["PL_APP_D_MONTHLY", "en curso, más lento de lo habitual"]],
    okTitle: "Pipelines sin incidencias (13)",
    okItems: ["PL_APP_A_DAILY", "PL_APP_B_DAILY", "PL_APP_E_DAILY"],
    more: "… y 10 más",
    panel: "Para ver el panel detallado, ejecuta el fichero:",
    path: "monitorizacion/panel.vbs",
  },
  en: {
    title: "Summary email (example)",
    from: "From: monitoring@example.com",
    subject: "[Monitoring] Status on 21/12/2026 — 2 incidents (13 OK)",
    hello: "Good morning,",
    intro: "2 incidents were detected to review today, 21/12/2026.",
    summary: ["13 succeeded", "1 error", "1 running slow"],
    total: "(15 pipelines in total)",
    incidents: "Incidents",
    items: [["PL_APP_C_DAILY", "error: the latest run failed"], ["PL_APP_D_MONTHLY", "running, slower than usual"]],
    okTitle: "Pipelines with no incidents (13)",
    okItems: ["PL_APP_A_DAILY", "PL_APP_B_DAILY", "PL_APP_E_DAILY"],
    more: "… and 10 more",
    panel: "To see the detailed panel, run the file:",
    path: "monitoring/panel.vbs",
  },
};

const ICONS_A = [Clock, Workflow, Gauge, FileSpreadsheet];
const ICONS_B = [Clock, ServerCog, ShieldCheck, FileSpreadsheet];

const CHIP = {
  ok: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
  slow: "bg-amber-500/15 text-amber-400 border-amber-500/40",
  error: "bg-red-500/15 text-red-400 border-red-500/40",
  run: "bg-sky-500/15 text-sky-400 border-sky-500/40",
};

const ROWS = [
  ["PL_APP_A_DAILY", "12 min", "11 min", "ok"],
  ["PL_APP_B_DAILY", "41 min", "14 min", "slow"],
  ["PL_APP_C_DAILY", "—", "9 min", "error"],
  ["PL_APP_D_MONTHLY", "…", "2 h", "run"],
  ["PL_APP_E_DAILY", "3 min", "3 min", "ok"],
];

const Lane = ({ label, steps, icons, last }) => (
  <div>
    <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-primary">{label}</p>
    <div className="flex flex-col items-stretch gap-1 sm:flex-row sm:items-center">
      {steps.map(([title, sub], i) => {
        const Icon = icons[i];
        return (
          <div key={title} className="flex flex-1 flex-col items-stretch gap-1 sm:flex-row sm:items-center">
            <div className="flex-1 self-stretch rounded-lg border border-border bg-foreground/5 p-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Icon size={15} className="shrink-0 text-primary" />
                {title}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
              {i === 3 && last}
            </div>
            {i < steps.length - 1 && (
              <>
                <ChevronRight size={16} className="hidden shrink-0 text-primary sm:block" />
                <ChevronDown size={16} className="mx-auto shrink-0 text-primary sm:hidden" />
              </>
            )}
          </div>
        );
      })}
    </div>
  </div>
);

export const MonitoringIllustration = ({ language }) => {
  const t = T[language] || T.es;
  const m = MAIL[language] || MAIL.es;
  return (
    <div className="space-y-5 bg-card p-4 sm:p-5">
      <Lane
        label={t.laneA}
        steps={t.a}
        icons={ICONS_A}
        last={<Mail size={13} className="mt-2 text-muted-foreground" aria-hidden />}
      />
      <Lane
        label={t.laneB}
        steps={t.b}
        icons={ICONS_B}
        last={
          <div className="mt-2 flex gap-1.5" aria-hidden>
            {["bg-emerald-500", "bg-red-500", "bg-amber-400", "bg-zinc-500"].map((c) => (
              <span key={c} className={`h-2.5 w-5 rounded-sm ${c}`} />
            ))}
          </div>
        }
      />
      <div>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-primary">{t.tableTitle}</p>
        <div className="overflow-hidden rounded-lg border border-border text-xs">
          <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-3 bg-foreground/5 px-3 py-1.5 font-mono uppercase tracking-wider text-muted-foreground sm:grid-cols-[1.6fr_1fr_1fr_1fr]">
            {t.table.map((h, i) => (
              <span key={h} className={i === 2 ? "hidden sm:block" : undefined}>{h}</span>
            ))}
          </div>
          {ROWS.map(([name, dur, usual, st]) => (
            <div key={name} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 border-t border-border px-3 py-1.5 sm:grid-cols-[1.6fr_1fr_1fr_1fr]">
              <span className="truncate font-mono">{name}</span>
              <span>{dur}</span>
              <span className="hidden text-muted-foreground sm:block">{usual}</span>
              <span>
                <span className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase ${CHIP[st]}`}>{t.states[st]}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-primary">{m.title}</p>
        <div className="max-w-2xl overflow-hidden rounded-lg border border-border bg-white text-[#222]" style={{ fontFamily: "Calibri, 'Segoe UI', Arial, sans-serif" }}>
          <div className="border-b border-[#e5e5e5] bg-[#f6f6f6] px-3 py-2 text-xs">
            <div className="font-bold">{m.subject}</div>
            <div className="text-[#666]">{m.from}</div>
          </div>
          <div className="space-y-3 px-3 py-3 text-[13px] leading-relaxed">
            <p>
              {m.hello}
              <br />
              {m.intro}{" "}
              <span className="font-bold text-[#1e7e3e]">{m.summary[0]}</span> ·{" "}
              <span className="font-bold text-[#c0392b]">{m.summary[1]}</span> ·{" "}
              <span className="font-bold text-[#b7770d]">{m.summary[2]}</span> {m.total}
            </p>
            <div>
              <p className="border-b border-[#ddd] pb-1 text-[10px] font-bold uppercase tracking-wide text-[#666]">{m.incidents}</p>
              {m.items.map(([n, d], i) => (
                <p key={n} className="mt-1">
                  <span className={i ? "font-bold text-[#b7770d]" : "font-bold text-[#c0392b]"}>●</span> <b>{n}</b> — {d}
                </p>
              ))}
            </div>
            <div>
              <p className="border-b border-[#ddd] pb-1 text-[10px] font-bold uppercase tracking-wide text-[#666]">{m.okTitle}</p>
              {m.okItems.map((n) => (
                <p key={n} className="text-[12px] text-[#444]">
                  <span className="font-bold text-[#1e7e3e]">✓</span> {n}
                </p>
              ))}
              <p className="text-[12px] text-[#888]">{m.more}</p>
            </div>
            <div className="border-t border-[#e5e5e5] pt-2 text-[12px]">
              {m.panel}
              <br />
              <span className="font-mono text-[11px]">{m.path}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
