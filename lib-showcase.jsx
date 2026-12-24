// Homepage canvas: architectural lattice, prism, and horizon grid.
// Self-contained 2D canvas. No external libraries.

function ShowcaseCanvas({ mode }) {
  const ref = React.useRef(null);
  const modeRef = React.useRef(mode);
  modeRef.current = mode;

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let w = 0, h = 0, dpr = 1, raf = 0, t0 = performance.now();
    let running = true;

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
      const f = 1.2 / (1.2 + Z);
      return { x: w * 0.5 + X * f * h, y: h * 0.52 + Y * f * h, f };
    }

    function wash() {
      const g = ctx.createRadialGradient(w * 0.78, h * 0.18, 40, w * 0.7, h * 0.4, h * 0.9);
      g.addColorStop(0, "rgba(37, 99, 235, 0.28)");
      g.addColorStop(0.45, "rgba(10, 17, 38, 0.2)");
      g.addColorStop(1, "rgba(6, 10, 22, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    function drawLattice(time) {
      const rotY = -0.55 + (pointer.x - 0.5) * 0.25;
      const rotX = 0.42 + (pointer.y - 0.5) * 0.12;
      ctx.save();
      ctx.lineWidth = 1;
      for (let i = 0; i <= 16; i++) {
        const u = i / 16;
        ctx.beginPath();
        for (let j = 0; j <= 22; j++) {
          const v = j / 22;
          const bend = Math.sin(v * Math.PI) * 0.18;
          const x = -0.15 + u * 1.15;
          const y = 0.18 - v * 0.08 + bend * (u - 0.4);
          const z = -0.55 + v * 1.35 + Math.sin(u * 4 + time * 0.3) * 0.02;
          const q = project(x, y, z, rotY, rotX);
          if (j === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
        }
        ctx.strokeStyle = i % 4 === 0 ? "rgba(234, 179, 77, 0.38)" : "rgba(59, 130, 246, 0.28)";
        ctx.stroke();
      }
      for (let j = 0; j <= 12; j++) {
        const v = j / 12;
        ctx.beginPath();
        for (let i = 0; i <= 16; i++) {
          const u = i / 16;
          const bend = Math.sin(v * Math.PI) * 0.18;
          const x = -0.15 + u * 1.15;
          const y = 0.18 - v * 0.08 + bend * (u - 0.4);
          const z = -0.55 + v * 1.35;
          const q = project(x, y, z, rotY, rotX);
          if (i === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
        }
        ctx.strokeStyle = "rgba(248, 250, 252, 0.08)";
        ctx.stroke();
      }
      for (let i = 0; i < 48; i++) {
        const u = (i % 8) / 7;
        const v = Math.floor(i / 8) / 5;
        const q = project(-0.1 + u * 1.05, 0.12 - v * 0.05, -0.4 + v * 1.1, rotY, rotX);
        ctx.fillStyle = i % 5 === 0 ? "rgba(245, 196, 94, 0.9)" : "rgba(147, 197, 253, 0.75)";
        ctx.beginPath();
        ctx.arc(q.x, q.y, 1.6 * q.f, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawPrism(time) {
      const rotY = time * 0.35 + (pointer.x - 0.5) * 0.3;
      const rotX = 0.5;
      const s = 0.11;
      const verts = [
        [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
        [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s],
      ];
      const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
      ctx.save();
      ctx.translate(-w * 0.20, h * 0.30);
      ctx.strokeStyle = "rgba(234, 179, 77, 0.7)";
      ctx.lineWidth = 1.2;
      edges.forEach(([a, b], n) => {
        const A = project(verts[a][0], verts[a][1], verts[a][2], rotY, rotX);
        const B = project(verts[b][0], verts[b][1], verts[b][2], rotY, rotX);
        ctx.strokeStyle = n % 3 === 0 ? "rgba(245, 196, 94, 0.8)" : "rgba(59, 130, 246, 0.7)";
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.stroke();
      });
      ctx.restore();
    }

    function drawHorizon(time) {
      const horizon = h * 0.62;
      ctx.save();
      ctx.strokeStyle = "rgba(59, 130, 246, 0.22)";
      ctx.lineWidth = 1;
      for (let i = -10; i <= 10; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * 18, horizon);
        ctx.lineTo(w * 0.5 + i * 90, h);
        ctx.stroke();
      }
      for (let i = 0; i < 9; i++) {
        const y = horizon + Math.pow(i / 8, 1.6) * (h - horizon);
        ctx.strokeStyle = i % 3 === 0 ? "rgba(234, 179, 77, 0.28)" : "rgba(59, 130, 246, 0.18)";
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      const glow = ctx.createLinearGradient(0, horizon - 40, 0, horizon + 80);
      glow.addColorStop(0, "rgba(37, 99, 235, 0)");
      glow.addColorStop(0.5, "rgba(37, 99, 235, 0.16)");
      glow.addColorStop(1, "rgba(6, 10, 22, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, horizon - 40, w, 140);
      ctx.restore();
      void time;
    }

    function frame(now) {
      if (!running) return;
      const time = (now - t0) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#060a16";
      ctx.fillRect(0, 0, w, h);
      wash();
      const modeNow = modeRef.current;
      if (modeNow === "prism") drawPrism(reduce ? 0.4 : time);
      else if (modeNow === "horizon") drawHorizon(reduce ? 0 : time);
      else drawLattice(reduce ? 0.2 : time);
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
