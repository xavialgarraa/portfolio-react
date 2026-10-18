import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { GlassCard } from "./GlassCard";
import VeoImg from "../assets/projects/veo.jpg";
import KaraokeImg from "../assets/projects/karaoke.jpg";
import ResacaImg from "../assets/projects/laresaca.jpg";

const PROJECT_IMAGES = {
  "veo-tactical-analysis": VeoImg,
  "custom-karaoke": KaraokeImg,
  "la-resaca-deportiva": ResacaImg,
};

export const ProjectCard = ({ project, language, t }) => {
  const d = project.i18n[language];
  const image = PROJECT_IMAGES[project.id];

  return (
    <GlassCard className="flex h-full flex-col">
      <Link
        to={`/projects/${project.id}`}
        className="flex h-full flex-col focus-visible:outline-none"
      >
        {image && (
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={image}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-primary">
              {t.categories[project.category]}
            </span>
            {project.status === "in-progress" && (
              <span className="rounded border border-border px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                {t.statusInProgress}
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold leading-snug">{d.title}</h3>
          <p className="text-sm text-muted-foreground">{d.summary}</p>

          <ul className="mt-1 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <li
                key={tech}
                className="rounded border border-border px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>

          <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary">
            {t.viewProject}
            <ArrowRight size={14} />
          </span>
        </div>
      </Link>
    </GlassCard>
  );
};
