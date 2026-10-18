import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { translationsProjects } from "../translations/TranslationProjects";
import { useLanguage } from "../context/LanguageContext";
import { PlayerCard } from "./PlayerCard";
import { SplitWords } from "./SplitWords";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
  },
};

export const Projects = () => {
  const { language } = useLanguage();
  const t = translationsProjects[language];
  const reduce = useReducedMotion();

  // Solo una carta girada a la vez; la girada se expande a lo ancho
  const [flippedId, setFlippedId] = useState(null);

  // En móvil la expansión no cambia el tamaño: sin animaciones de layout
  // (evita el "encogimiento" de un instante al cerrar la carta)
  const [isDesktop, setIsDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const animateLayout = isDesktop && !reduce;

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-12">
        <SplitWords
          className="section-title text-4xl md:text-5xl"
          segments={[
            { text: t.heading },
            { text: t.highlight, className: "text-primary" },
          ]}
        />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {t.description}
        </p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-10 justify-items-center max-w-4xl mx-auto"
          variants={reduce ? undefined : containerVariants}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {t.items.map((proj, idx) => {
            const flipped = flippedId === proj.monogram;
            // La carta expandida conserva su fila: se ordena justo antes
            // de su pareja de fila y ocupa las dos columnas
            const order = flipped ? Math.floor(idx / 2) * 4 - 1 : idx * 2;
            return (
              <motion.div
                key={proj.monogram}
                layout={animateLayout}
                variants={reduce ? undefined : cardVariants}
                className={flipped ? "sm:col-span-2" : ""}
                style={{ order }}
              >
                <PlayerCard
                  proj={proj}
                  index={idx}
                  total={t.items.length}
                  t={t}
                  flipped={flipped}
                  onFlip={() =>
                    setFlippedId((f) => (f === proj.monogram ? null : proj.monogram))
                  }
                  animateLayout={animateLayout}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
