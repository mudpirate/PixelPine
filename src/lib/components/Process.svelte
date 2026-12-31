<script>
  import { onMount } from 'svelte';
  import { gsap, ScrollTrigger, clamp, prefersReduced, smoothstep, lerp } from '../motion.js';

  const ROWS = 46;
  const MOTIF = [9, 10, 9, 10, 22, 10, 9, 10, 11, 9, 22, 10, 9, 10, 11, 9, 10, 9];
  const MARKERS = [];

  const STEPS = [
    {
      n: '01',
      chip: 'TODAY',
      lines: ['Share your business', 'and your city.'],
      copy: 'Send us a WhatsApp with what you do and where you’re based. Back comes a quote plus sites we’ve built for similar businesses. No long forms, no pressure and no GST.',
      start: 0.11,
      end: 0.245,
    },
    {
      n: '02',
      chip: '48 HOURS',
      lines: ['Preview your', 'homepage, free.'],
      copy: 'Within 48 hours, you’ll see a homepage design made for your business before paying anything. We handle the copy; you share the photos, services and contact info.',
      start: 0.26,
      end: 0.395,
    },
    {
      n: '03',
      chip: 'BUILD',
      lines: ['Start with 40%,', 'or nothing at all.'],
      copy: 'Starter asks for no advance. Plus, Pro and Max start with 40% down and the balance once you’re happy. If the first draft isn’t right, that 40% comes back to you.',
      start: 0.41,
      end: 0.545,
    },
    {
      n: '04',
      chip: 'LAUNCH',
      lines: ['Happy with it?', 'We launch it.'],
      copy: 'After you approve the finished site, we launch it on Cloudflare’s global network, submit it to Google and hand over your domain, hosting and logins. Starter usually takes 2–3 days.',
      start: 0.56,
      end: 0.69,
    },
  ];

  const PHASES = STEPS.map((s, i) => ({
    label: s.chip,
    chip: `STEP ${s.n}`,
    at: s.start,
    top: [26, 38.5, 51.5, 65][i],
  }));

  const FINAL_WORDS =
    'One-time build. No monthly rent. No platform fee. Free domain for year one.'.split(' ');

  let target = 0;
  let progress = $state(0);
  let sectionEl;
  let stageEl;
  let canvasEl;
  let labelEls = [];

  const finVis = $derived(smoothstep(0.705, 0.75, progress));
  const wordsLit = $derived(
    Math.floor(clamp((progress - 0.71) / 0.255) * (FINAL_WORDS.length + 1.5))
  );

  const band = (p, a, b, fin = 0.035, fout = 0.035) => {
    const inn = smoothstep(a, a + fin, p);
    const out = 1 - smoothstep(b - fout, b, p);
    return Math.min(inn, out);
  };

  onMount(() => {
    const reduced = prefersReduced();
    const canvas = canvasEl;
    const ctx = canvas.getContext('2d');
    const TAU = Math.PI * 2;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let shown = reduced ? 0.76 : 0;

    const resize = () => {
      const rect = stageEl.getBoundingClientRect();
      w = Math.max(280, rect.width);
      h = Math.max(280, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(shown);
    };

    function draw(p) {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const mobile = w < 640;
      const tablet = w <= 1024;
      const cx = w * (mobile ? 0.45 : tablet ? 0.27 : 0.36);
      const towerMix = smoothstep(0.67, 0.86, p);
      const top = h * (mobile ? 0.06 : 0.1);
      // On phones the graphic grows taller as the finale arrives, filling the space above the bottom-anchored copy
      const span = h * (mobile ? 0.44 + towerMix * 0.14 : 0.8);
      const pitch = span / (ROWS - 1);
      const dx = pitch * (mobile ? 0.64 - towerMix * 0.26 : 0.48);
      const scanP = clamp(p / 0.69);
      const scanRow = 0.5 + scanP * (ROWS - 1);
      const time = performance.now() / 1000;

      // dotted baseline column (faint guide behind everything)
      const guideAlpha = 0.09 * (1 - towerMix * 0.5);
      ctx.fillStyle = `rgba(255,255,255,${guideAlpha})`;
      for (let r = 0; r < ROWS; r++) {
        const y = top + r * pitch;
        const dots = 10;
        for (let c = 0; c < dots; c++) {
          const x = cx + (c - (dots - 1) / 2) * dx;
          ctx.beginPath();
          ctx.arc(x, y, dx * 0.2, 0, TAU);
          ctx.fill();
        }
      }

      // scanner halo
      if (p < 0.7) {
        const sy = top + clamp(scanRow, 0, ROWS - 1) * pitch;
        const halo = ctx.createRadialGradient(cx, sy, 0, cx, sy, w * 0.2);
        halo.addColorStop(0, 'rgba(255,255,255,0.08)');
        halo.addColorStop(0.4, 'rgba(255,255,255,0.03)');
        halo.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = halo;
        ctx.fillRect(cx - w * 0.22, sy - w * 0.22, w * 0.44, w * 0.44);
      }

      ctx.fillStyle = '#ffffff';

      for (let r = 0; r < ROWS; r++) {
        const y = top + r * pitch;
        const baseW = MOTIF[r % MOTIF.length];
        const depth = Math.sin(r * 1.7 + 0.6) * 0.5 + 0.5;
        const rowAlphaMod = 1 - depth * 0.16;

        // tower width grows toward bottom; top stays thin
        const rowFrac = r / (ROWS - 1);
        const towerProfile = Math.pow(rowFrac, 1.42);
        const towerW = 11 + towerProfile * (mobile ? 54 + towerMix * 10 : 52);
        const towerInfluence = towerMix * smoothstep(0.02, 0.2, rowFrac + 0.05);
        const widthDots = lerp(baseW, Math.max(baseW, towerW), towerInfluence);

        // subtle row breaks in tower for a printed, segmented look
        const gapRow = towerMix > 0.45 && r % 9 === 8 && rowFrac > 0.22;
        if (gapRow) continue;

        const dist = r - scanRow;
        let radiusFactor;
        let alpha;
        let boost = 0;

        if (towerMix > 0.05) {
          const built = smoothstep(scanRow + 1, scanRow - 1, r);
          const env = lerp(0.26, 0.9, built);
          alpha = lerp(env, 0.9 + 0.1 * Math.sin(time * 1.6 + r * 0.5), towerMix) * rowAlphaMod;
          radiusFactor = lerp(0.24, 0.4, towerMix * built);
          boost = 0.06 * Math.sin(time * 2.1 - r * 0.4 + rowFrac * 5) * towerMix;
        } else {
          const near = Math.exp(-Math.pow(dist / 1.75, 2));
          const built = smoothstep(scanRow + 0.3, scanRow - 2.2, r);
          alpha = 0.2 + built * 0.5 + near * 0.34;
          alpha *= rowAlphaMod;
          radiusFactor = 0.23 + built * 0.075 + near * 0.17;
          boost = near * 0.07;
        }

        alpha = clamp(alpha, 0, 1);
        const radius = dx * (radiusFactor + boost);

        const n = Math.max(1, Math.round(widthDots));
        for (let i = 0; i < n; i++) {
          const offset = i - (n - 1) / 2;
          const x = cx + offset * dx;
          // alternate row offset for organic lattice on wide rows
          const xShade = 1 - Math.min(0.22, Math.abs(offset) / Math.max(9, n * 0.62) * 0.2);
          const speck = 0.92 + 0.08 * Math.sin(r * 2.3 + i * 1.9);
          const rr = Math.max(0.7, radius * (0.94 + 0.06 * speck));
          ctx.globalAlpha = alpha * xShade * speck;
          ctx.beginPath();
          ctx.arc(x, y, rr, 0, TAU);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop() {
      if (!running) return;
      shown += (target - shown) * 0.16;
      if (Math.abs(target - shown) < 0.0006) shown = target;
      draw(shown);
      const rounded = Math.round(shown * 500) / 500;
      if (rounded !== progress) progress = rounded;
      raf = requestAnimationFrame(loop);
    }

    resize();

    if (reduced) {
      progress = 0.76;
      shown = 0.76;
      draw(shown);
      const ro = new ResizeObserver(resize);
      ro.observe(stageEl);
      return () => ro.disconnect();
    }

    const ctxScroll = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          target = self.progress;
        },
      });
    }, sectionEl);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!running) {
            running = true;
            raf = requestAnimationFrame(loop);
          }
        } else {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(sectionEl);

    const ro = new ResizeObserver(resize);
    ro.observe(stageEl);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      ctxScroll.revert();
    };
  });
