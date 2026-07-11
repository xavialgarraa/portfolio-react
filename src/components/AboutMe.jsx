import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import CV from "../assets/cv.pdf";
import Foto from "../assets/xavi.jpg";
import { translationsAboutMe } from "../translations/TranslationAboutMe";
import { useLanguage } from "../context/LanguageContext";
import { MotionSection } from "./MotionSection";
import { SplitWords } from "./SplitWords";

const PLAYER_STATS = [
  { key: "CV", value: 92 },
  { key: "ML", value: 88 },
  { key: "WEB", value: 80 },
  { key: "DATA", value: 85 },
  { key: "COM", value: 90 },
  { key: "PRES", value: 88 },
];

// Contador animado al entrar en viewport
function CountUp({ to, duration = 1400 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min((now - t0) / duration, 1);
          setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return <span ref={ref}>{val}</span>;
}

const SPRING = { stiffness: 160, damping: 18 };

export const AboutMe = () => {
  const { language } = useLanguage();
  const t = translationsAboutMe[language];
  const reduce = useReducedMotion();

  // Tilt magnético como las cartas de proyecto
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), SPRING);
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), SPRING);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const handleLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <MotionSection id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <SplitWords
          className="section-title text-3xl md:text-5xl mb-12 text-center"
          segments={[{ text: t.heading }]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 rounded-2xl border border-primary/15 bg-card/40 backdrop-blur-md p-8">
            <h3 className="text-2xl font-semibold">{t.subtitle}</h3>

            <p className="text-muted-foreground leading-relaxed">{t.paragraph1}</p>
            <p className="text-muted-foreground leading-relaxed">{t.paragraph2}</p>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-xs tracking-wider uppercase text-primary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              {t.openBadge}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-center">
              <a href="#contact" className="cosmic-button">
                {t.contact}
              </a>

              <a
                href={CV}
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                {t.downloadCV}
              </a>
            </div>
          </div>

          {/* ── Carta de jugador personal ── */}
          <div>
            <motion.div
              className="pc-scene mx-auto"
              style={
                reduce
                  ? { width: "min(330px, 100%)" }
                  : { rotateX, rotateY, width: "min(330px, 100%)" }
              }
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -12,
                      scale: 1.02,
                      transition: { type: "spring", stiffness: 400, damping: 20 },
                    }
              }
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
            >
              <div className="pc-face pc-static gold">
                <div className="pc-top">
                  <div className="pc-idblock">
                    <span className="pc-rating">
                      <CountUp to={95} />
                    </span>
                    <span className="pc-position">ENG</span>
                  </div>
                  <span className="pc-collection">CAPTAIN</span>
                </div>

                <div className="pcx-photo" aria-hidden>
                  <img src={Foto} alt="" loading="lazy" />
                </div>

                <h3 className="pc-name">Xavi Algarra</h3>
                <p className="pcx-sub">Computer Engineer · UPF Barcelona</p>

                <dl className="pc-stats">
                  {PLAYER_STATS.map(({ key, value }) => (
                    <div key={key} className="pc-stat">
                      <dd className={value >= 90 ? "pc-stat-hot" : ""}>
                        <CountUp to={value} />
                      </dd>
                      <dt>{key}</dt>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
};
