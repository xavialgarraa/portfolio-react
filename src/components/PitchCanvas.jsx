import { useEffect, useRef } from "react";

/* Equipo local en 4-3-3 sobre la mitad izquierda; el visitante es el espejo. */
const SIDE = [
  [0.04, 0.5],
  [0.17, 0.14], [0.17, 0.38], [0.17, 0.62], [0.17, 0.86],
  [0.31, 0.26], [0.31, 0.5], [0.31, 0.74],
  [0.43, 0.18], [0.45, 0.5], [0.43, 0.82],
];
const CORAL = "#ff7a59";
const ICE = "#b9e4ff";
const BALL = "#ffd23f";
const INK = "#12201a";
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * Campo interactivo del hero.
 * 1) Al cargar solo hay un balón detectado, con un pulso suave que invita a tocarlo.
 * 2) Al tocarlo, una onda sale del balón y «detecta» a los 22 jugadores (caja + id).
 * 3) Desde ahí el campo está vivo: los jugadores se mueven con el balón.
 * 4) Meter gol en cualquiera de las dos porterías suma; `onGoal` avisa al hero.
 */
export const PitchCanvas = ({ onGoal }) => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let W = 0, H = 0, dpr = 1, raf = 0, visible = true, last = start, goals = 0;
    // activación: la onda parte de donde estaba el balón cuando se tocó
    const wave = { on: reduce, at: 0, cx: 0, cy: 0 };

    const players = [];
    SIDE.forEach(([x, y], i) => {
      [0, 1].forEach((team) => {
        players.push({
          id: team === 0 ? i + 1 : i + 12,
          team,
          bx: team === 0 ? x : 1 - x,
          by: y,
          ph: Math.random() * 6.28,
          fx: 0.25 + Math.random() * 0.25,
          fy: 0.2 + Math.random() * 0.25,
          detected: reduce ? -100 : -1,
          // cuánto se desplaza hacia el balón: portero poco, delanteros mucho
          pull: i === 0 ? 0.06 : i <= 4 ? 0.22 : i <= 7 ? 0.3 : 0.36,
          x: -1, y: -1,
        });
      });
    });
    const ball = { x: 0, y: 0, vx: 0, vy: 0, r: 7, scored: false, goalAt: 0, trail: [] };
    const mouse = { x: -999, y: -999, vx: 0, vy: 0 };

    const resetBall = () => {
      ball.x = W * 0.72; ball.y = H * 0.6;
      ball.vx = -0.45; ball.vy = -0.1;
      ball.scored = false; ball.trail.length = 0;
    };

    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      W = r.width; H = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      if (!ball.x || ball.x > W || ball.y > H) resetBall();
      if (reduce) frame(performance.now());
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      mouse.vx = x - mouse.x > 200 || mouse.x < -900 ? 0 : x - mouse.x;
      mouse.vy = y - mouse.y > 200 || mouse.x < -900 ? 0 : y - mouse.y;
      mouse.x = x; mouse.y = y;
    };
    const onLeave = () => { mouse.x = -999; mouse.y = -999; };

    const label = (text, x, y, color, alpha) => {
      ctx.font = '11px "Spline Sans Mono", ui-monospace, monospace';
      const w = ctx.measureText(text).width + 10;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fillRect(x, y - 16, w, 16);
      ctx.fillStyle = INK;
      ctx.fillText(text, x + 5, y - 4);
      ctx.globalAlpha = 1;
    };
    const box = (x, y, w, h, color, alpha, text) => {
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);
      ctx.globalAlpha = 1;
      if (text) label(text, x - 1, y, color, alpha);
    };

    function frame(now) {
      const dt = clamp((now - last) / 16.67, 0.3, 2.5);
      last = now;
      const t = (now - start) / 1000;
      const goalTop = H * 0.41, goalBot = H * 0.59;

      /* — física del balón — */
      if (!reduce) {
        ball.x += ball.vx * dt; ball.y += ball.vy * dt;
        const fr = Math.pow(0.986, dt);
        ball.vx *= fr; ball.vy *= fr;
        if (!ball.scored) {
          const dx = ball.x - mouse.x, dy = ball.y - mouse.y, d = Math.hypot(dx, dy), R = 60;
          if (d < R && d > 0.01) {
            if (!wave.on) { wave.on = true; wave.at = t; wave.cx = ball.x; wave.cy = ball.y; }
            const f = 1 - d / R;
            ball.vx += (dx / d) * f * 2.4 + mouse.vx * 0.12 * f;
            ball.vy += (dy / d) * f * 2.4 + mouse.vy * 0.12 * f;
            const sp = Math.hypot(ball.vx, ball.vy);
            if (sp > 15) { ball.vx *= 15 / sp; ball.vy *= 15 / sp; }
          }
          const inGoalY = ball.y > goalTop && ball.y < goalBot;
          if (ball.x < ball.r || ball.x > W - ball.r) {
            if (inGoalY) {
              ball.scored = true; ball.goalAt = now;
              ball.side = ball.x < W / 2 ? 0 : 1;
              goals += 1;
              onGoal?.(goals);
            } else {
              ball.x = ball.x < W / 2 ? ball.r : W - ball.r;
              ball.vx *= -0.8;
            }
          }
          if (ball.y < ball.r) { ball.y = ball.r; ball.vy *= -0.8; }
          if (ball.y > H - ball.r) { ball.y = H - ball.r; ball.vy *= -0.8; }
        } else if (now - ball.goalAt > 1300) {
          resetBall();
        }
        ball.trail.push([ball.x, ball.y]);
        if (ball.trail.length > 16) ball.trail.shift();
        mouse.vx *= 0.6; mouse.vy *= 0.6;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      /* — porterías — */
      ctx.strokeStyle = "rgba(255,255,255,0.4)";
      ctx.lineWidth = 2;
      ctx.strokeRect(-2, goalTop, 18, goalBot - goalTop);
      ctx.strokeRect(W - 16, goalTop, 18, goalBot - goalTop);

      /* — onda de detección desde el balón — */
      const maxR = Math.hypot(W, H);
      const wp = wave.on && !reduce ? clamp((t - wave.at) / 1.5, 0, 1) : 0;
      const waveR = (1 - Math.pow(1 - wp, 2.2)) * maxR;
      if (wp > 0 && wp < 1) {
        ctx.strokeStyle = `rgba(255,255,255,${0.55 * (1 - wp)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(wave.cx, wave.cy, waveR, 0, 6.283);
        ctx.stroke();
      }

      /* — jugadores — */
      for (const pl of players) {
        const wob = reduce ? 0 : 0.01;
        const bnx = ball.x / W, bny = ball.y / H;
        const tx = (pl.bx + Math.sin(t * pl.fx + pl.ph) * wob + (reduce ? 0 : (bnx - pl.bx) * pl.pull)) * W;
        const ty = (pl.by + Math.cos(t * pl.fy + pl.ph) * wob * 1.6 + (reduce ? 0 : (bny - pl.by) * pl.pull * 0.9)) * H;
        // suavizado: la formación se mueve como un bloque, sin saltos
        if (pl.x < 0 || reduce) { pl.x = tx; pl.y = ty; }
        else { const k = 1 - Math.pow(0.94, dt); pl.x += (tx - pl.x) * k; pl.y += (ty - pl.y) * k; }
        if (pl.detected < 0 && wave.on && !reduce && Math.hypot(pl.x - wave.cx, pl.y - wave.cy) <= waveR) pl.detected = t;
        if (pl.detected < 0) continue;

        const color = pl.team === 0 ? CORAL : ICE;
        ctx.globalAlpha = clamp((t - pl.detected) / 0.4, 0, 1);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pl.x, pl.y, 2.6, 0, 6.283);
        ctx.fill();
        ctx.globalAlpha = 1;

        let a = 0;
        if (pl.detected >= 0 && t - pl.detected < 1) a = Math.max(a, 1 - (t - pl.detected));
        const dm = Math.hypot(pl.x - mouse.x, pl.y - mouse.y);
        if (dm < 90) a = Math.max(a, 1 - dm / 90);
        if (a > 0.02) box(pl.x - 7, pl.y - 13, 14, 26, color, a, `#${pl.id}`);
      }

      /* — balón — */
      if (t > 0.9 || reduce) {
        // antes de tocarlo, un pulso suave cada pocos segundos invita a interactuar
        if (!wave.on) {
          const k = ((t - 1.5) % 3.5) / 1.4;
          if (t > 1.5 && k < 1) {
            ctx.strokeStyle = `rgba(255,210,63,${0.6 * (1 - k)})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, 14 + k * 30, 0, 6.283);
            ctx.stroke();
          }
        }
        ball.trail.forEach(([tx, ty], i) => {
          ctx.fillStyle = `rgba(255,210,63,${(i / ball.trail.length) * 0.35})`;
          ctx.beginPath();
          ctx.arc(tx, ty, ball.r * (0.4 + (i / ball.trail.length) * 0.5), 0, 6.283);
          ctx.fill();
        });
        ctx.fillStyle = "#fff";
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.r, 0, 6.283);
        ctx.fill();
        ctx.stroke();
        box(ball.x - 15, ball.y - 15, 30, 30, BALL, 1, ball.scored ? "goal 0.99" : "ball 0.98");
      }

      /* — destello de gol — */
      if (ball.scored) {
        const k = clamp((now - ball.goalAt) / 1300, 0, 1);
        const gx = ball.side === 0 ? 0 : W;
        ctx.strokeStyle = `rgba(255,210,63,${1 - k})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(gx, H / 2, 20 + k * Math.min(W, 420) * 0.35, 0, 6.283);
        ctx.stroke();
      }

      if (!reduce && visible) raf = requestAnimationFrame(frame);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("pointerleave", onLeave);
    let io;
    if (!reduce) {
      io = new IntersectionObserver(([en]) => {
        const was = visible;
        visible = en.isIntersecting;
        if (visible && !was) { last = performance.now(); raf = requestAnimationFrame(frame); }
      });
      io.observe(canvas);
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("pointerleave", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 block" />;
};
