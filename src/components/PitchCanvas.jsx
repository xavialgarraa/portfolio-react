import { useEffect, useRef } from "react";

/* Equipo local en 4-3-3 sobre la mitad izquierda; el visitante es el espejo. */
const SIDE = [
  [0.04, 0.5],
  [0.17, 0.14], [0.17, 0.38], [0.17, 0.62], [0.17, 0.86],
  [0.31, 0.26], [0.31, 0.5], [0.31, 0.74],
  [0.43, 0.18], [0.45, 0.5], [0.43, 0.82],
];
/* Comportamiento por línea. Defienden «a lo fácil»: se desplazan poco con el balón
   y casi no se compactan (shift, slide, compress); vmax en px/frame. */
const ROLES = {
  GK: { shift: 0.04, slide: 0.4, compress: 1, vmax: 1.4 },
  DF: { shift: 0.2, slide: 0.16, compress: 0.96, vmax: 1.9 },
  MF: { shift: 0.3, slide: 0.2, compress: 0.94, vmax: 2.2 },
  FW: { shift: 0.4, slide: 0.2, compress: 0.92, vmax: 2.4 },
};
const roleOf = (i) => (i === 0 ? "GK" : i <= 4 ? "DF" : i <= 7 ? "MF" : "FW");

const CORAL = "#ff7a59";
const ICE = "#b9e4ff";
const BALL = "#ffd23f";
const INK = "#12201a";
const IDLE_MS = 7; // segundos sin que el visitante toque el balón antes de que el campo se vacíe
const LEAVE_S = 1.3; // duración de la salida de los jugadores
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* Geometría y física (coordenadas del campo: x∈[0,W], y∈[0,H]).
   La línea de gol es la línea de fondo (x=0 y x=W); los postes están sobre ella
   y la red queda detrás, fuera del campo, NET px de profundidad. */
const NET = 22;
const BALL_R = 6;
const FRICTION = 0.986; // por frame a 60 fps
const WALL_E = 0.75; // restitución en las bandas
const POST_E = 0.6; // restitución en los postes
const NET_E = 0.35; // restitución en los laterales de la red

