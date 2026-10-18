import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { StarBackground } from "../components/StarBackground";
import { useLanguage } from "../context/LanguageContext";
import { translationsProjects } from "../translations/TranslationProjects";
import { getProjectById } from "../data/projects";

export const ProjectDetail = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const t = translationsProjects[language];
  const project = getProjectById(id);

  if (!project) return <Navigate to="/" replace />;

  const d = project.i18n[language];
  const links = [
    project.links?.github && {
      href: project.links.github,
      Icon: Github,
      label: t.linkGithub,
    },
    project.links?.demo && {
      href: project.links.demo,
      Icon: ExternalLink,
      label: t.linkDemo,
    },
    project.links?.website && {
      href: project.links.website,
      Icon: ExternalLink,
      label: t.linkWebsite,
    },
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <StarBackground />
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24 space-y-10">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft size={16} />
          {t.backToProjects}
        </Link>

        <header className="space-y-3">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-wider">
            <span className="text-primary">{t.categories[project.category]}</span>
            {project.status === "in-progress" && (
              <span className="rounded border border-border px-2 py-0.5 text-muted-foreground">
                {t.statusInProgress}
              </span>
            )}
            <span className="text-muted-foreground">{project.year}</span>
          </div>
          <h1 className="section-title text-3xl md:text-4xl">{d.title}</h1>
          <p className="text-muted-foreground text-lg">{d.summary}</p>
        </header>

        <section className="space-y-6">
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-2">
              {t.problemLabel}
            </h2>
            <p className="text-foreground/90 leading-relaxed">{d.problem}</p>
          </div>
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-2">
              {t.solutionLabel}
            </h2>
            <p className="text-foreground/90 leading-relaxed">{d.solution}</p>
          </div>
          <div>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-2">
              {t.resultLabel}
            </h2>
            <p className="text-foreground/90 leading-relaxed">{d.result}</p>
          </div>
        </section>

        <section>
          <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-2">
            {t.stackLabel}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-border px-2.5 py-1 text-xs uppercase tracking-wider text-muted-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {links.length > 0 && (
          <section>
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-2">
              {t.linksLabel}
            </h2>
            <div className="flex flex-wrap gap-5">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
                >
                  <link.Icon size={16} />
                  {link.label}
                </a>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};
