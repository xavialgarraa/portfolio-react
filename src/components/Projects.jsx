import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { translationsProjects } from "../translations/TranslationProjects";
import { useLanguage } from "../context/LanguageContext";
import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import { SplitWords } from "./SplitWords";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] },
  },
};

const CATEGORIES = ["data-cloud", "cv-ml", "software", "broadcast"];

export const Projects = () => {
  const { language } = useLanguage();
  const t = translationsProjects[language];
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-10">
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

        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label={t.heading}
        >
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            aria-pressed={activeCategory === "all"}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              activeCategory === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary/50"
            }`}
          >
            {t.filterAll}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                activeCategory === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {t.categories[cat]}
            </button>
          ))}
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
          variants={reduce ? undefined : containerVariants}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: false, margin: "-80px" }}
        >
          {filtered.map((project) => (
            <motion.div
              key={project.id}
              variants={reduce ? undefined : cardVariants}
            >
              <ProjectCard project={project} language={language} t={t} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
