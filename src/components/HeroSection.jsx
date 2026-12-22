import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import CV_CA from "../assets/cv-ca.pdf";
import CV_ES from "../assets/cv-es.pdf";
import CV_EN from "../assets/cv-en.pdf";
import { useLanguage } from "../context/LanguageContext";
import { translationshero } from "../translations/TranslationHero";
import { projects } from "../data/projects";

const CV_BY_LANG = { ca: CV_CA, es: CV_ES, en: CV_EN };

const PIPELINE = ["raw data", "clean", "model", "report"];

/**
 * Hero «detección»: el nombre aparece dentro de cajas de detección tipo YOLO
 * sobre las líneas de un campo (referencia al TFG de visión por computador).
 */
export const HeroSection = () => {
  const { language } = useLanguage();
  const t = translationshero[language];

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#1f5c3d] px-6 pb-16 pt-28 text-white md:pb-24 md:pt-36"
    >
      {/* Líneas del campo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 top-20 border-2 border-white/30">
        <div className="absolute inset-y-0 left-1/2 border-l-2 border-white/30" />
        <div className="absolute left-1/2 top-1/2 aspect-square w-[clamp(90px,18vw,180px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/30" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <p className="mb-14 font-mono text-xs uppercase tracking-wider text-white/80 md:mb-16">
          {t.tagline1}
        </p>

        <h1 className="mb-8 flex flex-wrap gap-x-6 gap-y-8 font-display text-[clamp(3.2rem,11vw,8.5rem)] font-extrabold leading-none tracking-tight">
          <span className="det-box relative px-3 py-1 outline outline-[3px] outline-[#ffd23f]">
            <em className="absolute -top-6 left-[-3px] bg-[#ffd23f] px-2 py-1 font-mono text-xs not-italic leading-none text-[#12201a]">
              persona 0.97
            </em>
            Xavi
          </span>
          <span className="det-box relative px-3 py-1 outline outline-[3px] outline-[#4de0ff]">
            <em className="absolute -top-6 left-[-3px] bg-[#4de0ff] px-2 py-1 font-mono text-xs not-italic leading-none text-[#12201a]">
              id 7
            </em>
            Algarra
          </span>
        </h1>

        <p className="mb-8 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
          {t.description}
        </p>

        <div className="mb-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-sm font-medium uppercase tracking-wide text-[#12201a] transition-opacity hover:opacity-90"
          >
            {t.button}
            <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href={CV_BY_LANG[language] || CV_EN}
            download
            className="inline-flex items-center gap-2 border border-white/60 px-5 py-3 font-mono text-sm font-medium uppercase tracking-wide transition-colors hover:bg-white hover:text-[#12201a]"
          >
            <Download className="h-4 w-4" />
            {t.ctaCV}
          </a>
          <a
            href="https://github.com/xavialgarraa"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-3 text-white/80 transition-colors hover:text-white"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/xavialgarra/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-3 text-white/80 transition-colors hover:text-white"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/30 pt-5 font-mono text-xs uppercase tracking-wider text-white/80">
          {PIPELINE.map((step, i) => (
            <span key={step} className="flex items-center gap-3">
              {step}
              {i < PIPELINE.length - 1 && <span aria-hidden="true">→</span>}
            </span>
          ))}
          <span className="ml-auto">{projects.length} {language === "en" ? "projects" : language === "ca" ? "projectes" : "proyectos"}</span>
        </div>
      </div>
    </section>
  );
};
