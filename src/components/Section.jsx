/**
 * Sección con el título en una columna lateral fija y el contenido a la derecha.
 * En móvil el título pasa encima.
 */
export const Section = ({ id, title, description, children }) => (
  <section id={id} className="px-6 py-20 md:py-28">
    <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-8 md:grid-cols-[13rem_minmax(0,1fr)]">
      <header className="md:sticky md:top-24 md:self-start">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
        )}
      </header>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);
