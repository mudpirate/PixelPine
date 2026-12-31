<script>
  import { onMount } from 'svelte';
  import { prefersReduced } from '../motion.js';

  let canvasEl;
  let wrapEl;

  onMount(() => {
    const canvas = canvasEl;
    const ctx = canvas.getContext('2d', { alpha: true });
    const reduced = prefersReduced();

    let w = 0;
    let h = 0;
    let dpr = 1;
    let gap = 9.5;
    let raf = 0;
    let running = true;
    let t = 0;
    let last = performance.now();
    let px = 0;
    let py = 0;
    let tpx = 0;
    let tpy = 0;
    let mobileS = 0;
    let mobileCx = 0;
    let mobileCy = 0;

    const resize = () => {
      const rect = wrapEl.getBoundingClientRect();
      w = Math.max(280, rect.width);
      h = Math.max(280, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = w < 720 ? 6.4 : Math.max(7, Math.min(8.6, Math.min(w, h) / 122));

      if (w < 720) {
        if (h < 500) {
          // Short landscape: keep the bird small and dim behind the two-column copy.
          mobileS = Math.min(w * 0.46, h * 0.78);
          mobileCx = w * 0.5;
          mobileCy = h * 0.43;
        } else {
          // Portrait phones: fit the bird between the header and the headline so text stays readable.
          const titleEl = wrapEl.closest('.hero')?.querySelector('.hero-title');
          const tr = titleEl?.getBoundingClientRect();
          const titleTop = tr && tr.height ? tr.top - rect.top : h * 0.58;
          const topStart = 82;
          const bottomLimit = Math.max(topStart + 115, titleTop - 14);
          const avail = bottomLimit - topStart;
          mobileS = Math.min(w * 0.86, Math.max(120, avail / 0.98));
          mobileCx = w * 0.5;
          mobileCy = topStart + avail / 2;
        }
      }

      if (reduced) draw(0.9);
    };

    const onPointer = (e) => {
      tpx = (e.clientX / window.innerWidth - 0.5) * 2;
      tpy = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    /* ---------- tapered stroke helpers ---------- */
    const quadPoint = (a, b, c, u) => {
      const m = 1 - u;
      return [m * m * a[0] + 2 * m * u * b[0] + u * u * c[0], m * m * a[1] + 2 * m * u * b[1] + u * u * c[1]];
    };

    /** Build polyline segments with radii for one tapered quadratic stroke. */
    function addStroke(segs, a, b, c, r0, r1, rmid, steps = 9) {
      let prev = quadPoint(a, b, c, 0);
      let prevR = r0;
      for (let s = 1; s <= steps; s++) {
        const u = s / steps;
        const p = quadPoint(a, b, c, u);
        // radius curve: bulge at middle if rmid provided
        const r = rmid != null ? r0 + (r1 - r0) * u + (rmid - (r0 + r1) / 2) * Math.sin(Math.PI * u) : r0 + (r1 - r0) * u;
        segs.push({
          x0: prev[0],
          y0: prev[1],
          x1: p[0],
          y1: p[1],
          r0: prevR,
          r1: r,
          minX: Math.min(prev[0], p[0]) - Math.max(prevR, r),
          maxX: Math.max(prev[0], p[0]) + Math.max(prevR, r),
          minY: Math.min(prev[1], p[1]) - Math.max(prevR, r),
          maxY: Math.max(prev[1], p[1]) + Math.max(prevR, r),
        });
        prev = p;
        prevR = r;
      }
    }

    function distSeg(px_, py_, s) {
      const dx = s.x1 - s.x0;
      const dy = s.y1 - s.y0;
      const len2 = dx * dx + dy * dy || 1e-6;
      let u = ((px_ - s.x0) * dx + (py_ - s.y0) * dy) / len2;
      u = u < 0 ? 0 : u > 1 ? 1 : u;
      const cx = s.x0 + dx * u;
      const cy = s.y0 + dy * u;
      const ddx = px_ - cx;
      const ddy = py_ - cy;
      return Math.sqrt(ddx * ddx + ddy * ddy) - (s.r0 + (s.r1 - s.r0) * u);
    }

    function draw(time) {
      const RSCALE = 0.74;
      ctx.clearRect(0, 0, w, h);

      px += (tpx - px) * 0.06;
      py += (tpy - py) * 0.06;

      const mobile = w < 720;
      const shortWide = !mobile && h < 540;
      const S = mobile ? mobileS : shortWide ? Math.min(w * 0.34, h * 0.74) : Math.min(w * 0.5, h * 0.92);
      const cx = mobile ? mobileCx + px * 5 : shortWide ? w * 0.345 + px * 8 : w * 0.365 + px * 14;
      const cy = mobile ? mobileCy + py * 4 : shortWide ? h * 0.44 + py * 6 : h * 0.4 + py * 9;

      const phase = time * 2.05;
      const f = 0.5 + 0.5 * Math.sin(phase); // main flap 0..1
      const f2 = 0.5 + 0.5 * Math.sin(phase - 0.6); // trailing lag
      const f3 = 0.5 + 0.5 * Math.sin(phase - 1.15);
      const tilt = 0.5 + Math.sin(phase - 0.4) * 0.045;

      // local -> screen
      const cos = Math.cos(tilt);
      const sin = Math.sin(tilt);
      const P = (x, y) => [cx + (x * cos - y * sin) * S, cy + (x * sin + y * cos) * S];

      const raw = [];
      const st = (a, b, c, r0, r1, rmid) => raw.push([a, b, c, r0, r1, rmid]);

      // ---- abstract crane / swift: body diving toward lower right ----
      // main wing (near, bright): shoulder -> apex -> tip sweeping down-right
      st(P(0.08, -0.2), P(0.34, -0.27 - 0.15 * f), P(0.35 + 0.03 * f, 0.26 - 0.11 * f), 0.011, 0.042, 0.044);
      st(P(0.35 + 0.03 * f, 0.26 - 0.11 * f), P(0.35 - 0.02 * f, 0.39 - 0.06 * f), P(0.29 - 0.06 * f, 0.5 - 0.05 * f), 0.042, 0.004, 0.026);

      // trailing primaries fanning toward lower-left
      st(P(0.24, -0.03), P(0.05, 0.17 - 0.08 * f2), P(-0.14 + 0.04 * f2, 0.27 - 0.15 * f2), 0.042, 0.004, 0.032);
      st(P(0.25, 0.05), P(0.11, 0.27 - 0.07 * f2), P(-0.03 + 0.05 * f2, 0.39 - 0.12 * f2), 0.035, 0.0035, 0.025);
      st(P(0.28, 0.13), P(0.18, 0.33 - 0.05 * f3), P(0.08 + 0.04 * f3, 0.44 - 0.09 * f3), 0.028, 0.003, 0.019);

      // far wing (behind, upper-left)
      st(P(0.04, -0.2), P(-0.17, -0.32 - 0.1 * f2), P(-0.37 + 0.05 * f2, -0.2 - 0.16 * f2), 0.018, 0.006, 0.028);
      st(P(-0.08, -0.24), P(-0.25, -0.27 - 0.06 * f3), P(-0.41 + 0.03 * f3, -0.07 - 0.14 * f3), 0.015, 0.004, 0.02);

      // body + neck + head + beak (from upper-left back to lower-right)
      st(P(-0.02, -0.08), P(0.13, 0.05), P(0.36, 0.18), 0.015, 0.028, 0.031);
      st(P(0.36, 0.18), P(0.43, 0.22), P(0.5, 0.25), 0.028, 0.015, 0.023);
      st(P(0.5, 0.25), P(0.55, 0.275), P(0.61, 0.295), 0.013, 0.002, 0.006);

      // tail feathers (upper-left)
      st(P(-0.02, -0.05), P(-0.18, -0.14 - 0.04 * f3), P(-0.36, -0.12 - 0.1 * f3), 0.023, 0.004, 0.02);
      st(P(-0.03, -0.04), P(-0.2, -0.04 - 0.03 * f3), P(-0.38, 0.02 - 0.08 * f3), 0.02, 0.0035, 0.016);

      // build segments in px space
      const segs = [];
      for (const [a, b, c, r0, r1, rmid] of raw) {
        addStroke(segs, a, b, c, r0 * S * RSCALE, r1 * S * RSCALE, rmid != null ? rmid * S * RSCALE : null, 12);
      }

      const fade = S * 0.062; // halftone fringe width
      const maxR = gap * 0.62;

      // grid with staggered rows for an organic printed feel
      const startX = ((cx % gap) + gap) % gap;
      const startY = ((cy % gap) + gap) % gap;

      // quick overall bounds
      let bMinX = Infinity,
        bMaxX = -Infinity,
        bMinY = Infinity,
        bMaxY = -Infinity;
      for (const s of segs) {
        if (s.minX < bMinX) bMinX = s.minX;
        if (s.maxX > bMaxX) bMaxX = s.maxX;
        if (s.minY < bMinY) bMinY = s.minY;
        if (s.maxY > bMaxY) bMaxY = s.maxY;
      }
      bMinX -= fade + gap;
      bMaxX += fade + gap;
      bMinY -= fade + gap;
      bMaxY += fade + gap;

      // Sparse dust particles orbiting far from the bird
      for (let k = 0; k < 46; k++) {
        const a = k * 2.399963 + time * 0.05 * (k % 3 ? 1 : -1);
        const rad = (0.32 + ((k * 37) % 100) / 190) * S;
        const dx = cx + Math.cos(a) * rad * (1 + 0.5 * Math.sin(k + time * 0.3));
        const dy = cy + Math.sin(a) * rad * 0.62 + Math.cos(k * 1.7 + time * 0.25) * 26;
        const tw = 0.35 + 0.35 * Math.sin(time * 1.3 + k * 2.1);
        if (tw <= 0.05) continue;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${(0.1 + tw * 0.24).toFixed(3)})`;
        ctx.arc(dx, dy, 0.9 + tw * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      let row = 0;
      for (let y = startY - gap; y < h + gap; y += gap, row++) {
        if (y < bMinY || y > bMaxY) continue;
        const rowOffset = row % 2 ? gap * 0.5 : 0;
        for (let x = startX - gap + rowOffset; x < w + gap; x += gap) {
          if (x < bMinX || x > bMaxX) continue;
          const jx = x + Math.sin(y * 0.13 + row) * 0; // keep lattice strict
          // nearest signed distance
          let d = Infinity;
          for (let s = 0; s < segs.length; s++) {
            const sg = segs[s];
            if (jx < sg.minX || jx > sg.maxX || y < sg.minY || y > sg.maxY) continue;
            const dd = distSeg(jx, y, sg);
            if (dd < d) d = dd;
          }
          if (d >= fade) continue;
          let i;
          if (d <= 0) i = 1;
          else {
            const v = 1 - d / fade;
            i = v * v * (3 - 2 * v);
          }
          // subtle paper-modulation so big areas aren't flat
          const mod = 0.93 + 0.07 * Math.sin(row * 1.3 + jx * 0.05 + time * 0.6);
          const r = maxR * Math.pow(i, 0.62) * mod;
          if (r < 0.32) continue;
          ctx.globalAlpha = Math.min(0.94, 0.22 + i * 0.9);
          ctx.beginPath();
          ctx.arc(jx, y, Math.min(r, maxR), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop(now) {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      draw(t);
      raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting) {
          if (!running) {
            running = true;
            last = performance.now();
            raf = requestAnimationFrame(loop);
          }
        } else {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.01 }
    );

    resize();
    const settle = setTimeout(resize, 1200);
    document.fonts?.ready.then(resize).catch(() => {});
    io.observe(wrapEl);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    if (!reduced) {
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    } else {
      draw(0.7);
    }

    return () => {
      running = false;
      clearTimeout(settle);
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
    };
  });
</script>

<div class="hero-canvas-wrap" bind:this={wrapEl} aria-hidden="true">
  <canvas bind:this={canvasEl}></canvas>
</div>

<style>
  .hero-canvas-wrap {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
</style>
