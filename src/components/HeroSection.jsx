import { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowDown, Github, Linkedin, Download, Cpu, Globe } from "lucide-react";
import CV from "../assets/cv.pdf";
import ProfilePhoto from "../assets/orla.jpg";
import { useLanguage } from "../context/LanguageContext";
import { translationshero } from "../translations/TranslationHero";
import { GlassCard } from "./GlassCard";
import { StatusCard } from "./StatusCard";
import { TerminalCard } from "./TerminalCard";

/* ─────────────────────────────────────────────────────────────
   1. BACKGROUNDS: Partículas, Grid técnico y palabras gigantes
───────────────────────────────────────────────────────────── */
function ParticleField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let W, H, pts = [], raf;
    const primaryRaw =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--primary")
        .trim() || "142 71% 45%";
    const toRgba = (hsl, a) => `hsla(${hsl}, ${a})`;

    const initParticles = () => {
      pts = [];
      const numParticles = window.innerWidth < 768 ? 15 : 35;
      for (let i = 0; i < numParticles; i++) {
        pts.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15,
          r: Math.random() * 1.5 + 0.5,
        });
      }
    };

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      initParticles();
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p) => {
        p.x = (p.x + p.vx + W) % W;
        p.y = (p.y + p.vy + H) % H;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = toRgba(primaryRaw, 0.3);
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="absolute inset-0 w-full h-full z-[1] opacity-60 pointer-events-none"
    />
  );
}

const TechnicalGrid = () => (
  <div
    className="absolute inset-0 z-0 pointer-events-none"
    style={{
      backgroundImage: `linear-gradient(to right, hsl(var(--primary)/0.04) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary)/0.04) 1px, transparent 1px)`,
      backgroundSize: "60px 60px",
      maskImage:
        "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
      WebkitMaskImage:
        "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
    }}
  />
);

const BackgroundWords = () => {
  const words = ["VISION", "DATA", "BUILD", "AI", "FOOTBALL", "DEPLOY"];
  return (
    <div className="absolute inset-0 z-0 overflow-hidden flex flex-wrap justify-center items-center opacity-[0.02] pointer-events-none select-none">
      {words.map((w) => (
        <span
          key={w}
          className="font-display font-bold text-[12vw] leading-none m-4 text-foreground"
        >
          {w}
        </span>
      ))}
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   2. DASHBOARD (Columna derecha)
───────────────────────────────────────────────────────────── */
const ProfileCard = () => (
  <GlassCard className="col-span-2 md:col-span-1 p-4 flex flex-col gap-4">
    <div className="flex justify-between items-center text-[0.65rem] font-mono tracking-widest text-muted-foreground uppercase">
      <span>Profile</span>
      <span className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
        </span>
        Online
      </span>
    </div>
    <div className="w-full aspect-[4/5] rounded-lg overflow-hidden border border-white/10 relative">
      <img
        src={ProfilePhoto}
        alt="Xavi Algarra — graduación UPF"
        className="w-full h-full object-cover object-top filter brightness-95 hover:brightness-110 transition-all duration-500"
      />
      <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.4)] pointer-events-none" />
    </div>
    <div>
      <h2 className="font-display font-bold text-lg text-foreground leading-tight">
        Xavi Algarra
      </h2>
      <p className="font-mono text-xs text-primary mt-1">Computer Engineer</p>
      <p className="font-mono text-[0.65rem] text-muted-foreground mt-2">
        📍 Barcelona, ES
      </p>
    </div>
  </GlassCard>
);

const StackCard = () => {
  const tech = ["Python", "YOLO", "OpenCV", "React", "Node.js", "Git"];
  return (
    <GlassCard className="col-span-2 p-5">
      <div className="flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-muted-foreground uppercase mb-4">
        <Cpu size={12} /> Core Stack
      </div>
      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <span
            key={t}
            className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-foreground hover:border-primary/50 hover:text-primary transition-colors cursor-default"
          >
            {t}
          </span>
        ))}
      </div>
    </GlassCard>
  );
};

