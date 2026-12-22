import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_IMAGES } from "../data/projectImages";

/** Fila de proyecto: año, título y resumen, área y miniatura. */
export const ProjectCard = ({ project, language, t }) => {
  const d = project.i18n[language];
  const image = PROJECT_IMAGES[project.id];
  const year = String(project.year).slice(0, 4);

  return (
    <Link
      to={`/projects/${project.id}`}
      className="group grid grid-cols-[3.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-3 border-b border-border py-6 transition-colors hover:bg-foreground/[0.04] sm:grid-cols-[4rem_minmax(0,1fr)_9rem] md:grid-cols-[4rem_minmax(0,1fr)_9rem_7rem] md:gap-x-6"
    >
      <span className="pt-1 font-mono text-sm tabular-nums text-muted-foreground">
        {year}
      </span>

      <div className="min-w-0">
        <h3 className="flex items-start gap-2 text-xl font-bold leading-snug tracking-tight md:text-2xl">
          {d.title}
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
        </h3>
        <p className="mt-1.5 max-w-2xl text-muted-foreground">{d.summary}</p>
        <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {project.stack.slice(0, 4).join(" · ")}
        </p>
      </div>

      <div className="col-start-2 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider sm:col-start-3 sm:flex-col sm:items-start">
        <span className="text-primary">{t.categories[project.category]}</span>
        {project.status === "in-progress" && (
          <span className="border border-border px-1.5 py-0.5 text-muted-foreground">
            {t.statusInProgress}
          </span>
        )}
      </div>

      {image && (
        <div className="hidden aspect-[4/3] w-full overflow-hidden border border-border md:block">
          <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
      )}
    </Link>
  );
};
