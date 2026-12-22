import { useMemo, useState } from "react";
import { translationsProjects } from "../translations/TranslationProjects";
import { useLanguage } from "../context/LanguageContext";
import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHead } from "./SectionHead";

const CATEGORIES = ["data-cloud", "cv-ml", "software", "broadcast"];

export const Projects = () => {
  const { language } = useLanguage();
  const t = translationsProjects[language];
  const [activeCategory, setActiveCategory] = useState("all");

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
      onClick={() => setActiveCategory(key)}
      aria-pressed={activeCategory === key}
      className={`border-b-2 pb-1 font-mono text-xs uppercase tracking-wider transition-colors ${
        activeCategory === key
          ? "border-primary text-foreground"
          : "border-transparent text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          label={`${filtered.length} / ${projects.length}`}
          title={t.heading}
          description={t.description}
        />

        <div className="mb-2 flex flex-wrap gap-x-6 gap-y-3" role="group" aria-label={t.heading}>
          {tab("all", t.filterAll)}
          {CATEGORIES.map((cat) => tab(cat, t.categories[cat]))}
        </div>

        <div className="border-t border-border">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} language={language} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
};
