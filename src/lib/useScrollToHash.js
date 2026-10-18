import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Hace scroll a la sección indicada por el hash de la URL (#projects,
// #contact...) al montar o al cambiar de ruta. Necesario porque el scroll
// automático del navegador llega demasiado pronto: el contenido aún se
// está montando/animando y el elemento no existe todavía en ese instante.
export function useScrollToHash() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");

    const scrollToElement = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const timeout = setTimeout(scrollToElement, 80);
    return () => clearTimeout(timeout);
  }, [hash]);
}
