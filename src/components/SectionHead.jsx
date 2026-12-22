/**
 * Cabecera de sección: filete superior, etiqueta mono con el dato real
 * de la sección (p. ej. número de proyectos) y título alineado a la izquierda.
 */
export const SectionHead = ({ label, title, highlight, description }) => (
  <header className="mb-10 border-t-2 border-foreground pt-4">
    {label && (
      <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
    )}
    <h2 className="section-title text-4xl md:text-6xl">
      {title}
      {highlight && <> <span className="text-primary">{highlight}</span></>}
    </h2>
    {description && (
      <p className="mt-4 max-w-2xl text-muted-foreground">{description}</p>
    )}
  </header>
);
