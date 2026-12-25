// Homepage canvas: living royal-blue and violet wave mesh with a luminous ribbon.
// Self-contained 2D canvas. No external libraries.

function ShowcaseCanvas({ mode, energy }) {
  const ref = React.useRef(null);
  const modeRef = React.useRef(mode);
  const energyRef = React.useRef(energy || 0);
  modeRef.current = mode;
  energyRef.current = energy || 0;

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let w = 0, h = 0, dpr = 1, raf = 0, t0 = performance.now();
    let running = true;

    const ribbon = Array.from({ length: 1400 }, () => ({
      u: Math.random(), v: Math.random() * 2 - 1, k: Math.random(),
    }));
    const sparks = Array.from({ length: 160 }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(), s: Math.random() * 1.6 + 0.4,
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(x, y, z, rotY, rotX) {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      let X = x * cy - z * sy;
      let Z = x * sy + z * cy;
      let Y = y * cx - Z * sx;
      Z = y * sx + Z * cx;
      const f = 1.15 / (1.15 + Z);
      return { x: w * 0.52 + X * f * h * 0.95, y: h * 0.54 + Y * f * h * 0.95, f };
    }

    function glow(x, y, r, color, a) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color.replace("ALPHA", String(a)));
      g.addColorStop(1, color.replace("ALPHA", "0"));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawWave(time) {
      const rotY = -0.42 + (pointer.x - 0.5) * 0.38;
      const rotX = 0.62 + (pointer.y - 0.5) * 0.18;
      const cols = 34;
      const rows = 20;
      const pts = [];
      for (let j = 0; j <= rows; j++) {
        const row = [];
        for (let i = 0; i <= cols; i++) {
          const u = i / cols;
          const v = j / rows;
          const x = -0.95 + u * 1.9;
          const z = -0.7 + v * 1.55;
          const y = Math.sin(u * 6.2 + time * 0.85) * 0.07
            + Math.cos(v * 5.4 - time * 0.62) * 0.055
            + Math.sin((u + v) * 8 + time * 0.4) * 0.03;
          row.push(project(x, y, z, rotY, rotX));
        }
        pts.push(row);
      }
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 1;
      for (let j = 0; j <= rows; j++) {
        ctx.beginPath();
        for (let i = 0; i <= cols; i++) {
          const q = pts[j][i];
          if (i === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
        }
        const pulse = 0.16 + Math.sin(time * 1.1 + j * 0.35) * 0.08;
        ctx.strokeStyle = j % 3 === 0 ? `rgba(168, 85, 247, ${pulse + 0.08})` : `rgba(56, 189, 248, ${pulse})`;
        ctx.stroke();
      }
      for (let i = 0; i <= cols; i += 1) {
        ctx.beginPath();
        for (let j = 0; j <= rows; j++) {
          const q = pts[j][i];
          if (j === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
        }
        ctx.strokeStyle = i % 4 === 0 ? "rgba(124, 58, 237, 0.16)" : "rgba(37, 99, 235, 0.10)";
        ctx.stroke();
      }
      for (let j = 0; j <= rows; j += 2) {
        for (let i = 0; i <= cols; i += 2) {
          const q = pts[j][i];
          const crest = Math.sin(i * 0.4 + time) > 0.55;
          if (!crest) continue;
          glow(q.x, q.y, 10 * q.f, "rgba(56, 189, 248, ALPHA)", 0.18);
        }
      }
      ctx.restore();
    }

    function drawRibbon(time) {
      const rotY = -0.2 + (pointer.x - 0.5) * 0.42;
      const rotX = 0.16 + (pointer.y - 0.5) * 0.2;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      glow(w * 0.74, h * 0.38, Math.min(w, h) * 0.34, "rgba(37, 99, 235, ALPHA)", 0.28);
      glow(w * 0.8, h * 0.3, Math.min(w, h) * 0.16, "rgba(168, 85, 247, ALPHA)", 0.22);
      for (const p of ribbon) {
        const flare = 0.4 + Math.sin(p.u * Math.PI) * 0.6;
        const wave = Math.sin(p.u * 6.8 + time * 0.9 + p.v * 1.7);
        const x = 0.12 + p.u * 0.78 + p.v * 0.1 * flare + wave * 0.03;
        const y = -0.42 + p.u * 0.95 + Math.sin(p.u * 3.1 + time * 0.5) * 0.09;
        const z = Math.cos(p.v * 1.6) * 0.18 * flare + wave * 0.05;
        const q = project(x, y, z, rotY, rotX);
        const a = 0.2 + q.f * 0.7;
        ctx.fillStyle = p.k > 0.72 ? `rgba(216, 180, 254, ${a})` : `rgba(125, 211, 252, ${a})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, (p.k > 0.92 ? 2.1 : 1.15) * q.f, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawSparks(time) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const p of sparks) {
        const y = (p.y + time * 0.025 * (0.3 + p.z)) % 1;
        const x = p.x + Math.sin(time * 0.4 + p.z * 7) * 0.012;
        ctx.fillStyle = p.z > 0.6 ? "rgba(168, 85, 247, 0.55)" : "rgba(56, 189, 248, 0.45)";
        ctx.beginPath();
        ctx.arc(x * w, y * h, p.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function frame(now) {
      if (!running) return;
      const time = (now - t0) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.07;
      pointer.y += (pointer.ty - pointer.y) * 0.07;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#050711";
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const bloom = ctx.createRadialGradient(w * 0.78, h * 0.12, 20, w * 0.7, h * 0.4, h * 0.95);
      const heat = 0.16 + energyRef.current * 0.08;
      bloom.addColorStop(0, `rgba(56, 189, 248, ${heat})`);
      bloom.addColorStop(0.4, "rgba(124, 58, 237, 0.10)");
      bloom.addColorStop(1, "rgba(5, 7, 17, 0)");
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      const t = reduce ? 0.4 : time;
      drawWave(t);
      drawSparks(t);
      if (modeRef.current === "ribbon" || modeRef.current === "aurora") drawRibbon(t);
      if (!reduce) raf = requestAnimationFrame(frame);
    }

    function onMove(e) {
      pointer.tx = e.clientX / Math.max(1, window.innerWidth);
      pointer.ty = e.clientY / Math.max(1, window.innerHeight);
    }
    function onVis() {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduce) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    }

    resize();
    frame(performance.now());
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="rx-canvas" aria-hidden="true"></canvas>;
}

Object.assign(window, { ShowcaseCanvas });
