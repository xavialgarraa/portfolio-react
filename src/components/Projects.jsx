import { useMemo, useState } from "react";
import { translationsProjects } from "../translations/TranslationProjects";
import { useLanguage } from "../context/LanguageContext";
import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

const CATEGORIES = ["data-cloud", "cv-ml", "software", "broadcast"];

export const Projects = () => {
  const { language } = useLanguage();
  const t = translationsProjects[language];
  const [activeCategory, setActiveCategory] = useState("all");
  const [touched, setTouched] = useState(false);

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const tab = (key, label) => (
    <button
      key={key}
      type="button"
      onClick={() => { setActiveCategory(key); setTouched(true); }}
      aria-pressed={activeCategory === key}
      className={`border-b-2 pb-1 text-sm font-medium transition-colors ${
        activeCategory === key
          ? "border-primary text-foreground"
          : "border-transparent text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );

  return (
    <Section id="projects" title={t.heading} description={t.description}>
      <div className="mb-3 flex flex-wrap gap-x-6 gap-y-3" role="group" aria-label={t.heading}>
        {tab("all", t.filterAll)}
        {CATEGORIES.map((cat) => tab(cat, t.categories[cat]))}
      </div>

      <div className="border-t border-border pt-2">
        {filtered.map((project, i) => (
          <Reveal
            key={project.id}
            delay={Math.min(i, 5) * 70}
            className={touched && i < 6 ? "row-enter" : ""}
          >
            <ProjectCard project={project} language={language} t={t} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
};