/* ─────────────────────────────────────────────────────────────
   3. HERO — claim primero, nombre como firma
───────────────────────────────────────────────────────────── */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const HeroSection = () => {
  const { language } = useLanguage();
  const t = translationshero[language];

  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, -50]);

  // Última palabra del claim con gradiente (deporte./esport./sports.)
  const claimWords = t.claim.split(" ");
  const claimLast = claimWords.pop();
  const claimRest = claimWords.join(" ");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 lg:px-12 overflow-hidden pt-24 pb-12"
    >
      {/* Background */}
      <TechnicalGrid />
      <ParticleField />
      <BackgroundWords />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* ── Columna izquierda: tipografía y CTAs ── */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start text-left"
          variants={reduce ? undefined : stagger}
          initial={reduce ? false : "hidden"}
          animate="visible"
          style={reduce ? undefined : { y: parallaxY }}
        >
          {/* Eyebrow */}
          <motion.div variants={item} className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-primary/60" />
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-primary font-semibold">
              {t.tagline1}
            </span>
          </motion.div>

          {/* CLAIM principal */}
          <motion.h1
            variants={item}
            className="font-display text-[clamp(2.4rem,5vw,4.6rem)] font-bold leading-[1.06] tracking-tight text-foreground mb-6"
          >
            {claimRest}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              {claimLast}
            </span>
          </motion.h1>

          {/* Nombre como firma */}
          <motion.p
            variants={item}
            className="font-display text-3xl md:text-4xl font-bold text-foreground/90 mb-4"
          >
            Xavi Algarra
          </motion.p>

          <motion.p
            variants={item}
            className="text-base md:text-lg text-muted-foreground/80 max-w-xl leading-relaxed mb-8"
          >
            {t.subtext}
          </motion.p>

          {/* Skills */}
          <motion.div variants={item} className="flex flex-wrap gap-3 mb-10">
            {["AI", "Computer Vision", "Sports Analytics", "Full Stack"].map(
              (skill) => (
                <span
                  key={skill}
                  className="text-[0.65rem] font-mono tracking-widest uppercase text-muted-foreground/70 border border-white/10 px-3 py-1 rounded-full"
                >
                  {skill}
                </span>
              )
            )}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-mono text-sm font-semibold tracking-wider uppercase overflow-hidden rounded-lg transition-transform hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10">{t.button}</span>
              <ArrowDown className="relative z-10 w-4 h-4" />
            </a>

            <a
              href={CV}
              download
              className="inline-flex items-center gap-2 px-6 py-4 border border-white/10 hover:border-primary/50 hover:bg-primary/5 rounded-lg font-mono text-xs tracking-widest uppercase text-foreground transition-all"
            >
              <Download size={14} className="text-primary" /> {t.ctaCV}
            </a>

            <div className="flex gap-2">
              <a
                href="https://github.com/xavialgarraa"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-4 border border-white/10 hover:border-primary/50 hover:text-primary rounded-lg transition-all text-muted-foreground"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/xavialgarra/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-4 border border-white/10 hover:border-primary/50 hover:text-primary rounded-lg transition-all text-muted-foreground"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </motion.div>

          {/* Mini métricas */}
          <motion.div
            variants={item}
            className="flex items-center gap-4 mt-10 pt-6 border-t border-white/10 font-mono text-xs tracking-widest uppercase text-muted-foreground"
          >
            <span><b className="text-foreground text-base">3</b> Projects</span>
            <span className="text-primary/50">·</span>
            <span>{t.tagline2}</span>
            <span className="text-primary/50">·</span>
            <span className="text-foreground text-base">∞</span>
          </motion.div>
        </motion.div>

        {/* ── Columna derecha: dashboard ── */}
        <motion.div
          className="lg:col-span-5 grid grid-cols-2 gap-4 w-full max-w-md mx-auto lg:max-w-none"
          initial={reduce ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
          style={reduce ? undefined : { y: parallaxY }}
        >
          <ProfileCard />
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <StatusCard />
            <GlassCard className="flex-grow flex items-center justify-center p-4">
              <Globe
                className="w-14 h-14 text-primary/20 animate-[spin_10s_linear_infinite]"
                strokeWidth={1}
              />
            </GlassCard>
          </div>
          <StackCard />
          <div className="col-span-2">
            <TerminalCard />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
