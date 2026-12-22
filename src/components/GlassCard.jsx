/**
 * Caja plana con borde fino. (Antes: cristal con brillo que seguía al ratón.)
 * Se mantiene el nombre para no tocar los sitios que ya la importan.
 */
export const GlassCard = ({ children, className = "" }) => (
  <div className={`relative overflow-hidden rounded-sm border border-border bg-card ${className}`}>
    {children}
  </div>
);
