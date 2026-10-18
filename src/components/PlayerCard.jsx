import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  Github,
  ExternalLink,
  Radio,
  PlayCircle,
  RefreshCw,
  Linkedin,
} from "lucide-react";
import VeoImg from "../assets/projects/veo.jpg";
import KaraokeImg from "../assets/projects/karaoke.jpg";
import ResacaImg from "../assets/projects/laresaca.jpg";

const SPRING = { stiffness: 160, damping: 18 };
const HOVER_SPRING = { type: "spring", stiffness: 400, damping: 20 };

// Foto del anverso por proyecto (fallback: monograma)
const PROJECT_IMAGES = {
  VEO: VeoImg,
  KTV: KaraokeImg,
  LRD: ResacaImg,
};

/**
 * Carta de jugador (estilo FUT/Panini) para un proyecto.
 * - Tilt hacia el cursor + elevación con física de muelle en hover
 * - Flip 3D al hacer click / Enter / Espacio (controlado desde Projects)
 * - Al girar en ≥640px la carta se expande en horizontal (.pc-expanded)
 *   y el reverso pasa a dos columnas con toda la info
 */
export const PlayerCard = ({
  proj,
  index,
  total,
  t,
  flipped,
  onFlip,
  animateLayout = true,
}) => {
  const reduce = useReducedMotion();

  // Tilt hacia el cursor (0..1 relativos a la carta)
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), SPRING);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), SPRING);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const handleLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const collection = `${String(index + 1).padStart(2, "0")}/${String(
    total
  ).padStart(2, "0")}`;

  const links = [
    proj.github && { href: proj.github, Icon: Github, label: t.linkGithub },
    proj.linkedin && {
      href: proj.linkedin,
      Icon: Linkedin,
      label: t.linkLinkedin,
    },
    proj.live && { href: proj.live, Icon: Radio, label: t.linkLive },
    proj.website && { href: proj.website, Icon: ExternalLink, label: t.linkWebsite },
    proj.demo && { href: proj.demo, Icon: PlayCircle, label: t.linkDemo },
  ].filter(Boolean);

  return (
    <motion.div
      layout={animateLayout}
      className={`pc-scene${flipped ? " pc-expanded" : ""}`}
      style={reduce || flipped ? undefined : { rotateX, rotateY }}
      whileHover={
        reduce ? undefined : { y: -12, transition: HOVER_SPRING }
      }
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      transition={{ layout: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } }}
    >
      <motion.div
        className="pc-inner"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${proj.cardName} — ${t.flipHint}`}
        onClick={onFlip}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onFlip();
          }
        }}
      >
        {/* ── ANVERSO ── */}
        <div className={`pc-face pc-front ${proj.rarity}`}>
          <div className={`pc-skin ${proj.rarity}`}>
          <div className="pc-top">
            <div className="pc-idblock">
              <span className="pc-rating">{proj.rating}</span>
              <span className="pc-position">{proj.position}</span>
            </div>
            <span className="pc-collection">{collection}</span>
          </div>

          <div className="pc-portrait" aria-hidden>
            {PROJECT_IMAGES[proj.monogram] ? (
              <img
                className="pc-photo"
                src={PROJECT_IMAGES[proj.monogram]}
                alt=""
                loading="lazy"
              />
            ) : (
              <span className="pc-monogram">{proj.monogram}</span>
            )}
            {proj.year && <span className="pc-year">{proj.year}</span>}
          </div>

          <h3 className="pc-name">{proj.cardName}</h3>
          <p className="pc-tagline">{proj.tagline}</p>

          <dl className="pc-facts">
            {proj.facts.map((fact) => (
              <div key={fact.l} className="pc-fact">
                <dd>{fact.v}</dd>
                <dt>{fact.l}</dt>
              </div>
            ))}
          </dl>

          <ul className="pc-tags">
            {proj.tags.slice(0, 4).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <span className="pc-fliphint">
            <RefreshCw size={10} /> {t.flipHint}
          </span>
          </div>
        </div>

        {/* ── REVERSO ── */}
        <div className={`pc-face pc-back ${proj.rarity}`}>
          <div className={`pc-skin ${proj.rarity}`}>
          <div className="pc-top">
            <div className="pc-idblock">
              <span className="pc-rating pc-rating-sm">{proj.rating}</span>
              <span className="pc-position">{proj.position}</span>
            </div>
            <span className="pc-collection">{collection}</span>
          </div>

          <div className="pc-backbody">
            <div className="pc-back-main">
              <h3 className="pc-back-title">{proj.title}</h3>
              <p className="pc-back-subtitle">{proj.subtitle}</p>
              <p className="pc-back-desc">{proj.description}</p>
              {PROJECT_IMAGES[proj.monogram] && (
                <div className="pc-back-photo" aria-hidden>
                  <img
                    src={PROJECT_IMAGES[proj.monogram]}
                    alt=""
                    loading="lazy"
                  />
                </div>
              )}
            </div>

            <div className="pc-back-side">
              {proj.grade && (
                <div className="pc-grade">
                  <span className="pc-grade-n">{proj.grade}</span>
                  <span className="pc-grade-l">/10 · {t.gradeLabel}</span>
                </div>
              )}

              <ul className="pc-tags pc-back-tags">
                {proj.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <span className="pc-type">{proj.type}</span>

              <div className="pc-links">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <link.Icon size={14} />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