</script>

<section class="process" id="process" bind:this={sectionEl} aria-labelledby="process-title">
  <div class="stage" bind:this={stageEl}>
    <div class="stage-bg" aria-hidden="true">
      <div class="spotlight s1"></div>
      <div class="spotlight s2"></div>
      <div class="stage-lattice"></div>
    </div>

    <canvas bind:this={canvasEl} class="process-canvas" aria-hidden="true"></canvas>

    <!-- phase markers -->
    <div class="labels" aria-hidden="true">
      {#each PHASES as d}
        <div
          class="date-label"
          style="top:{d.top}%"
          style:opacity={0.22 + 0.78 * band(progress, d.at - 0.015, d.at + 0.15, 0.03, 0.05)}
        >
          <span class="date-text num">{d.label}</span>
          <span class="day-chip num" class:accent={progress >= d.at && progress < d.at + 0.16}>{d.chip}</span>
        </div>
      {/each}
    </div>

    <div class="stage-content">
      <!-- Intro -->
      <div
        class="panel-phase intro-phase"
        style:opacity={band(progress, 0, 0.105, 0.0001, 0.03)}
        style:transform="translateY(calc(-50% + {(1 - band(progress, 0, 0.105, 0.0001, 0.03)) * 26}px))"
      >
        <span class="eyebrow">How we work <span class="count">— 02</span></span>
        <span class="mobile-day num">HELLO → LIVE · FREE DESIGN IN 48 HRS</span>
        <h2 id="process-title" class="phase-title">
          Four steps,<br /><span class="soft">from hello to live.</span>
        </h2>
      </div>

      <!-- Steps -->
      {#each STEPS as s, i}
        {@const vis = band(progress, s.start, s.end, 0.035, 0.032)}
        <div
          class="panel-phase step-phase"
          style:opacity={vis}
          style:transform="translateY(calc(-50% + {(1 - vis) * 30}px))"
          style:visibility={vis < 0.01 ? 'hidden' : 'visible'}
        >
          <span class="step-label"><i></i> Step {s.n} <span class="mobile-day num">{PHASES[i].label}</span></span>
          <h3 class="phase-title">
            {#each s.lines as line, li}
              <span class="line">{line}</span>{#if li < s.lines.length - 1}<br />{/if}
            {/each}
          </h3>
          <p class="step-copy">{s.copy}</p>
        </div>
      {/each}

      <!-- Finale -->
      <div
        class="panel-phase final-phase"
        style:opacity={finVis}
        style:transform="translateY(calc(-50% + {(1 - finVis) * 34}px))"
        style:visibility={finVis < 0.01 ? 'hidden' : 'visible'}
      >
        <span class="eyebrow">One-time build <span class="count">— the promise</span></span>
        <span class="mobile-day num">OWN IT ONCE · NO MONTHLY PLATFORM FEE</span>
        <p class="final-statement">
          {#each FINAL_WORDS as word, i}
            <span class="fw" class:lit={i < wordsLit} class:accent-final={word === 'rent.'}>{word}</span>{' '}
          {/each}
        </p>
      </div>
    </div>

    <div class="stage-hint" aria-hidden="true">
      <span class="hint-line"><i style="height:{(progress * 100).toFixed(1)}%"></i></span>
      <span class="num">{String(Math.round(progress * 100)).padStart(2, '0')}%</span>
    </div>
  </div>
</section>

<style>
  .process {
    position: relative;
    height: 430vh;
    background: #080808;
  }

  .stage {
    position: sticky;
    top: 0;
    height: 100svh;
    overflow: hidden;
    background: #0a0a0a;
    color: var(--ink);
  }

  .stage-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .spotlight {
    position: absolute;
    border-radius: 50%;
    filter: blur(110px);
  }

  .s1 {
    width: 56vw;
    height: 56vw;
    left: 8%;
    top: 2%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.1), transparent);
  }

  .s2 {
    width: 46vw;
    height: 46vw;
    right: -8%;
    top: 30%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.09), transparent);
  }

  .stage-lattice {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.13) 1px, transparent 1.2px);
    background-size: 22px 22px;
    mask-image: radial-gradient(95% 95% at 50% 50%, #000 25%, transparent 95%);
  }

  .process-canvas {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
  }

  /* ---------- labels ---------- */

  .labels {
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    --col-x: 36%;
  }

  .date-label {
    position: absolute;
    inset: 0 0 auto 0;
    height: 0;
    font-size: 0.67rem;
    letter-spacing: 0.05em;
    color: var(--ink-soft);
    white-space: nowrap;
  }

  .date-text {
    position: absolute;
    left: 9%;
    top: 0;
    width: 6.8rem;
    transform: translateY(-50%);
    text-align: right;
    font-weight: 500;
  }

  .day-chip {
    position: absolute;
    left: calc(var(--col-x) - 9.4rem);
    top: 0;
    transform: translateY(-50%);
    font-weight: 500;
    color: var(--ink-soft);
    letter-spacing: 0.04em;
    transition: color 0.3s;
  }

  .day-chip.accent {
    color: var(--ink);
  }

  /* ---------- content phases ---------- */

  .stage-content {
    position: absolute;
    z-index: 3;
    left: 50%;
    top: 50%;
    width: min(36rem, 43%);
    height: 24rem;
    margin-top: -12rem;
    pointer-events: none;
  }

  .panel-phase {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    will-change: transform, opacity;
  }

  .phase-title {
    font-size: clamp(2.1rem, 1.15rem + 2.7vw, 4rem);
    font-weight: 500;
    line-height: 1.04;
    letter-spacing: -0.05em;
    color: #fafaf7;
    text-wrap: balance;
  }

  .intro-phase .phase-title {
    margin-top: 1rem;
  }

  .mobile-day {
    display: none;
    align-items: center;
    align-self: flex-start;
    margin-top: 0.8rem;
    padding: 0.28rem 0.6rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.04);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    color: var(--ink-soft);
    white-space: nowrap;
  }

  .step-label .mobile-day {
    margin-top: 0;
    margin-left: 0.35rem;
    color: var(--ink-soft);
  }

  .intro-phase .soft {
    color: #7c7c79;
  }

  .step-label {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: -0.01em;
    color: #e9e9e5;
    margin-bottom: 1.15rem;
  }

  .step-label i {
    width: 0.42rem;
    height: 0.42rem;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.16);
  }

  .step-copy {
    margin-top: 1.35rem;
    max-width: 34rem;
    font-size: clamp(1rem, 0.92rem + 0.3vw, 1.22rem);
    line-height: 1.48;
    color: #b4b4b0;
    letter-spacing: -0.02em;
  }

  .final-phase .eyebrow {
    margin-bottom: 1.1rem;
  }

  .final-statement {
    font-size: clamp(1.55rem, 0.95rem + 1.7vw, 2.75rem);
    font-weight: 500;
    line-height: 1.14;
    letter-spacing: -0.045em;
    color: var(--ink);
    max-width: 19em;
  }

  .fw {
    color: rgba(255, 255, 255, 0.19);
    transition: color 0.45s var(--ease-out);
  }

  .fw.lit {
    color: #f6f6f3;
  }

  .fw.accent-final.lit {
    color: var(--accent);
  }

  /* ---------- side progress ---------- */

  .stage-hint {
    position: absolute;
    right: var(--gutter);
    bottom: 2rem;
    z-index: 4;
    display: flex;
    align-items: center;
    gap: 0.7rem;
    font-size: 0.68rem;
    letter-spacing: 0.08em;
    color: var(--ink-dim);
  }

  .hint-line {
    position: relative;
    display: block;
    width: 1px;
    height: 2.6rem;
    background: rgba(255, 255, 255, 0.14);
    overflow: hidden;
  }

  .hint-line i {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    background: var(--accent);
    transition: height 0.15s linear;
  }

  @media (max-width: 1024px) {
    .labels {
      --col-x: 27%;
    }

    .date-text {
      display: none;
    }

    .day-chip {
      left: calc(var(--col-x) - 5.6rem);
    }

    .stage-content {
      left: 44%;
      width: 50%;
    }
  }

  @media (max-width: 640px) {
    .process {
      height: 360vh;
    }

    .labels {
      display: none;
    }

    .step-label {
      margin-bottom: 0.8rem;
      flex-wrap: wrap;
      row-gap: 0.45rem;
    }

    .mobile-day {
      display: inline-flex;
    }

    .intro-phase .phase-title {
      margin-top: 0.7rem;
    }

    .final-phase .eyebrow {
      margin-bottom: 0;
    }

    .stage-content {
      left: var(--gutter);
      right: var(--gutter);
      width: auto;
      top: auto;
      bottom: 1.5rem;
      height: min(20rem, 38svh);
      margin-top: 0;
    }

    /* Panels carry an inline -50% shift for desktop; on phones anchor every phase to the same bottom line */
    .panel-phase {
      transform: none !important;
      justify-content: flex-end;
    }

    .phase-title {
      font-size: clamp(1.7rem, 1rem + 4.6vw, 2.6rem);
    }

    .step-copy {
      margin-top: 0.95rem;
      font-size: 0.94rem;
      line-height: 1.45;
      max-width: 30rem;
    }

    .final-statement {
      margin-top: 0.75rem;
      font-size: clamp(1.32rem, 0.8rem + 2.9vw, 1.8rem);
    }

    .stage-hint {
      display: none;
    }
  }

  /* Short landscape (phones rotated, small laptops): pin content inside the visible stage */
  @media (max-height: 540px) and (min-width: 641px) {
    .stage-content {
      top: calc(var(--header-h) + 0.4rem);
      bottom: 0.8rem;
      height: auto;
      margin-top: 0;
    }

    /* Panels carry an inline -50% shift for tall stages; drop it so text stays below the header here */
    .panel-phase {
      transform: none !important;
    }

    .phase-title {
      font-size: clamp(1.6rem, 1rem + 2vw, 2.4rem);
    }

    .step-label {
      margin-bottom: 0.65rem;
      font-size: 0.72rem;
    }

    .step-copy {
      margin-top: 0.7rem;
      font-size: 0.88rem;
      line-height: 1.4;
    }

    .final-statement {
      font-size: clamp(1.25rem, 0.8rem + 1.4vw, 1.9rem);
    }

    .stage-hint {
      bottom: 0.9rem;
    }
  }

  @media (max-width: 640px) and (max-height: 540px) {
    .stage-content {
      top: auto;
      bottom: 0.7rem;
      height: min(10.5rem, 42svh);
    }

    .phase-title {
      font-size: clamp(1.25rem, 0.9rem + 2vw, 1.7rem);
      line-height: 1.02;
    }

    .step-label {
      margin-bottom: 0.45rem;
      font-size: 0.7rem;
    }

    .step-copy {
      margin-top: 0.5rem;
      font-size: 0.82rem;
      line-height: 1.38;
    }

    .final-statement {
      font-size: clamp(1.1rem, 0.8rem + 1.6vw, 1.45rem);
    }
  }
</style>
