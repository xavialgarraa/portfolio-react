import { useEffect, useState } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const VIEW_MARGIN = "0px 0px -8% 0px";

/**
 * Aparición al hacer scroll. El estado empieza en "init" (visible: es lo que ve el HTML
 * prerenderizado y lo que ve quien ya tiene el elemento en pantalla al cargar). Solo si el
 * elemento está por debajo del pliegue pasa a "hidden" y, al entrar en pantalla, a "in".
 */
export function useReveal(ref) {
  const [state, setState] = useState("init");
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92 && r.bottom > 0) return;
    setState("hidden");
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setState("in"); io.disconnect(); } },
      { rootMargin: VIEW_MARGIN, threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return state;
}

export const revealClass = (state) => (state === "hidden" ? "rv" : state === "in" ? "rv in" : "");

/**
 * Igual, pero sobre los elementos que casan con `selector` dentro de `ref.current`
 * (para páginas con mucho contenido ya escrito, sin tocar cada bloque).
 */
export function useRevealTargets(ref, selector, dep) {
  useEffect(() => {
    const root = ref.current;
    if (!root || reduced()) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { rootMargin: VIEW_MARGIN, threshold: 0.05 }
    );
    root.querySelectorAll(selector).forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.classList.add("rv");
      io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dep]);
}
