import { createElement, useRef } from "react";
import { revealClass, useReveal } from "../lib/useReveal";

/** Envuelve un bloque para que aparezca al entrar en pantalla (con retardo opcional en ms). */
export const Reveal = ({ as = "div", delay = 0, variant, className = "", style, children, ...rest }) => {
  const ref = useRef(null);
  const state = useReveal(ref);
  return createElement(
    as,
    {
      ref,
      className: `${className} ${revealClass(state)} ${variant ? `rv-${variant}` : ""}`.trim(),
      style: { "--d": `${delay}ms`, ...style },
      ...rest,
    },
    children
  );
};
