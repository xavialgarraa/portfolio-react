import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Tarjeta glassmorphism con glow que sigue al cursor
 * y elevación con física de muelle en hover.
 */
export const GlassCard = ({ children, className = "" }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);
  const reduce = useReducedMotion();

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      whileHover={
        reduce
          ? undefined
          : {
              scale: 1.02,
              boxShadow: "0 0 30px rgba(34, 197, 94, 0.15)",
              transition: { type: "spring", stiffness: 400, damping: 25 },
            }
      }
      className={`relative overflow-hidden rounded-xl border border-primary/20 bg-background/40 backdrop-blur-md shadow-2xl group ${className}`}
    >
      {/* Glow dinámico que sigue al cursor */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-0"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, hsl(var(--primary)/0.15), transparent 40%)`,
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </motion.div>
  );
};
