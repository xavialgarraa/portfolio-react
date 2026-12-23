import { useRef } from "react";
import { revealClass, useReveal } from "../lib/useReveal";

/**
 * Sección con el título en una columna lateral fija y el contenido a la derecha.
 * Al entrar en pantalla, el título se «detecta»: un marco de esquinas se fija un instante.
 */
export const Section = ({ id, title, description, children }) => {
  const ref = useRef(null);
  const state = useReveal(ref);
  return (
    <section id={id} className="px-6 py-12 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-8 md:grid-cols-[13rem_minmax(0,1fr)]">
        <header ref={ref} className={`md:sticky md:top-24 md:self-start ${revealClass(state)}`}>
          <h2 className="relative inline-block font-display text-3xl font-bold md:text-4xl">
            {state === "in" && (
              <span aria-hidden="true" className="det-brk"><i /><i /><i /><i /></span>
            )}
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
          )}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
};
