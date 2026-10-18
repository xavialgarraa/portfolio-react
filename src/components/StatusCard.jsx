import { Activity } from "lucide-react";
import { GlassCard } from "./GlassCard";

const ROWS = [
  { label: "Role", value: "Analyst @ SDG Group" },
  { label: "Focus", value: "Data · Cloud · CV" },
  { label: "Location", value: "Barcelona, ES" },
  { label: "Grade", value: "8.9/10 (Thesis)" },
];

/**
 * Tarjeta de estado tipo "system status" con pulso de borde
 * indicando disponibilidad.
 */
export const StatusCard = () => (
  <GlassCard className="pulse-border p-5 flex flex-col">
    <div className="flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-muted-foreground uppercase mb-3">
      <Activity size={12} /> System Status
    </div>

    <div className="flex items-center gap-2 font-mono text-xs text-primary mb-4">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
      </span>
      EMPLOYED — SINCE SEP 2026
    </div>

    <dl className="space-y-2.5 pt-3 border-t border-white/10">
      {ROWS.map(({ label, value }) => (
        <div key={label} className="flex items-baseline justify-between gap-3">
          <dt className="font-mono text-[0.62rem] uppercase tracking-wider text-muted-foreground shrink-0">
            {label}
          </dt>
          <dd className="text-xs font-medium text-foreground text-right">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  </GlassCard>
);
