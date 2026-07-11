import { motion, useReducedMotion } from "framer-motion";

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" },
  }),
};

/**
 * Título de sección que revela palabra a palabra con slide-up.
 * segments: [{ text, className }] — permite palabras resaltadas (text-primary).
 * Con prefers-reduced-motion renderiza estático.
 */
export const SplitWords = ({ segments, className }) => {
  const reduce = useReducedMotion();
  let index = 0;

  if (reduce) {
    return (
      <h2 className={className}>
        {segments.map((seg, s) => (
          <span key={s} className={seg.className}>
            {seg.text}
            {s < segments.length - 1 ? " " : ""}
          </span>
        ))}
      </h2>
    );
  }

  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      aria-label={segments.map((s) => s.text).join(" ")}
    >
      {segments.map((seg, s) => {
        const words = seg.text.split(" ");
        return words.map((word, w) => {
          const i = index++;
          const isLast = s === segments.length - 1 && w === words.length - 1;
          return (
            <motion.span
              key={`${s}-${w}`}
              custom={i}
              variants={wordVariants}
              className={seg.className}
              style={{ display: "inline-block", whiteSpace: "pre" }}
              aria-hidden
            >
              {word + (isLast ? "" : " ")}
            </motion.span>
          );
        });
      })}
    </motion.h2>
  );
};
