import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Terminal } from "lucide-react";
import { GlassCard } from "./GlassCard";

const SCRIPT = [
  "> python analisis_veocam.py",
  "✓ VEO camera connected",
  "✓ YOLO detection ready",
  "✓ KMeans clustering: 2 teams",
  "✓ Homography calibrated",
  "✓ LLM reports: enabled",
  "■ Pipeline running...",
];

/**
 * Terminal animada: las líneas del pipeline del TFG aparecen
 * en cascada. Con prefers-reduced-motion se muestra completa.
 */
export const TerminalCard = () => {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? SCRIPT.length : 0);

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setCount(i); // slice idempotente: sin líneas duplicadas ni undefined
      if (i >= SCRIPT.length) clearInterval(interval);
    }, 300);
    return () => clearInterval(interval);
  }, [reduce]);

  const lines = SCRIPT.slice(0, count);

  return (
    <GlassCard className="p-5 bg-[#050505]/85">
      <div className="flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-muted-foreground uppercase mb-3 border-b border-white/5 pb-2">
        <Terminal size={12} /> analisis_veocam
      </div>
      <div className="font-mono text-xs leading-relaxed min-h-[9.5rem]">
        {lines.map((line, i) => (
          <motion.div
            key={line}
            initial={reduce ? false : { opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            className={
              i === 0
                ? "text-foreground/80 mb-1"
                : line.startsWith("■")
                  ? "text-primary"
                  : "text-primary/80"
            }
          >
            {line}
          </motion.div>
        ))}
        {count >= SCRIPT.length && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: [0, 1, 0] }}
            transition={reduce ? undefined : { repeat: Infinity, duration: 1 }}
            className="inline-block w-2 h-4 bg-primary/60 align-middle mt-1"
          />
        )}
      </div>
    </GlassCard>
  );
};
