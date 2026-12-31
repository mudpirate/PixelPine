<script>
  import { onMount } from 'svelte';
  import { gsap, prefersReduced } from '../motion.js';

  let { pattern = 'bars', gap = 9, fps = 20, animateIn = true, alpha = 1, class: cls = '' } = $props();

  let canvasEl;
  let wrapEl;

  onMount(() => {
    const canvas = canvasEl;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReduced();
    const TAU = Math.PI * 2;
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

    let w = 0;
    let h = 0;
    let g = gap;
    let raf = 0;
    let visible = false;
    let running = false;
    let last = 0;
    let acc = 0;
    let t = 0;
    const state = { enter: animateIn && !reduced ? 0 : 1 };
    let mask = null;
    let maskW = 0;
    let maskH = 0;

    const hash = (a, b = 0) => {
      const x = Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453;
      return x - Math.floor(x);
    };

    function dot(x, y, r, a) {
      if (r < 0.18 || a <= 0.012) return;
      ctx.fillStyle = `rgba(255,255,255,${Math.min(1, a * alpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
    }

    /* Rasterise the letter S (Overused Grotesk) once per resize for the tile. */
    function makeLetterMask() {
      const off = document.createElement('canvas');
      const size = Math.round(Math.min(w, h) * 0.92);
      off.width = size;
      off.height = size;
      const c = off.getContext('2d');
      c.clearRect(0, 0, size, size);
      c.fillStyle = '#fff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = `600 ${Math.round(size * 0.86)}px "Overused Grotesk", "Helvetica Neue", Arial, sans-serif`;
      c.fillText('S', size / 2, size / 2 + size * 0.03);
      mask = c.getImageData(0, 0, size, size);
      maskW = size;
      maskH = size;
    }

    const resize = () => {
      const rect = wrapEl.getBoundingClientRect();
      w = Math.max(40, Math.round(rect.width));
      h = Math.max(40, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      g = w < 240 ? 7 : gap;
      if (pattern === 'letter') makeLetterMask();
      draw(t, true);
    };

    function draw(time, force = false) {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      const e = clamp(state.enter);
      const tt = time * 0.08; // very slow, consistent drift — same speed every time the section appears — patterns breathe gently instead of blinking

      if (pattern === 'bars') {
        const n = w < 200 ? 10 : 12;
        const mx = w * 0.16;
        const sx = (w - mx * 2) / (n - 1);
        const bottom = h * 0.84;
        const top = h * 0.15;
        const usable = bottom - top;
        for (let j = 0; j < n; j++) {
          const x = mx + sx * j;
          const target = 0.34 + 0.15 * Math.sin(tt * 1.3 + j * 0.74) + 0.09 * Math.sin(tt * 0.62 + j * 1.9 + 1.1) + 0.3 * Math.sin((j / n) * 2.4);
          const hf = clamp(target, 0.16, 0.94) * (0.25 + 0.75 * e);
          const barTop = bottom - hf * usable;
          for (let y = bottom; y > top; y -= g) {
            if (y < barTop - g) dot(x, y, 0.8, 0.14 * e);
          }
          for (let y = bottom; y >= barTop; y -= g * 0.94) {
            const k = (bottom - y) / Math.max(1, bottom - barTop);
            const sh = 0.74 + 0.26 * Math.sin(tt * 2.1 - j * 0.5 + k * 4.6);
            dot(x, y, g * 0.37 * (0.82 + 0.4 * k) * (0.86 + 0.14 * sh), (0.55 + 0.45 * k) * e);
          }
          // glowing cap
          dot(x, barTop - g * 0.15, g * 0.44, 0.95 * e);
        }
      } else if (pattern === 'steps') {
        const steps = 5;
        const pw = w * 0.3;
        const ph = h * 0.095;
        const x0 = w * 0.17;
        const dx = (w * 0.47) / (steps - 1);
        const yBottom = h * 0.86;
        const rise = (h * 0.62) / (steps - 1);
        for (let s = 0; s < steps; s++) {
          const cx = x0 + dx * s;
          const cy = yBottom - rise * s - ph / 2;
          const rx = pw / 2;
          const ry = ph / 2;
          const sdf = (px, py) => {
            const qx = Math.abs(px - cx) - rx + ry;
            const qy = Math.abs(py - cy) - ry + ry;
            return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - ry;
          };
          const pad = g * 2.4;
          for (let y = cy - ry - pad; y <= cy + ry + pad; y += g * 0.86) {
            for (let x = cx - rx - pad; x <= cx + rx + pad; x += g * 0.86) {
              const d = sdf(x, y);
              if (d > pad) continue;
              const inside = clamp(1 - d / (g * 0.8));
              if (inside <= 0.02) continue;
              const sweep = 0.62 + 0.38 * Math.sin(tt * 1.5 - s * 0.85 + (x - cx) * 0.05);
              const grow = clamp(e * 1.5 - s * 0.1);
              dot(x, y, g * 0.31 * Math.sqrt(inside) * (0.82 + 0.25 * sweep), inside * grow * (0.55 + 0.45 * sweep));
            }
          }
        }
      } else if (pattern === 'blocks') {
        const cols = 7;
        const rows = 4;
        const cw = (w * 0.72) / cols;
        const ch = (h * 0.72) / rows;
        const ox = w * 0.14 + cw / 2;
        const oy = h * 0.14 + ch / 2;
        const sub = [-1, 0, 1];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cx = ox + c * cw;
            const cy = oy + r * ch;
            const h1 = hash(c + 3, r + 1);
            const wave = 0.5 + 0.5 * Math.sin(tt * 1.05 + c * 0.62 + r * 1.4 + h1 * 4);
            const v = h1 * 0.45 + wave * 0.55;
            const onF = clamp((v - 0.34) / 0.24); // soft fade in/out instead of a hard on/off blink
            const inten = 0.14 + onF * (0.41 + 0.45 * clamp((v - 0.4) / 0.5));
            const d = g * 0.9;
            for (const sy of sub) {
              for (const sx of sub) {
                const px = cx + sx * d;
                const py = cy + sy * d;
                const edge = Math.abs(sx) + Math.abs(sy) > 1 ? 0.86 : 1;
                dot(px, py, g * 0.34 * (0.55 + onF * (0.37 + 0.22 * inten)), inten * edge * e);
              }
            }
          }
        }
      } else if (pattern === 'signal') {
        const left = w * 0.13;
        const right = w * 0.87;
        const top = h * 0.14;
        const bottom = h * 0.86;
        const cols = Math.max(10, Math.round((right - left) / (g * 1.5)));
        const sx = (right - left) / (cols - 1);
        for (let j = 0; j < cols; j++) {
          const x = left + sx * j;
          const mid = 0.5 + 0.24 * Math.sin(tt * 1.25 + j * 0.32) + 0.1 * Math.sin(tt * 0.6 + j * 1.1);
          const half = 0.2 + 0.24 * (0.5 + 0.5 * Math.sin(tt * 1.1 - j * 0.55 + 0.8));
          const span = half * (0.3 + 0.7 * e);
          const y1 = top + (mid - span) * (bottom - top);
          const y2 = top + (mid + span) * (bottom - top);
          for (let y = top; y <= bottom; y += g) {
            if (y < y1 || y > y2) {
              if ((Math.round((y - top) / g) + j) % 2 === 0) dot(x, y, 0.75, 0.12 * e);
              continue;
            }
            const k = 1 - Math.abs((y - (y1 + y2) / 2) / ((y2 - y1) / 2 + 1));
            const sh = 0.7 + 0.3 * Math.sin(tt * 2.2 + j * 0.9 + y * 0.06);
            dot(x, y, g * 0.34 * (0.75 + 0.35 * k), (0.45 + 0.55 * k) * sh * e);
          }
        }
      } else if (pattern === 'letter') {
        if (!mask) makeLetterMask();
        const ox = (w - maskW) / 2;
        const oy = (h - maskH) / 2;
        const step = g;
        for (let y = 0; y < h; y += step) {
          for (let x = 0; x < w; x += step) {
            const mx = Math.round(x - ox);
            const my = Math.round(y - oy);
            let a = 0;
            if (mx >= 0 && my >= 0 && mx < maskW && my < maskH) {
              a = mask.data[(my * maskW + mx) * 4 + 3] / 255;
            }
            const u = x / w;
            const v = y / h;
            const sweep = 0.72 + 0.28 * Math.sin(tt * 1.25 - u * 3.6 - v * 2.2);
            if (a > 0.2) {
              // full halftone dot field with wave
              const shimmer = 0.86 + 0.14 * Math.sin(tt * 2 + x * 0.07 + y * 0.05);
              dot(x, y, g * 0.5 * Math.sqrt(a) * (0.88 + 0.16 * sweep), a * shimmer * e);
            } else {
              // sparse dust halo
              const hsh = hash(x, y);
              if (hsh > 0.865) {
                dot(x + 1, y + 1, g * 0.15 * (0.6 + 0.4 * Math.sin(tt + hsh * 20)), 0.4 * e);
              }
            }
          }
        }
      } else if (pattern === 'globe') {
        const cx = w / 2;
        const cy = h / 2;
        const R = Math.min(w, h) * 0.37;
        const ang = tt * 0.32;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        for (let y = cy - R - g; y <= cy + R + g; y += g) {
          for (let x = cx - R - g; x <= cx + R + g; x += g) {
            const nx = (x - cx) / R;
            const ny = (y - cy) / R;
            const r2 = nx * nx + ny * ny;
            if (r2 > 1.03) {
              continue;
            }
            const nz = Math.sqrt(Math.max(0, 1 - r2));
            // rotate around Y axis
            const sx = nx * ca + nz * sa;
            const sz = -nx * sa + nz * ca;
            let land =
              Math.sin(sx * 2.6 + 0.7) * Math.cos(ny * 3.1 - 0.4) +
              0.7 * Math.sin(sx * 4.3 + ny * 3.4 + 1.2) +
              0.5 * Math.cos(sx * 7.1 - ny * 5.2);
            const isLand = land > 0.42;
            const shade = 0.5 + 0.5 * nz;
            const inten = isLand ? 0.92 : 0.24;
            const edge = r2 > 0.97 ? 0.75 : 1;
            dot(x, y, g * 0.38 * (isLand ? 0.95 : 0.62) * (0.72 + 0.3 * shade), inten * (0.5 + 0.5 * shade) * edge * e);
          }
        }
      } else if (pattern === 'chat') {
        const cx = w * 0.5;
        const cy = h * 0.45;
        const bw = w * 0.33;
        const bh = h * 0.23;
        const rad = Math.min(bw, bh) * 0.5;
        const fade = g * 2.2;
        const holeR = Math.min(w, h) * 0.032;
        const holes = [-1, 0, 1].map((k) => [cx + k * holeR * 3.1, cy]);
        // tail (tapered stroke from bubble bottom-left)
        const t0 = [cx - bw * 0.38, cy + bh * 0.72];
        const t1 = [cx - bw * 0.62, cy + bh * 1.5];
        const tdx = t1[0] - t0[0];
        const tdy = t1[1] - t0[1];
        const tlen2 = tdx * tdx + tdy * tdy;
        for (let y = 0; y < h; y += g) {
          for (let x = 0; x < w; x += g) {
            const px = x - cx;
            const py = y - cy;
            const qx = Math.abs(px) - bw + rad;
            const qy = Math.abs(py) - bh + rad;
            let d = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
            // tail SDF (segment with taper)
            let u = ((x - t0[0]) * tdx + (y - t0[1]) * tdy) / tlen2;
            u = clamp(u, 0, 1);
            const tcx = t0[0] + tdx * u;
            const tcy = t0[1] + tdy * u;
            const tr = w * 0.075 * (1 - u * 0.88);
            // only lower half of the tail matters
            const dTail = Math.hypot(x - tcx, y - tcy) - tr;
            const tailMask = y > cy + bh * 0.35 ? dTail : 1e9;
            d = Math.min(d, tailMask);
            if (d > fade) continue;
            // holes
            let hole = 0;
            for (const [hx, hy] of holes) {
              const hd = Math.hypot(x - hx, y - hy) - holeR;
              hole = Math.max(hole, 1 - clamp((hd + g * 1.2) / (g * 1.4)));
            }
            let i = clamp(1 - d / fade);
            i = i * i * (3 - 2 * i);
            i *= 1 - hole;
            const sweep = 0.78 + 0.22 * Math.sin(tt * 1.4 - (x / w) * 3 + (y / h) * 2);
            if (i > 0.02) dot(x, y, g * 0.42 * Math.sqrt(i) * (0.86 + 0.2 * sweep), clamp(i * 1.35) * sweep * e);
          }
        }
      } else if (pattern === 'shimmer') {
        const step = g;
        for (let y = step * 0.5; y < h; y += step) {
          for (let x = step * 0.5; x < w; x += step) {
            const u = x / w;
            const v = y / h;
            const band = Math.pow(0.5 + 0.5 * Math.sin((u * 1.5 + v * 1.0) * 4.4 - tt * 0.85), 3);
            const i = 0.1 + 0.42 * band;
            dot(x, y, g * (0.1 + 0.11 * i * 3), 0.18 + 0.4 * i);
          }
        }
      } else if (pattern === 'ready') {
        // radial dot bloom behind CTA
        const cx = w / 2;
        const cy = h / 2;
        const maxR = Math.min(w, h) * 0.46;
        const ring = (Math.sin(tt * 1.1) * 0.5 + 0.5) * 0.25 + 0.55;
        for (let y = 0; y < h; y += g) {
          for (let x = 0; x < w; x += g) {
            const dx = (x - w / 2) / 1.4;
            const dy = y - cy;
            const r = Math.hypot(dx, dy) / (maxR * 0.72);
            const theta = Math.atan2(dy, dx);
            const rays = 0.55 + 0.45 * Math.sin(theta * 9 + tt * 0.7);
            const ringBand = Math.exp(-Math.pow((r - ring) * 4.4, 2));
            const centre = Math.exp(-Math.pow(r * 2.6, 2));
            const i = clamp(rayBand(r, rays) * 0.5 + ringBand * 0.85 + centre * 0.9);
            dot(x, y, g * 0.34 * Math.sqrt(i), i * 0.85 * e);
          }
        }
      }
      // frame timing is handled in loop() below (last = ms timestamp of the previous frame)
    }

    function rayBand(r, rays) {
      return clamp(1 - r) * rays;
    }

    function loop(now) {
      if (!running) return;
      // dt is real elapsed seconds since the previous frame (capped so tab-switches/scroll breaks can't jump the animation)
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.25);
      last = now;
      // throttle to fps
      acc += dt;
      if (acc >= 1 / fps) {
        t += acc;
        acc = 0;
        draw(t);
      }
      raf = requestAnimationFrame(loop);
    }

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      acc = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (reduced) draw(0.8, true);
          else start();
        } else stop();
      },
      { threshold: 0.05 }
    );

    resize();
    io.observe(wrapEl);
    const ro = new ResizeObserver(resize);
    ro.observe(wrapEl);

    if (animateIn && !reduced) {
      const st = gsap.to(state, {
        enter: 1,
        duration: 1.6,
        ease: 'expo.out',
        scrollTrigger: { trigger: wrapEl, start: 'top 92%', once: true },
      });
      return () => {
        st.kill();
        stop();
        io.disconnect();
        ro.disconnect();
      };
    }

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
    };
  });
</script>

<div class="dot-tile {cls}" bind:this={wrapEl} aria-hidden="true">
  <canvas bind:this={canvasEl}></canvas>
</div>

<style>
  .dot-tile {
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
