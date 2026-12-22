import { useEffect, useRef } from "react";

/* Equipo local en 4-3-3 sobre la mitad izquierda; el visitante es el espejo. */
const SIDE = [
  [0.04, 0.5],
  [0.17, 0.14], [0.17, 0.38], [0.17, 0.62], [0.17, 0.86],
  [0.31, 0.26], [0.31, 0.5], [0.31, 0.74],
  [0.43, 0.18], [0.45, 0.5], [0.43, 0.82],
];
/* Comportamiento por línea: cuánto se desplaza la línea con el balón (shift, slide),
   cuánto se compacta (compress) y la velocidad máxima en px/frame (vmax). */
const ROLES = {
  GK: { shift: 0.04, slide: 0.5, compress: 1, vmax: 1.5 },
  DF: { shift: 0.3, slide: 0.3, compress: 0.92, vmax: 2.0 },
  MF: { shift: 0.42, slide: 0.35, compress: 0.9, vmax: 2.3 },
  FW: { shift: 0.5, slide: 0.3, compress: 0.9, vmax: 2.5 },
};
const roleOf = (i) => (i === 0 ? "GK" : i <= 4 ? "DF" : i <= 7 ? "MF" : "FW");

const CORAL = "#ff7a59";
const ICE = "#b9e4ff";
const BALL = "#ffd23f";
const INK = "#12201a";
const IDLE_MS = 14; // segundos sin tocar el balón antes de que el campo se vacíe
const LEAVE_S = 1.3; // duración de la salida de los jugadores
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const NET = 16; // fondo de la red (px): la portería es un recinto de NET px de profundidad
const FRICTION = 0.986; // por frame a 60 fps: el balón rueda ~70 frames de constante de tiempo
const WALL_E = 0.75; // restitución en las bandas
const POST_E = 0.6; // restitución en los postes y la red

/**
 * Campo interactivo del hero.
 * - Reposo: solo el balón, con un pulso suave que invita a tocarlo.
 * - Al tocarlo: una onda sale del balón y «detecta» a los 22 jugadores (caja + dorsal).
 * - En juego: cada línea se desplaza y se compacta con el balón; los dos jugadores
 *   más cercanos de cada equipo presionan y tocan el balón (pase o conducción),
 *   y el portero para los disparos flojos. Cada toque ilumina brevemente la caja del jugador.
 * - Si pasan unos segundos sin que el visitante toque el balón, los jugadores salen del campo.
 * - Meter gol (con un disparo del visitante) suma; `onGoal` avisa al hero.
 */