/**
 * Campo interactivo del hero.
 * - Reposo: solo el balón, con un pulso suave que invita a tocarlo.
 * - Al tocarlo: una onda sale del balón y «detecta» a los 22 jugadores (caja + dorsal).
 * - En juego: juegan solos de forma desenfadada: conducen hacia delante, pasan a
 *   cualquier compañero (adelante, al lado o atrás), disparan cuando están cerca y
 *   defienden sin demasiada picardía. Cada toque ilumina brevemente su caja.
 * - A los IDLE_MS segundos sin que el visitante toque el balón, los jugadores salen.
 * - Meter gol con un disparo del visitante suma; `onGoal` avisa al hero.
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
    const st = { mode: reduce ? "live" : "idle", lastUser: 0, leaveAt: 0, idleSince: 0, poss: 0 };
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
          cool: 0,
          rank: 0,
          x: 0, y: 0, vx: 0, vy: 0,
        });
      });
    });
    const teams = [{ presser: null, lock: 0 }, { presser: null, lock: 0 }];
    const ball = { x: 0, y: 0, vx: 0, vy: 0, r: BALL_R, scored: false, goalAt: 0, side: 0, userT: -99, trail: [] };
    const mouse = { x: -999, y: -999, vx: 0, vy: 0, touch: false };

    const resetBall = (center) => {
      if (center) { ball.x = W * 0.5; ball.y = H * 0.5; ball.vx = 0; ball.vy = 0; }
      else {
        ball.x = W * 0.72; ball.y = H * 0.6; ball.vx = -0.45; ball.vy = -0.1;
      }
      ball.scored = false; ball.trail.length = 0;
    };
    const toBase = (pl) => { pl.x = pl.bx * W; pl.y = pl.by * H; pl.vx = 0; pl.vy = 0; };

    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      W = r.width; H = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      // el lienzo es NET px más ancho por cada lado: ahí vive la red de las porterías
      canvas.width = Math.round((W + 2 * NET) * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W + 2 * NET}px`;
      canvas.style.height = `${H}px`;
      canvas.style.left = `${-NET}px`;
      if (!ball.x || ball.x > W || ball.y > H) resetBall(false);
      if (st.mode === "idle" || reduce) players.forEach(toBase);
      if (reduce) frame(performance.now());
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left - NET, y = e.clientY - r.top;
      const fresh = mouse.x < -900;
      mouse.vx = fresh || Math.abs(x - mouse.x) > 200 ? 0 : x - mouse.x;
      mouse.vy = fresh || Math.abs(y - mouse.y) > 200 ? 0 : y - mouse.y;
      mouse.x = x; mouse.y = y;
    };
    const onLeave = () => { mouse.x = -999; mouse.y = -999; };
    // En táctil no hay «el cursor salió»: la última posición del dedo se quedaba guardada y,
    // si el balón estaba cerca, contaba como un toque continuo y los jugadores no se iban nunca.
    // Por eso se borra al levantar el dedo (con un instante de margen para que un toque patee).
    let tapTimer = 0;
    const clearTouch = (delay) => {
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { onLeave(); mouse.touch = false; }, delay);
    };
    const onDown = (e) => {
      if (e.pointerType !== "touch") return;
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left - NET; mouse.y = e.clientY - r.top;
      mouse.vx = 0; mouse.vy = 0; mouse.touch = true;
      clearTouch(2000); // por si nunca llega el «up»
    };
    const onUp = (e) => { if (e.pointerType === "touch") clearTouch(140); };

    const label = (text, x, y, color, alpha) => {
      ctx.font = '11px "Spline Sans Mono", ui-monospace, monospace';
      const w = ctx.measureText(text).width + 10;
      x = Math.max(x, 2 - NET); // que la etiqueta no se corte contra el borde del lienzo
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

    /* Toque de un jugador. Decide al azar, sin demasiada lógica:
       dispara si está cerca de la portería rival, a veces conduce hacia delante
       y si no pasa a un compañero cualquiera (adelante, al lado o atrás). */
    const touchBall = (pl, t) => {
      pl.touch = t;
      st.poss = pl.team;
      const goalX = pl.dir > 0 ? W : 0;
      const roll = Math.random();
      let tx, ty, speed;

      if (Math.abs(goalX - pl.x) < W * 0.4 && roll < 0.6) {
        // disparo: a veces flojo, a veces fuerte, a veces desviado
        tx = goalX; ty = H * (0.5 + (Math.random() - 0.5) * 0.34);
        const q = Math.random();
        speed = q < 0.4 ? 4.4 + Math.random() * 1.8 : q < 0.85 ? 6.5 + Math.random() * 1.5 : 8 + Math.random() * 2;
      } else {
        let pass = null;
        if (roll >= 0.45) {
          // pase aleatorio con pesos: sobre todo adelante, a veces al lado o atrás
          let total = 0;
          const cands = [];
          for (const q of players) {
            if (q === pl || q.team !== pl.team || q.role === "GK") continue;
            const d = Math.hypot(q.x - pl.x, q.y - pl.y);
            if (d < 40 || d > 260) continue;
            const ahead = (q.x - pl.x) * pl.dir;
            const w = ahead > 20 ? 1.7 : ahead > -20 ? 0.7 : 0.3;
            total += w;
            cands.push({ q, d, w });
          }
          let pick = Math.random() * total;
          for (const c of cands) { pick -= c.w; if (pick <= 0) { pass = c; break; } }
        }
        if (pass) {
          const { q, d } = pass;
          speed = clamp(d * 0.0155, 1.5, 4.8);
          const frames = d / (speed * 0.65);
          const lead = Math.min(frames * 0.5, 40);
          tx = q.x + q.vx * lead; ty = q.y + q.vy * lead;
          teams[pl.team].presser = q; // el receptor sale a recibirlo
          teams[pl.team].lock = t + 1.4;
        } else {
          // conducción: empuja el balón hacia delante, con un poco de zigzag
          tx = pl.x + pl.dir * 120; ty = clamp(pl.y + (Math.random() - 0.5) * 110, 20, H - 20);
          speed = 1.9 + Math.random() * 1.0;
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
      const u = W < 500 ? 0.75 : 1; // tamaño relativo de cajas en campos pequeños

      /* — física del balón — */
      if (!reduce) {
        // patada del visitante (campo de repulsión alrededor del cursor)
        if (!ball.scored) {
          const dx = ball.x - mouse.x, dy = ball.y - mouse.y, d = Math.hypot(dx, dy), R = mouse.touch ? 90 : 60;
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

          // bandas superior e inferior
          if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy) * WALL_E; ball.vx *= 0.97; }
          if (ball.y > H - ball.r) { ball.y = H - ball.r; ball.vy = -Math.abs(ball.vy) * WALL_E; ball.vx *= 0.97; }

          // líneas de fondo: pared, salvo en la boca de la portería, donde el balón puede
          // pasar a la red y llegar hasta su fondo (a NET px de la línea)
          const inMouth = ball.y > goalTop && ball.y < goalBot;
          const wallL = inMouth ? -NET + ball.r : ball.r;
          const wallR = inMouth ? W + NET - ball.r : W - ball.r;
          if (ball.x < wallL) { ball.x = wallL; ball.vx = Math.abs(ball.vx) * (ball.scored ? 0.1 : WALL_E); ball.vy *= 0.97; }
          if (ball.x > wallR) { ball.x = wallR; ball.vx = -Math.abs(ball.vx) * (ball.scored ? 0.1 : WALL_E); ball.vy *= 0.97; }

          // postes (sobre la línea de fondo) y laterales de la red (detrás de ella)
          hitSeg(0, goalTop, 0, goalTop, POST_E);
          hitSeg(0, goalBot, 0, goalBot, POST_E);
          hitSeg(W, goalTop, W, goalTop, POST_E);
          hitSeg(W, goalBot, W, goalBot, POST_E);
          hitSeg(-NET, goalTop, 0, goalTop, NET_E);
          hitSeg(-NET, goalBot, 0, goalBot, NET_E);
          hitSeg(W, goalTop, W + NET, goalTop, NET_E);
          hitSeg(W, goalBot, W + NET, goalBot, NET_E);

          // gol: el balón entero ha cruzado la línea de fondo por la boca
          if (!ball.scored && ball.y > goalTop && ball.y < goalBot && (ball.x < -ball.r || ball.x > W + ball.r)) {
            ball.scored = true; ball.goalAt = now;
            ball.side = ball.x < W / 2 ? 0 : 1;
            if (t - ball.userT < 4) { goals += 1; onGoal?.(goals); }
          }

          // contacto con jugadores
          if (st.mode === "live" && !ball.scored) {
            const bs = Math.hypot(ball.vx, ball.vy);
            if (bs > 2.2) {
              for (const pl of players) {
                if (t - pl.touch < 0.35 || t < pl.cool) continue;
                const dxp = ball.x - pl.x, dyp = ball.y - pl.y, dp = Math.hypot(dxp, dyp);
                const reach = pl.role === "GK" ? ball.r + 9 : ball.r + 3.5;
                if (dp >= reach || dp < 1e-3) continue;
                const nx = dxp / dp, ny = dyp / dp;
                if (pl.role === "GK") {
                  // el portero no es infalible: atrapa/rechaza ~2 de cada 3
                  if (Math.random() < 0.65) {
                    pl.touch = t;
                    if (bs < 6.5) { ball.vx = pl.dir * 3.2; ball.vy = (Math.random() - 0.5) * 2.4; }
                    else { ball.vx *= -0.4; ball.vy = ball.vy * 0.5 + (Math.random() - 0.5) * 2; }
                  } else pl.cool = t + 0.6;
                } else if (pl.team === st.poss) {
                  // un compañero controla el balón (amortigua) y lo deja listo para el siguiente toque
                  pl.touch = t; st.poss = pl.team;
                  ball.vx *= 0.35; ball.vy *= 0.35;
                } else if (Math.random() < 0.2) {
                  // el rival solo lo corta de vez en cuando: defienden sin picardía
                  pl.touch = t; st.poss = pl.team;
                  const vn = ball.vx * nx + ball.vy * ny;
                  if (vn < 0) { ball.vx -= 1.4 * vn * nx; ball.vy -= 1.4 * vn * ny; }
                  ball.vx *= 0.7; ball.vy *= 0.7;
                } else pl.cool = t + 0.6;
                break;
              }
            }
          }
        }

        const fr = Math.pow(FRICTION, dt);
        ball.vx *= fr; ball.vy *= fr;
        if (ball.scored) { const net = Math.pow(0.82, dt); ball.vx *= net; ball.vy *= net; } // la red frena el balón
        if (Math.hypot(ball.vx, ball.vy) < 0.03) { ball.vx = 0; ball.vy = 0; }
        if (ball.scored && now - ball.goalAt > 1300) resetBall(live); // saque de centro si hay partido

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

      // el origen del dibujo está en la esquina del campo; la red queda en x<0 y x>W
      ctx.setTransform(dpr, 0, 0, dpr, NET * dpr, 0);
      ctx.clearRect(-NET, 0, W + 2 * NET, H);

      /* — porterías: postes sobre la línea de fondo, red detrás — */
      const netAlpha = ball.scored ? 0.6 : 0.22;
      [[-NET, 0], [W, W + NET]].forEach(([x0]) => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x0, goalTop, NET, goalBot - goalTop);
        ctx.clip();
        ctx.strokeStyle = `rgba(255,255,255,${netAlpha})`;
        ctx.lineWidth = 1;
        for (let k = -(goalBot - goalTop); k < NET + 8; k += 6) {
          ctx.beginPath(); ctx.moveTo(x0 + k, goalTop); ctx.lineTo(x0 + k + (goalBot - goalTop), goalBot); ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = "rgba(255,255,255,0.5)";
        ctx.lineWidth = 2;
        ctx.strokeRect(x0, goalTop, NET, goalBot - goalTop);
        // línea de gol (sobre la línea de fondo) y postes
        const gx = x0 === -NET ? 0 : W;
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(gx, goalTop); ctx.lineTo(gx, goalBot); ctx.stroke();
        ctx.fillStyle = "#fff";
        [goalTop, goalBot].forEach((py) => { ctx.beginPath(); ctx.arc(gx, py, 3.5, 0, 6.283); ctx.fill(); });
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
          // el equipo con el balón sube unos metros; el otro se echa un poco atrás
          const push = pl.role === "GK" ? 0 : pl.team === st.poss ? 0.05 : -0.03;
          // los delanteros hacen desmarques largos adelante y atrás
          const run = pl.role === "FW" ? Math.sin(t * 0.45 + pl.ph) * 0.05 : 0;
          let tx = (pl.bx + (bnx - 0.5) * R.shift + pl.dir * (push + run)) * W + Math.sin(t * pl.fx + pl.ph) * W * 0.004;
          let ty = (0.5 + (pl.by - 0.5) * R.compress + (bny - 0.5) * R.slide) * H + Math.cos(t * pl.fy + pl.ph) * H * 0.006;
          if (pl.rank === 1) { tx = ball.x - pl.dir * 8; ty = ball.y; }
          else if (pl.rank === 2) { tx = (tx + ball.x) / 2; ty = (ty + ball.y) / 2; } // el apoyo solo se arrima
          // quien tiene el balón corre más; el que defiende, bastante menos
          let vmax = R.vmax * sc * (pl.rank === 1 ? (pl.team === st.poss ? 1.2 : 0.8) : 1);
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
        if (a > 0.02) box(pl.x - 7 * u, pl.y - 13 * u, 14 * u, 26 * u, color, a, `#${pl.id}`);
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
        box(ball.x - 14, ball.y - 14, 28, 28, BALL, 1, ball.scored ? "goal 0.99" : "ball 0.98");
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
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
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
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      clearTimeout(tapTimer);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("pointerleave", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute top-0 block" />;
};
