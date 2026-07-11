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
          className="flex flex-wrap justify-center gap-10"
          variants={reduce ? undefined : containerVariants}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {t.items.map((proj, idx) => (
            <motion.div
              key={proj.monogram}
              variants={reduce ? undefined : cardVariants}
            >
              <PlayerCard proj={proj} index={idx} total={t.items.length} t={t} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
