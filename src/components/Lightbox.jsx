import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/** Visor a pantalla completa: Esc cierra, flechas navegan, clic fuera cierra. */
export const Lightbox = ({ images, index, onClose, onIndex }) => {
  const open = index !== null && index !== undefined;
  const count = images.length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onIndex((index + 1) % count);
      else if (e.key === "ArrowLeft") onIndex((index - 1 + count) % count);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, index, count, onClose, onIndex]);

  if (!open) return null;

  const btn =
    "absolute z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80";

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 p-3 md:p-8"
      onClick={onClose}
    >
      <button type="button" aria-label="Cerrar" onClick={onClose} className={`${btn} right-3 top-3 md:right-5 md:top-5`}>
        <X size={22} />
      </button>
      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Anterior"
            onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + count) % count); }}
            className={`${btn} left-2 top-1/2 -translate-y-1/2 md:left-5`}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type="button"
            aria-label="Siguiente"
            onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % count); }}
            className={`${btn} right-2 top-1/2 -translate-y-1/2 md:right-5`}
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}
      <img
        src={images[index]}
        alt=""
        className="max-h-full max-w-full bg-white object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      {count > 1 && (
        <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded bg-black/60 px-2 py-1 font-mono text-xs text-white">
          {index + 1} / {count}
        </p>
      )}
    </div>
  );
};
