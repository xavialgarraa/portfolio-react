import { Link } from "react-router-dom";
import { PROJECT_IMAGES, PROJECT_THUMBS } from "../data/projectImages";

/**
 * Fila de proyecto. Al pasar el ratón se enmarca con una caja de detección
 * (mismo motivo que el hero) etiquetada con su área.
 */
export const ProjectCard = ({ project, language, t }) => {
  const d = project.i18n[language];
  const image = PROJECT_THUMBS[project.id] || PROJECT_IMAGES[project.id];
  const year = String(project.year).slice(0, 4);
  const inProgress = project.status === "in-progress";

  return (
    <Link
      to={`/projects/${project.id}`}
      className="group relative -mx-3 grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-x-4 gap-y-3 border-b border-border px-3 py-6 outline-2 -outline-offset-2 outline-transparent transition-[outline-color] hover:z-10 hover:outline hover:outline-primary focus-visible:outline focus-visible:outline-primary md:grid-cols-[3.5rem_minmax(0,1fr)_7.5rem] md:gap-x-6"
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 hidden -translate-y-full bg-primary px-2 py-1 text-xs font-medium leading-none text-primary-foreground group-hover:block group-focus-visible:block"
      >
        {t.categories[project.category]}
      </span>

      <span className="pt-1 text-sm tabular-nums text-muted-foreground transition-colors duration-300 group-hover:text-primary">{year}</span>

      <div className="min-w-0">
        <h3 className="text-xl font-bold leading-snug transition-transform duration-300 ease-out group-hover:translate-x-1.5 md:text-2xl">
          {d.title}
          {inProgress && (
            <span className="ml-3 align-middle rounded-sm bg-foreground/10 px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
              {t.statusInProgress}
            </span>
          )}
        </h3>
        <p className="mt-1.5 max-w-2xl text-muted-foreground">{d.summary}</p>
        <p className="mt-3 text-sm text-muted-foreground/80">{project.stack.slice(0, 4).join(", ")}</p>
      </div>

      {image && (
        <div className="col-start-2 aspect-[4/3] w-32 overflow-hidden border border-border md:col-start-3 md:w-full">
          <img src={image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]" />
        </div>
      )}
    </Link>
  );
};
