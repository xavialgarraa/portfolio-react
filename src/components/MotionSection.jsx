import { motion, useReducedMotion } from "framer-motion";

/**
 * Sección con fade-in + slide-up al entrar en viewport (una sola vez).
 * Con prefers-reduced-motion renderiza sin animación.
 */
export const MotionSection = ({ children, ...props }) => {
  const reduce = useReducedMotion();

  return (
    <motion.section
      {...props}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
};
