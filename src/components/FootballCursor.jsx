import { useEffect, useRef } from "react";

/**
 * Pelota de fútbol que sigue al cursor con inercia y rueda al moverse.
 * Canvas fixed con pointer-events: none (no interfiere con clicks).
 * Desactivada en pantallas táctiles y con prefers-reduced-motion.
 */
export const FootballCursor = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf, W, H;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const pos = { x: W / 2, y: H / 2 };
    const target = { ...pos };
    let visible = false;
    let alpha = 0;
    let rot = 0;
    let lastX = pos.x;
    const R = 8; // radio del balón

    const onMove = (e) => {
      // La pelota "persigue" al cursor con un pequeño offset
      target.x = e.clientX + 20;
      target.y = e.clientY + 20;
      visible = true;
    };
    const onLeave = () => {
      visible = false;
    };
    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);

    const draw = () => {
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      rot += (pos.x - lastX) / R; // rueda proporcional al desplazamiento
      lastX = pos.x;
      alpha += ((visible ? 0.9 : 0) - alpha) * 0.1;

      ctx.clearRect(0, 0, W, H);
      if (alpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(pos.x, pos.y);
        ctx.rotate(rot);

        // Cuerpo del balón
        ctx.beginPath();
        ctx.arc(0, 0, R, 0, Math.PI * 2);
        ctx.fillStyle = "#f5f5f4";
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(0,0,0,0.55)";
        ctx.stroke();

        // Pentágono central
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          const px = Math.cos(a) * R * 0.42;
          const py = Math.sin(a) * R * 0.42;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fill();

        // Parches periféricos
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5 + Math.PI / 5;
          ctx.beginPath();
          ctx.arc(
            Math.cos(a) * R * 0.95,
            Math.sin(a) * R * 0.95,
            R * 0.22,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = "rgba(0,0,0,0.7)";
          ctx.fill();
        }
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  );
};
