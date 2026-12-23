import { useEffect, useRef, useState } from "react";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import CV_CA from "../assets/cv-ca.pdf";
import CV_ES from "../assets/cv-es.pdf";
import CV_EN from "../assets/cv-en.pdf";
import { useLanguage } from "../context/LanguageContext";
import { translationshero } from "../translations/TranslationHero";
import { PitchCanvas } from "./PitchCanvas";

const EGG = {
  ca: { win: "Hat-trick. Parlem?" },
  es: { win: "Hat-trick. ¿Hablamos?" },
  en: { win: "Hat-trick. Shall we talk?" },
};

const CV_BY_LANG = { ca: CV_CA, es: CV_ES, en: CV_EN };

/** Sube de 0 a `to` cuando empieza la animación; con movimiento reducido muestra el valor final. */
const useCountUp = (to, delayMs, durationMs = 700) => {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf;
    setV(0);
    const timer = setTimeout(() => {
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / durationMs);
        setV(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delayMs);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [to, delayMs, durationMs]);
  return v;
};

/**
 * Caja de detección alrededor de una palabra: marco con cuatro tiradores,
 * etiqueta «clase confianza» y confianza que sube al fijarse la caja.
 */
const Detection = ({ cls, conf, delay, tone, children }) => {
  const value = useCountUp(conf, Math.round(delay * 1000) + 150);
  return (
    <span className="relative inline-block px-3 py-1">
      <span className="hero-name relative">{children}</span>
      <span
        aria-hidden="true"
        className={`det-frame pointer-events-none absolute inset-0 border-[3px] ${tone.border}`}
        style={{ "--d": `${delay}s` }}
      >
        {["-left-[7px] -top-[7px]", "-right-[7px] -top-[7px]", "-bottom-[7px] -left-[7px]", "-bottom-[7px] -right-[7px]"].map(
          (pos) => (
            <i key={pos} className={`absolute h-[11px] w-[11px] ${tone.bg} ${pos}`} />
          )
        )}
        <b className={`absolute -top-[2.1rem] left-[-3px] whitespace-nowrap ${tone.bg} px-2 py-1 font-mono text-sm font-medium not-italic leading-none tracking-normal text-[#12201a]`}>
          {cls} {value.toFixed(2)}
        </b>
      </span>
    </span>
  );
};

/**
 * Hero «detección»: el nombre queda enmarcado por cajas de detección tipo YOLO
 * sobre las líneas de un campo (guiño al TFG de visión por computador).
 */
export const HeroSection = () => {
  const { language } = useLanguage();
  const t = translationshero[language];
  const [goals, setGoals] = useState(0);
  const contentRef = useRef(null);

  // profundidad: al bajar, el contenido del hero sube y se desvanece
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = contentRef.current;
        if (!el) return;
        const p = Math.min(1, window.scrollY / 520);
        el.style.transform = `translate3d(0, ${p * -40}px, 0)`;
        el.style.opacity = String(1 - p * 0.9);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  const egg = EGG[language] || EGG.es;

  return (
    <section
      id="hero"
      className="relative flex min-h-[min(100svh,880px)] flex-col justify-center overflow-hidden bg-pitch px-10 pb-8 pt-20 text-white md:pb-28 md:pt-40"
    >
      {/* Campo */}
      {/* Móvil: el campo es un panel apaisado 3:2 bajo el texto. Escritorio: fondo de todo el hero. */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative order-last mt-6 aspect-[16/10] w-full md:absolute md:inset-x-7 md:bottom-4 md:top-[4.5rem] md:mt-0 md:aspect-auto md:w-auto"
      >
        <div className="pitch-fade absolute inset-0 border-2 border-white/25" />
        <div className="pitch-center absolute inset-y-0 left-1/2 border-l-2 border-white/25" />
        <PitchCanvas onGoal={setGoals} />
        <div className="pitch-fade absolute left-1/2 top-1/2 aspect-square w-[clamp(90px,18vw,180px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/25" />
      </div>

{goals > 0 && (
        <p className="absolute bottom-8 right-10 z-10 text-sm font-medium text-white/90">
          {goals >= 3 ? (
            <a href="#contact" className="bg-signal px-3 py-2 font-semibold text-[#12201a] hover:opacity-90">
              {egg.win}
            </a>
          ) : (
            <span aria-live="polite">{goals}/3</span>
          )}
        </p>
      )}

      <div ref={contentRef} className="relative mx-auto w-full max-w-6xl">
        <p className="hero-rise mb-10 text-sm text-white/85 md:mb-20 md:text-base" style={{ "--d": "0.3s" }}>
          {t.tagline1}
        </p>

        <h1 className="mb-7 flex flex-wrap gap-x-4 gap-y-8 font-display text-[clamp(2.4rem,10vw,8.5rem)] md:mb-10 md:gap-x-8 md:gap-y-10 font-extrabold leading-none tracking-tight">
          <Detection cls="data" conf={0.97} delay={0.8} tone={{ border: "border-signal", bg: "bg-signal" }}>Xavi</Detection>
          <Detection cls="cloud" conf={0.94} delay={1.05} tone={{ border: "border-ice", bg: "bg-ice" }}>Algarra</Detection>
        </h1>

        <p className="hero-rise mb-6 max-w-xl text-[0.95rem] leading-relaxed text-white/90 max-md:[@media(max-height:680px)]:hidden md:mb-9 md:text-lg" style={{ "--d": "1.6s" }}>
          {t.description}
        </p>

        <div className="hero-rise flex flex-wrap items-center gap-2 md:gap-3" style={{ "--d": "1.75s" }}>
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 bg-white px-4 py-2.5 text-sm font-semibold md:px-5 md:py-3 md:text-base text-[#12201a] transition-opacity hover:opacity-90"
          >
            {t.button}
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
          <a
            href={CV_BY_LANG[language] || CV_EN}
            download
            className="group inline-flex items-center gap-2 border border-white/60 px-4 py-2.5 text-sm font-semibold md:px-5 md:py-3 md:text-base transition-colors hover:bg-white hover:text-[#12201a]"
          >
            <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            {t.ctaCV}
          </a>
          <a
            href="https://github.com/xavialgarraa"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 text-white/80 transition-colors hover:text-white md:p-3"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/xavialgarra/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 text-white/80 transition-colors hover:text-white md:p-3"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
