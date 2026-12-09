/* =========================================================
   Click effects — rotoscope + futuristic emoji.
   Every click fires two things at once:
   1) ROTOSCOPE TRAIL: hand-drawn lines that boil frame by frame,
      tracing the shape of the element you clicked (paper halo,
      ink line, and an offset terracotta shadow — a misregistered print).
   2) EMOJI BURST: a random futuristic glyph / emoji fan flies out
      of the click point, rotates, scales up, and fades.
   Every layer is pointer-events:none, so it never blocks clicks,
   the modal, or the custom cursor.
   ========================================================= */
(function () {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.getElementById("fx");
  if (!canvas || reduce) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const INK = "#14211B";
  const PAPER = "#FAFCFB";
  const TERRA = "#E88D67";
  const SAGE = "#A8D5BA";

  let dpr = 1;
  let W = window.innerWidth;
  let H = window.innerHeight;

  const fit = () => {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  fit();
  window.addEventListener("resize", fit, { passive: true });

  /* ---------- points around a rounded rectangle ---------- */
  function outline(rect, radius, step) {
    const x = rect.left;
    const y = rect.top;
    const w = rect.width;
    const h = rect.height;
    const r = Math.max(2, Math.min(radius, w / 2, h / 2));
    const pts = [];

    const line = (x1, y1, x2, y2) => {
      const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / step));
      for (let i = 0; i <= n; i++) {
        pts.push([x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n]);
      }
    };
    const arc = (cx, cy, a0, a1) => {
      const n = Math.max(3, Math.round((Math.abs(a1 - a0) * r) / step));
      for (let i = 0; i <= n; i++) {
        const a = a0 + ((a1 - a0) * i) / n;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
    };

    line(x + r, y, x + w - r, y);
    arc(x + w - r, y + r, -Math.PI / 2, 0);
    line(x + w, y + r, x + w, y + h - r);
    arc(x + w - r, y + h - r, 0, Math.PI / 2);
    line(x + w - r, y + h, x + r, y + h);
    arc(x + r, y + h - r, Math.PI / 2, Math.PI);
    line(x, y + h - r, x, y + r);
    arc(x + r, y + r, Math.PI, Math.PI * 1.5);
    return pts;
  }

  /* the rotoscope "boil": two smooth waves, not harsh noise */
  const wobble = (px, py, t, seed, amp) => {
    const a =
      Math.sin(px * 0.045 + t * 0.0075 + seed) * 0.6 +
      Math.sin(py * 0.062 - t * 0.0092 + seed * 2.1) * 0.4;
    const b =
      Math.cos(py * 0.05 + t * 0.0061 + seed * 1.7) * 0.6 +
      Math.cos(px * 0.071 - t * 0.0081 + seed) * 0.4;
    return [a * amp, b * amp];
  };

  const strokes = [];

  function rotoBurst(rect, seed) {
    if (strokes.length >= 4) return;
    const pad = 6;
    const box = {
      left: Math.max(2, rect.left - pad),
      top: Math.max(2, rect.top - pad),
      width: Math.min(W - 4, rect.width + pad * 2),
      height: Math.min(H - 4, rect.height + pad * 2)
    };
    strokes.push({
      seed: seed || 1,
      outer: outline(box, 14, 9),
      inner: outline(
        {
          left: box.left + 7,
          top: box.top + 7,
          width: Math.max(6, box.width - 14),
          height: Math.max(6, box.height - 14)
        },
        10,
        11
      ),
      start: performance.now(),
      life: 760
    });
  }

  /* ---------- one line pass ---------- */
  function strokeLine(pts, t, seed, amp, color, width, dx, dy, alpha) {
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const j = wobble(p[0], p[1], t, seed, amp);
      const x = p[0] + j[0] + dx;
      const y = p[1] + j[1] + dy;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  let running = false;

  function render(now) {
    ctx.clearRect(0, 0, W, H);
    let alive = false;

    for (let s = strokes.length - 1; s >= 0; s--) {
      const st = strokes[s];
      const age = now - st.start;
      const k = age / st.life;
      if (k >= 1) {
        strokes.splice(s, 1);
        continue;
      }
      alive = true;

      /* quick fade in, fade out over the last third */
      const alpha = k < 0.12 ? k / 0.12 : k > 0.66 ? 1 - (k - 0.66) / 0.34 : 1;
      const t = age;

      /* 1) paper halo — separates the tracing from the background */
      strokeLine(st.outer, t, st.seed, 3.4, PAPER, 9, 0, 0, alpha * 0.9);
      /* 2) offset terracotta shadow (misregistered print) */
      strokeLine(st.outer, t, st.seed, 3.4, TERRA, 2.6, 4.5, -3.5, alpha * 0.55);
      /* 3) main ink line */
      strokeLine(st.outer, t, st.seed, 3.4, INK, 2.4, 0, 0, alpha * 0.95);
      /* 4) second tracing inside (a double hand line) */
      strokeLine(st.inner, t, st.seed + 2.7, 2.6, INK, 1.2, 0, 0, alpha * 0.4);
      /* 5) thin sage line along the outer edge */
      strokeLine(st.outer, t, st.seed + 5.1, 5.2, SAGE, 1.1, 0, 0, alpha * 0.7);
    }

    if (alive) requestAnimationFrame(render);
    else {
      running = false;
      ctx.clearRect(0, 0, W, H);
    }
  }

  /* ---------- emoji futuristik yang keluar dari titik klik ---------- */
  /* campuran glyph geometris (diwarnai palet) + emoji teknologi */
  const EMOJI = [
    { g: "\u2726", c: "#14211B" },   // four-pointed star
    { g: "\u2727", c: "#E88D67" },   // outlined star
    { g: "\u2B22", c: "#A7D8F2" },   // hexagon
    { g: "\u25C8", c: "#14211B" },   // diamond in diamond
    { g: "\u25C9", c: "#E88D67" },   // fisheye
    { g: "\u2733", c: "#8CC6A4" },   // eight-spoked asterisk
    { g: "\u27E1", c: "#14211B" },   // white concave star
    { g: "\u2B21", c: "#E88D67" },   // pentagon
    { g: "\u25B2", c: "#A8D5BA" },   // triangle
    { g: "\u29D7", c: "#14211B" },   // bowtie
    { g: "\u{1F6F0}\uFE0F", c: "#14211B" }, // satellite
    { g: "\u{1F6F8}", c: "#14211B" },        // flying saucer
    { g: "\u{1F9FF}", c: "#14211B" },        // nazar amulet
    { g: "\u{1FAE7}", c: "#14211B" },        // bubbles
    { g: "\u{1FA9E}", c: "#14211B" },        // mirror ball
    { g: "\u{1F9EC}", c: "#14211B" },        // dna
    { g: "\u{1F52E}", c: "#14211B" },        // crystal ball
    { g: "\u{1F48E}", c: "#14211B" },        // gem
    { g: "\u{1F6F0}\uFE0F", c: "#14211B" },
    { g: "\u{1F9CA}", c: "#14211B" },        // ice
    { g: "\u{1FA90}", c: "#14211B" },        // ringed planet
    { g: "\u2604\uFE0F", c: "#14211B" }     // comet
  ];

  const rnd = (a, b) => a + Math.random() * (b - a);
  let flights = 0;

  function emojiBurst(x, y) {
    if (flights >= 24) return;
    const count = Math.round(rnd(5, 8));
    /* satu emoji "utama" besar, sisanya kecil mengikuti */
    const hero = EMOJI[(Math.random() * EMOJI.length) | 0];

    for (let i = 0; i < count; i++) {
      const pickEmoji = i === 0 ? hero : EMOJI[(Math.random() * EMOJI.length) | 0];
      const el = document.createElement("span");
      el.className = "fx-emoji";
      el.textContent = pickEmoji.g;
      el.style.color = pickEmoji.c;

      /* sebar dalam kipas ke atas, sedikit melebar ke samping */
      const angle = -Math.PI / 2 + rnd(-1.15, 1.15);
      const dist = i === 0 ? rnd(70, 110) : rnd(58, 150);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - rnd(6, 26);

      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.fontSize = (i === 0 ? rnd(30, 38) : rnd(15, 24)).toFixed(0) + "px";
      el.style.setProperty("--dx", dx.toFixed(1) + "px");
      el.style.setProperty("--dy", dy.toFixed(1) + "px");
      el.style.setProperty("--rot", rnd(-170, 170).toFixed(0) + "deg");
      el.style.setProperty("--sc", (i === 0 ? rnd(1.15, 1.5) : rnd(0.7, 1.1)).toFixed(2));
      el.style.setProperty("--dur", rnd(760, 1040).toFixed(0) + "ms");
      el.style.setProperty("--delay", (i === 0 ? 0 : rnd(20, 150)).toFixed(0) + "ms");

      document.body.appendChild(el);
      flights++;

      const done = () => {
        if (el.parentNode) el.parentNode.removeChild(el);
        flights--;
      };
      el.addEventListener("animationend", done, { once: true });
      setTimeout(done, 1600);
    }
  }

  /* ---------- trigger: every click on something ---------- */
  let seedCounter = 1;

  function pick(el) {
    if (!el || !el.getBoundingClientRect) return null;
    /* for anything inside a card, trace the whole card */
    return el.closest(".card") || el.closest(".toc__row") || el.closest(".chip-card") || el;
  }

  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button !== 0) return;
      const el = pick(e.target.closest("a, button, .card, .toc__row, .chips li, [data-project], label"));
      const rect = el ? el.getBoundingClientRect() : null;

      if (rect && rect.width > 4 && rect.height > 4) {
        rotoBurst(rect, seedCounter++);
      } else {
        /* empty space click: trace a small box at the cursor */
        rotoBurst(
          { left: e.clientX - 34, top: e.clientY - 34, width: 68, height: 68 },
          seedCounter++
        );
      }

      emojiBurst(e.clientX, e.clientY);

      if (!running) {
        running = true;
        requestAnimationFrame(render);
      }
    },
    { passive: true }
  );
})();
