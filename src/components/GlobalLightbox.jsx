// Visor global: al hacer clic en cualquier imagen, GIF o vídeo "de contenido"
// se abre ampliado, con botón de pantalla completa y navegación (← →) entre
// los elementos de una misma galería (`data-gallery`).
//
// Se excluye lo que ya es un enlace/botón, la navegación, el pie, los logos
// pequeños y las páginas de AxProd (son una app con sus propios controles).
// Para excluir algo a mano: `data-no-zoom`.

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight, Maximize, Minimize, X } from "lucide-react";

const MIN_SIZE = 120;

const eligible = (el) => {
  if (!el || !(el instanceof Element)) return false;
  const media = el.closest("img, video");
  if (!media) return false;
  if (media.closest("a, button, nav, footer, [data-no-zoom]")) return false;
  const r = media.getBoundingClientRect();
  return r.width >= MIN_SIZE && r.height >= MIN_SIZE;
};

const toItem = (el) => ({
  type: el.tagName === "VIDEO" ? "video" : "img",
  src: el.currentSrc || el.src,
  alt: el.getAttribute("alt") || "",
});

export const GlobalLightbox = () => {
  const { pathname } = useLocation();
  const disabled = pathname.startsWith("/axprod");
  const [view, setView] = useState(null); // { items, index }
  const [full, setFull] = useState(false);
  const box = useRef(null);

  const close = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    setView(null);
  }, []);

  const step = useCallback(
    (d) =>
      setView((v) =>
        v && v.items.length > 1
          ? { ...v, index: (v.index + d + v.items.length) % v.items.length }
          : v
      ),
    []
  );

  useEffect(() => {
    if (disabled) return;
    const onOver = (e) => {
      const m = e.target instanceof Element && e.target.closest("img, video");
      if (m) m.style.cursor = eligible(m) ? "zoom-in" : "";
    };
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (!eligible(e.target)) return;
      const media = e.target.closest("img, video");
      const group = media.closest("[data-gallery]");
      const els = group ? [...group.querySelectorAll("img, video")] : [media];
      setView({ items: els.map(toItem), index: Math.max(0, els.indexOf(media)) });
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("click", onClick);
    };
  }, [disabled]);

  useEffect(() => {
    if (!view) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [view, close, step]);

  useEffect(() => {
    const onFs = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  if (!view) return null;
  const item = view.items[view.index];
  const many = view.items.length > 1;

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else box.current?.requestFullscreen?.();
  };

  const btn =
    "absolute z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white";

  return (
    <div
      ref={box}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <button type="button" aria-label="Close" onClick={close} className={`${btn} right-4 top-4`}>
        <X size={22} />
      </button>
      <button
        type="button"
        aria-label={full ? "Exit full screen" : "Full screen"}
        onClick={toggleFull}
        className={`${btn} right-16 top-4`}
      >
        {full ? <Minimize size={22} /> : <Maximize size={22} />}
      </button>
      {many && (
        <>
          <button type="button" aria-label="Previous" onClick={() => step(-1)} className={`${btn} left-4 top-1/2 -translate-y-1/2`}>
            <ChevronLeft size={26} />
          </button>
          <button type="button" aria-label="Next" onClick={() => step(1)} className={`${btn} right-4 top-1/2 -translate-y-1/2`}>
            <ChevronRight size={26} />
          </button>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-white">
            {view.index + 1} / {view.items.length}
          </span>
        </>
      )}
      {item.type === "video" ? (
        <video
          key={item.src}
          src={item.src}
          autoPlay
          loop
          controls
          playsInline
          className="max-h-full max-w-full rounded-lg object-contain"
        />
      ) : (
        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          className="max-h-full max-w-full rounded-lg object-contain"
        />
      )}
    </div>
  );
};
