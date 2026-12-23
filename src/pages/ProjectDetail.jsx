import { useCallback, useRef, useState } from "react";
import { Lightbox } from "../components/Lightbox";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Github, ExternalLink, Instagram, Quote, Youtube } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { translationsProjects } from "../translations/TranslationProjects";
import { projects, getProjectById } from "../data/projects";
import { PROJECT_IMAGES } from "../data/projectImages";
import { PROJECT_MEDIA } from "../data/projectMedia";
import { ProjectIllustration } from "../components/ProjectIllustration";
import { useRevealTargets } from "../lib/useReveal";

const STEPS = [
  { key: "problem", label: "problemLabel" },
  { key: "solution", label: "solutionLabel" },
  { key: "result", label: "resultLabel" },
];

export const ProjectDetail = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const t = translationsProjects[language];
  const project = getProjectById(id);
  const mainRef = useRef(null);
  const [zoom, setZoom] = useState(null); // null | "cover" | índice de galería
  const closeZoom = useCallback(() => setZoom(null), []);
  // todo lo que queda bajo el pliegue aparece al llegar a ello
  useRevealTargets(mainRef, ":scope > div:nth-of-type(2) > *:not(header), :scope > nav", id);

  if (!project) return <Navigate to="/" replace />;

  const d = project.i18n[language];
  // El texto llega hasta donde llega la imagen/ilustración de arriba.
  const wrapW = "max-w-5xl";
  const image = PROJECT_IMAGES[project.id];
  const media = PROJECT_MEDIA[project.id];
  const zoomImages = zoom === "cover" ? [image] : media?.gallery || [];
  const few = (media?.gallery?.length || 0) <= 2;
  const zoomIndex = zoom === "cover" ? 0 : zoom;

  const index = projects.findIndex((p) => p.id === project.id);
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  const primaryLink = project.links?.demo
    ? { href: project.links.demo, Icon: ExternalLink, label: t.linkDemo }
    : project.links?.website
      ? { href: project.links.website, Icon: ExternalLink, label: t.linkWebsite }
      : project.links?.instagram
        ? { href: project.links.instagram, Icon: Instagram, label: t.linkInstagram }
        : null;
  const secondaryLinks = [
    project.links?.youtubeHockey && { href: project.links.youtubeHockey, Icon: Youtube, label: t.linkHockey },
    project.links?.youtubeBasket && { href: project.links.youtubeBasket, Icon: Youtube, label: t.linkBasket },
    project.links?.github && {
      href: project.links.github,
      Icon: Github,
      label: t.linkGithub,
    },
    primaryLink?.href === project.links?.website ? null : project.links?.website && {
      href: project.links.website,
      Icon: ExternalLink,
      label: t.linkWebsite,
    },
  ].filter(Boolean);

  return (
    <div key={project.id} className="page-enter min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      <main ref={mainRef} className="pt-28 pb-24">
        <div className={`${wrapW} mx-auto px-6 mb-6 rise-in`}>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} />
            {t.backToProjects}
          </Link>
        </div>

        <div className={`${wrapW} mx-auto px-6 space-y-12`}>
          <header className="space-y-4">
            <div className="rise-in flex items-center gap-3 text-xs font-mono uppercase tracking-wider" style={{ "--d": "0.05s" }}>
              <span className="text-primary">{t.categories[project.category]}</span>
              {project.status === "in-progress" && (
                <span className="rounded border border-border px-2 py-0.5 text-muted-foreground">
                  {t.statusInProgress}
                </span>
              )}
              <span className="text-muted-foreground">{String(project.year).replace("present", t.yearPresent)}</span>
            </div>
            <h1 className="rise-in section-title text-3xl md:text-5xl" style={{ "--d": "0.1s" }}>{d.title}</h1>
            <p className="rise-in text-muted-foreground text-lg" style={{ "--d": "0.17s" }}>{d.summary}</p>

            {(primaryLink || secondaryLinks.length > 0) && (
              <div className="rise-in flex flex-wrap items-center gap-3 pt-2" style={{ "--d": "0.24s" }}>
                {primaryLink && (
                  <a
                    href={primaryLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cosmic-button inline-flex items-center gap-2"
                  >
                    <primaryLink.Icon size={16} />
                    {primaryLink.label}
                  </a>
                )}
                {secondaryLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-border text-foreground hover:border-primary/50 hover:text-primary transition-colors text-sm font-medium"
                  >
                    <link.Icon size={16} />
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </header>

          {image && !project.illustration && (
            <button
              type="button"
              onClick={() => setZoom("cover")}
              className="rise-in flex w-full cursor-zoom-in justify-center overflow-hidden rounded-xl border border-border bg-card"
              style={{ "--d": "0.3s" }}
            >
              <img src={image} alt="" className="block h-auto max-h-[38rem] w-auto max-w-full object-contain" />
            </button>
          )}

          {project.illustration && (
            <div className="rise-in" style={{ "--d": "0.3s" }}>
              <ProjectIllustration kind={project.illustration} language={language} />
            </div>
          )}

          {(media?.clip || project.video) && (
            <section>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-3">
                {t.videoLabel}
              </h2>
              {media?.clip ? (
                <div className="w-full overflow-hidden rounded-xl border border-border">
                  <video
                    src={media.clip}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-auto"
                  />
                </div>
              ) : (
                <div className="aspect-video w-full overflow-hidden rounded-xl border border-border">
                  <iframe
                    src={project.video}
                    title={d.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </section>
          )}

          {media?.gallery && media.gallery.length > 0 && (
            <section>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-3">
                {t.galleryLabel}
              </h2>
              <div data-gallery className={few ? "flex flex-wrap items-start gap-3" : `grid grid-cols-2 gap-3 ${media.gallery.length % 3 === 0 ? "md:grid-cols-3" : ""}`}>
                {media.gallery.map((src, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setZoom(i)}
                    aria-label={`${t.galleryLabel} ${i + 1}`}
                    className={`${few ? "block w-fit max-w-full" : "aspect-[16/10]"} cursor-zoom-in overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/60`}
                  >
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className={few ? "block h-auto w-auto max-h-60 max-w-full sm:h-64 sm:max-h-none md:h-80" : "h-full w-full object-contain"}
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="stagger space-y-8">
            {STEPS.map((step, i) => (
              <div key={step.key} className="flex gap-4">
                <span className="w-10 shrink-0 font-display font-bold text-2xl text-primary/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-2">
                    {t[step.label]}
                  </h2>
                  <p className="text-foreground/90 leading-relaxed">{d[step.key]}</p>
                </div>
              </div>
            ))}
          </section>

          {d.process?.length > 0 && (
            <section>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-4">
                {t.processLabel}
              </h2>
              <ol className="stagger space-y-4 border-l border-border pl-5">
                {d.process.map((step, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[27px] top-1 h-2.5 w-2.5 rounded-full bg-primary" />
                    <p className="font-semibold">{step.title}</p>
                    <p className="text-foreground/90 leading-relaxed">{step.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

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

          {project.testimonial && (
            <section>
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-primary mb-3">
                {t.testimonialLabel}
              </h2>
              <blockquote className="relative rounded-xl border border-border bg-card/40 p-6">
                <Quote className="absolute top-4 right-4 text-primary/20" size={28} />
                <p className="text-foreground/90 italic leading-relaxed">
                  “{project.testimonial.quote}”
                </p>
                <footer className="mt-3 text-sm text-muted-foreground">
                  {project.testimonial.author}
                  {project.testimonial.role && `, ${project.testimonial.role}`}
                </footer>
              </blockquote>
            </section>
          )}
        </div>

        <nav className="max-w-5xl mx-auto px-6 mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to={`/projects/${prevProject.id}`}
            className="group rounded-xl border border-border p-5 hover:border-primary/50 transition-colors"
          >
            <span className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground mb-1">
              <ArrowLeft size={14} />
              {t.prevProject}
            </span>
            <span className="font-display font-semibold group-hover:text-primary transition-colors">
              {prevProject.i18n[language].title}
            </span>
          </Link>
          <Link
            to={`/projects/${nextProject.id}`}
            className="group rounded-xl border border-border p-5 text-right hover:border-primary/50 transition-colors"
          >
            <span className="flex items-center justify-end gap-2 text-xs uppercase tracking-wider text-muted-foreground mb-1">
              {t.nextProject}
              <ArrowRight size={14} />
            </span>
            <span className="font-display font-semibold group-hover:text-primary transition-colors">
              {nextProject.i18n[language].title}
            </span>
          </Link>
        </nav>
      </main>

      <Footer />
      <Lightbox
        images={zoomImages}
        index={zoomIndex}
        onClose={closeZoom}
        onIndex={setZoom}
      />
    </div>
  );
};