export const PitchCanvas = ({ onGoal }) => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let W = 0, H = 0, dpr = 1, raf = 0, visible = true, last = start, goals = 0;

    // modo: idle (solo balón) → live (22 jugadores) → leaving → idle
    const st = { mode: reduce ? "live" : "idle", lastUser: 0, leaveAt: 0, idleSince: 0 };
    const wave = { at: 0, cx: 0, cy: 0 };

    const players = [];
    SIDE.forEach(([x, y], i) => {
      [0, 1].forEach((team) => {
        players.push({
          id: team === 0 ? i + 1 : i + 12,
          team,
          dir: team === 0 ? 1 : -1,
          role: roleOf(i),
          bx: team === 0 ? x : 1 - x,
          by: y,
          ph: Math.random() * 6.28,
          fx: 0.25 + Math.random() * 0.25,
          fy: 0.2 + Math.random() * 0.25,
          detected: reduce ? -100 : -1,
          touch: -10,
          rank: 0,
          x: 0, y: 0, vx: 0, vy: 0,
        });
      });
    });
    const teams = [{ presser: null, lock: 0 }, { presser: null, lock: 0 }];
    const ball = { x: 0, y: 0, vx: 0, vy: 0, r: 7, scored: false, goalAt: 0, side: 0, userT: -99, trail: [] };
    const mouse = { x: -999, y: -999, vx: 0, vy: 0 };

    const resetBall = () => {
      ball.x = W * 0.72; ball.y = H * 0.6;
      ball.vx = -0.45; ball.vy = -0.1;
      ball.scored = false; ball.trail.length = 0;
    };
    const toBase = (pl) => { pl.x = pl.bx * W; pl.y = pl.by * H; pl.vx = 0; pl.vy = 0; };

    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      W = r.width; H = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      if (!ball.x || ball.x > W || ball.y > H) resetBall();
      if (st.mode === "idle" || reduce) players.forEach(toBase);
      if (reduce) frame(performance.now());
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const fresh = mouse.x < -900;
      mouse.vx = fresh || Math.abs(x - mouse.x) > 200 ? 0 : x - mouse.x;
      mouse.vy = fresh || Math.abs(y - mouse.y) > 200 ? 0 : y - mouse.y;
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

    /* Toque de un jugador: dispara si está cerca de la portería rival, si no pasa al
       compañero mejor colocado (con anticipación y sin línea de pase tapada) o conduce. */
    const distToSeg = (px, py, ax, ay, bx, by) => {
      const abx = bx - ax, aby = by - ay, l2 = abx * abx + aby * aby || 1;
      const u = clamp(((px - ax) * abx + (py - ay) * aby) / l2, 0, 1);
      return Math.hypot(px - (ax + abx * u), py - (ay + aby * u));
    };
    const touchBall = (pl, t) => {
      pl.touch = t;
      const goalX = pl.dir > 0 ? W : 0;
      const opp = players.filter((q) => q.team !== pl.team);
      let tx = goalX, ty = H * 0.5, speed = 1.6;

      if (Math.abs(goalX - pl.x) < W * 0.28 && Math.random() < 0.5) {
        // disparo a la portería (a veces fuerte)
        ty = H * (0.5 + (Math.random() - 0.5) * 0.15);
        speed = Math.random() < 0.18 ? 8 + Math.random() * 2 : 4.4 + Math.random() * 1.8;
      } else {
        let bestScore = -1e9, best = null;
        for (const q of players) {
          if (q === pl || q.team !== pl.team || q.role === "GK") continue;
          const d = Math.hypot(q.x - pl.x, q.y - pl.y);
          const ahead = (q.x - pl.x) * pl.dir;
          if (d < 40 || d > 300 || ahead < -60) continue;
          let mark = 99, lane = 99;
          for (const o of opp) {
            mark = Math.min(mark, Math.hypot(o.x - q.x, o.y - q.y));
            lane = Math.min(lane, distToSeg(o.x, o.y, pl.x, pl.y, q.x, q.y));
          }
          const score = ahead * 0.6 - d * 0.2 + Math.min(mark, 60) * 0.8 + Math.min(lane, 40) * 1.2;
          if (score > bestScore) { bestScore = score; best = { q, d }; }
        }
        if (best) {
          const { q, d } = best;
          speed = clamp(d * 0.0155, 1.5, 4.8); // recorre ≈ speed / (1 - FRICTION) px: llega a su destino
          const frames = d / (speed * 0.65);
          const lead = Math.min(frames * 0.5, 40);
          tx = q.x + q.vx * lead; ty = q.y + q.vy * lead;
          teams[pl.team].presser = q; // el receptor sale a recibirlo
          teams[pl.team].lock = t + 1.4;
        }
      }
      const ax = tx - ball.x, ay = ty - ball.y, al = Math.hypot(ax, ay) || 1;
      const ang = (Math.random() - 0.5) * 0.08;
      const cx = ax / al, cy = ay / al;
      ball.vx = (cx * Math.cos(ang) - cy * Math.sin(ang)) * speed;
      ball.vy = (cx * Math.sin(ang) + cy * Math.cos(ang)) * speed;
    };

    /* Colisión círculo (balón) – segmento. Devuelve true si rebota. */
    const hitSeg = (ax, ay, bx, by, e) => {
      const abx = bx - ax, aby = by - ay, l2 = abx * abx + aby * aby || 1;
      const u = clamp(((ball.x - ax) * abx + (ball.y - ay) * aby) / l2, 0, 1);
      const px = ax + abx * u, py = ay + aby * u;
      const dx = ball.x - px, dy = ball.y - py, d = Math.hypot(dx, dy);
      if (d >= ball.r || d < 1e-4) return false;
      const nx = dx / d, ny = dy / d;
      ball.x = px + nx * ball.r; ball.y = py + ny * ball.r;
      const vn = ball.vx * nx + ball.vy * ny;
      if (vn < 0) { ball.vx -= (1 + e) * vn * nx; ball.vy -= (1 + e) * vn * ny; }
      return true;
    };

    function frame(now) {
      const dt = clamp((now - last) / 16.67, 0.3, 2.5);
      last = now;
      const t = (now - start) / 1000;
      const goalTop = H * 0.41, goalBot = H * 0.59;
      const live = st.mode !== "idle";
      const sc = clamp(W / 1400, 0.6, 1.2);

      /* — física del balón — */
      if (!reduce) {
        // patada del visitante (campo de repulsión alrededor del cursor)
        if (!ball.scored) {
          const dx = ball.x - mouse.x, dy = ball.y - mouse.y, d = Math.hypot(dx, dy), R = 60;
          if (d < R && d > 0.01) {
            const f = 1 - d / R;
            ball.vx += ((dx / d) * f * 2.4 + mouse.vx * 0.12 * f) * Math.min(dt, 1.5);
            ball.vy += ((dy / d) * f * 2.4 + mouse.vy * 0.12 * f) * Math.min(dt, 1.5);
            const sp = Math.hypot(ball.vx, ball.vy);
            if (sp > 15) { ball.vx *= 15 / sp; ball.vy *= 15 / sp; }
            ball.userT = t;
            st.lastUser = t;
            if (st.mode === "idle") {
              st.mode = "live";
              wave.at = t; wave.cx = ball.x; wave.cy = ball.y;
            } else if (st.mode === "leaving") {
              st.mode = "live"; // vuelven al campo sin repetir la onda
            }
          }
        }

        // integración en subpasos: un balón rápido no atraviesa paredes, postes ni jugadores
        const speed0 = Math.hypot(ball.vx, ball.vy);
        const steps = clamp(Math.ceil((speed0 * dt) / 4), 1, 8);
        const h = dt / steps;
        for (let s2 = 0; s2 < steps; s2++) {
          ball.x += ball.vx * h; ball.y += ball.vy * h;

          // bandas (con un poco de rozamiento tangencial)
          if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy) * WALL_E; ball.vx *= 0.97; }
          if (ball.y > H - ball.r) { ball.y = H - ball.r; ball.vy = -Math.abs(ball.vy) * WALL_E; ball.vx *= 0.97; }
          if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx) * (ball.scored ? 0.1 : WALL_E); ball.vy *= 0.97; }
          if (ball.x > W - ball.r) { ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx) * (ball.scored ? 0.1 : WALL_E); ball.vy *= 0.97; }

          // porterías: postes en la línea de gol y laterales de la red
          for (const [x0, x1] of [[0, NET], [W - NET, W]]) {
            const gl = x0 === 0 ? NET : W - NET; // línea de gol
            hitSeg(gl, goalTop, gl, goalTop, POST_E);
            hitSeg(gl, goalBot, gl, goalBot, POST_E);
            hitSeg(x0, goalTop, x1, goalTop, 0.35);
            hitSeg(x0, goalBot, x1, goalBot, 0.35);
          }

          // gol: el balón está dentro de la red, pasada la línea de gol
          if (!ball.scored && ball.y > goalTop && ball.y < goalBot && (ball.x < NET - 3 || ball.x > W - NET + 3)) {
            ball.scored = true; ball.goalAt = now;
            ball.side = ball.x < W / 2 ? 0 : 1;
            if (t - ball.userT < 4) { goals += 1; onGoal?.(goals); }
          }

          // contacto con jugadores: portero (parada/desvío) y bloqueo de balones rápidos
          if (st.mode === "live" && !ball.scored) {
            const bs = Math.hypot(ball.vx, ball.vy);
            if (bs > 2.5) {
              for (const pl of players) {
                if (t - pl.touch < 0.35) continue;
                const dxp = ball.x - pl.x, dyp = ball.y - pl.y, dp = Math.hypot(dxp, dyp);
                const reach = pl.role === "GK" ? ball.r + 9 : ball.r + 3.5;
                if (dp >= reach || dp < 1e-3) continue;
                pl.touch = t;
                const nx = dxp / dp, ny = dyp / dp;
                if (pl.role === "GK") {
                  if (bs < 6.5) { ball.vx = pl.dir * 3.2; ball.vy = (Math.random() - 0.5) * 2.4; } // blocaje y despeje
                  else { ball.vx *= -0.4; ball.vy = ball.vy * 0.5 + (Math.random() - 0.5) * 2; } // rechace
                } else {
                  const vn = ball.vx * nx + ball.vy * ny;
                  if (vn < 0) { ball.vx -= 1.4 * vn * nx; ball.vy -= 1.4 * vn * ny; }
                  ball.vx *= 0.75; ball.vy *= 0.75; // el balón pierde energía al chocar
                }
                break;
              }
            }
          }
        }

        const fr = Math.pow(FRICTION, dt);
        ball.vx *= fr; ball.vy *= fr;
        if (ball.scored) { const net = Math.pow(0.82, dt); ball.vx *= net; ball.vy *= net; } // la red frena el balón
        if (Math.hypot(ball.vx, ball.vy) < 0.03) { ball.vx = 0; ball.vy = 0; }
        if (ball.scored && now - ball.goalAt > 1300) resetBall();

        ball.trail.push([ball.x, ball.y]);
        if (ball.trail.length > 16) ball.trail.shift();
        mouse.vx *= Math.pow(0.6, dt); mouse.vy *= Math.pow(0.6, dt);
      }

      /* — transiciones de modo — */
      if (!reduce && st.mode === "live" && !ball.scored && t - st.lastUser > IDLE_MS) {
        st.mode = "leaving"; st.leaveAt = t;
      }
      if (st.mode === "leaving" && t - st.leaveAt > LEAVE_S) {
        st.mode = "idle"; st.idleSince = t;
        players.forEach((pl) => { pl.detected = -1; pl.touch = -10; toBase(pl); });
      }
      const fade = st.mode === "leaving" ? clamp(1 - (t - st.leaveAt) / LEAVE_S, 0, 1) : 1;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      /* — porterías: red, líneas y postes — */
      const netAlpha = ball.scored ? 0.55 : 0.2;
      [[0, NET], [W - NET, W]].forEach(([x0, x1]) => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x0, goalTop, x1 - x0, goalBot - goalTop);
        ctx.clip();
        ctx.strokeStyle = `rgba(255,255,255,${netAlpha})`;
        ctx.lineWidth = 1;
        for (let k = -(goalBot - goalTop); k < NET + 8; k += 6) {
          ctx.beginPath(); ctx.moveTo(x0 + k, goalTop); ctx.lineTo(x0 + k + (goalBot - goalTop), goalBot); ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = "rgba(255,255,255,0.45)";
        ctx.lineWidth = 2;
        ctx.strokeRect(x0, goalTop, x1 - x0, goalBot - goalTop);
        ctx.fillStyle = "#fff";
        const gl = x0 === 0 ? NET : W - NET;
        [goalTop, goalBot].forEach((py) => { ctx.beginPath(); ctx.arc(gl, py, 2.5, 0, 6.283); ctx.fill(); });
      });

      /* — onda de detección desde el balón — */
      const maxR = Math.hypot(W, H);
      const wp = st.mode !== "idle" && !reduce ? clamp((t - wave.at) / 1.5, 0, 1) : 0;
      const waveR = (1 - Math.pow(1 - wp, 2.2)) * maxR;
      if (wp > 0 && wp < 1) {
        ctx.strokeStyle = `rgba(255,255,255,${0.55 * (1 - wp)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(wave.cx, wave.cy, waveR, 0, 6.283);
        ctx.stroke();
      }

      /* — jugadores — */
      if (live && !reduce) {
        // Presión: el más cercano al balón de cada equipo (con histéresis: solo cambia
        // si otro está claramente más cerca; mientras dura un pase el receptor la conserva)
        [0, 1].forEach((team) => {
          const T = teams[team];
          const field = players
            .filter((p) => p.team === team && p.role !== "GK")
            .map((p) => ({ p, d: Math.hypot(p.x - ball.x, p.y - ball.y) }))
            .sort((a, b) => a.d - b.d);
          players.forEach((p) => { if (p.team === team) p.rank = 0; });
          if (!field.length) return;
          if (t > T.lock) {
            const cur = field.find((f) => f.p === T.presser);
            if (!cur || field[0].d < cur.d * 0.75) T.presser = field[0].p;
          }
          T.presser.rank = 1;
          const support = field.find((f) => f.p !== T.presser);
          if (support) support.p.rank = 2;
        });
      }
      const bnx = ball.x / W, bny = ball.y / H;

      for (const pl of players) {
        if (reduce) {
          toBase(pl);
        } else if (live) {
          const R = ROLES[pl.role];
          let tx = (pl.bx + (bnx - 0.5) * R.shift) * W + Math.sin(t * pl.fx + pl.ph) * W * 0.004;
          let ty = (0.5 + (pl.by - 0.5) * R.compress + (bny - 0.5) * R.slide) * H + Math.cos(t * pl.fy + pl.ph) * H * 0.006;
          if (pl.rank === 1) { tx = ball.x - pl.dir * 8; ty = ball.y; }
          else if (pl.rank === 2) { tx = ball.x - pl.dir * 42; ty = ball.y + (pl.by > 0.5 ? 30 : -30); }
          let vmax = R.vmax * sc * (pl.rank === 1 ? 1.35 : 1);
          if (st.mode === "leaving") { tx = pl.x; ty = pl.y < H / 2 ? -30 : H + 30; vmax = 2.8 * sc; }
          else { tx = clamp(tx, 6, W - 6); ty = clamp(ty, 6, H - 6); }

          const dx = tx - pl.x, dy = ty - pl.y, d = Math.hypot(dx, dy) || 1;
          const want = Math.min(vmax, d * 0.06);
          const k = 1 - Math.pow(0.9, dt);
          pl.vx += ((dx / d) * want - pl.vx) * k;
          pl.vy += ((dy / d) * want - pl.vy) * k;
          // separación: no se solapan
          for (const q of players) {
            if (q === pl) continue;
            const sx = pl.x - q.x, sy = pl.y - q.y, sd = Math.hypot(sx, sy);
            if (sd < 16 && sd > 0.01) { pl.vx += (sx / sd) * 0.05 * dt; pl.vy += (sy / sd) * 0.05 * dt; }
          }
          pl.x += pl.vx * dt; pl.y += pl.vy * dt;

          // el presionador toca el balón cuando llega a él y está suelto
          if (st.mode === "live" && !ball.scored && pl.rank === 1 && pl.role !== "GK") {
            const bs = Math.hypot(ball.vx, ball.vy);
            const dist = Math.hypot(pl.x - ball.x, pl.y - ball.y);
            if (dist < 11 && bs < 7 && t - pl.touch > 0.55) touchBall(pl, t);
          }
        } else {
          toBase(pl);
        }

        if (pl.detected < 0 && st.mode !== "idle" && !reduce && Math.hypot(pl.x - wave.cx, pl.y - wave.cy) <= waveR) pl.detected = t;
        if (pl.detected < 0) continue;

        const color = pl.team === 0 ? CORAL : ICE;
        const alpha = clamp((t - pl.detected) / 0.4, 0, 1) * fade;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pl.x, pl.y, 2.6, 0, 6.283);
        ctx.fill();
        ctx.globalAlpha = 1;

        let a = 0;
        if (pl.detected >= 0 && t - pl.detected < 1) a = Math.max(a, 1 - (t - pl.detected));
        if (t - pl.touch < 0.8) a = Math.max(a, 1 - (t - pl.touch) / 0.8); // se ve el toque
        const dm = Math.hypot(pl.x - mouse.x, pl.y - mouse.y);
        if (dm < 90) a = Math.max(a, 1 - dm / 90);
        a *= fade;
        if (a > 0.02) box(pl.x - 7, pl.y - 13, 14, 26, color, a, `#${pl.id}`);
      }

      /* — balón — */
      if (t > 0.9 || reduce) {
        // en reposo, un pulso suave cada pocos segundos invita a interactuar
        if (st.mode === "idle" && !reduce) {
          const base = Math.max(1.5, st.idleSince + 1.5);
          const k = ((t - base) % 3.5) / 1.4;
          if (t > base && k < 1) {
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
