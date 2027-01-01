<script>
  import { onMount } from 'svelte';
  import { PROJECTS, readyDate } from '../data.js';
  import {
    gsap,
    ScrollTrigger,
    clamp,
    lerp,
    smoothstep,
    prefersReduced,
  } from '../motion.js';

  const READY = readyDate();
  const LINE1 = 'Crafted in code.'.split('');
  const LINE2 = 'Built to be found.'.split('');
  const CARD_COUNT = PROJECTS.length + 1; // projects + "your website" card
  const LAST = CARD_COUNT - 1;

  let sectionEl;
  let stageEl;
  let target = 0;
  let progress = $state(0);
  let vw = $state(1440);

  const cardAlpha = $derived(smoothstep(0.045, 0.1, progress));
  const carIndex = $derived(clamp((progress - 0.055) / 0.86, 0, 1) * LAST);
  const headingOpacity = $derived(lerp(1, 0.26, smoothstep(0.055, 0.135, progress)));
  const line2Opacity = $derived(smoothstep(0.055, 0.115, progress));
  const activeIdx = $derived(clamp(Math.round(carIndex), 0, LAST));
  const infoOpacity = $derived(smoothstep(0.06, 0.11, progress));
  const introHintOpacity = $derived(1 - smoothstep(0.03, 0.075, progress));
  const waveAmp = $derived(
    15 * smoothstep(0.045, 0.13, progress) * (1 - 0.7 * smoothstep(0.84, 1, progress))
  );

  function letterStyle(i, line) {
    const phase = progress * 23 + line * 1.35;
    const y = Math.sin(phase + i * 0.62 + line * 0.7) * waveAmp;
    const rot = Math.cos(phase + i * 0.48) * waveAmp * 0.22;
    return `transform: translate3d(0, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg);`;
  }

  function cardStyle(i) {
    const delta = i - carIndex;
    const abs = Math.abs(delta);
    const mobile = vw < 720;
    const step = mobile ? 0.76 : 0.6;
    const R = mobile ? Math.min(320, vw * 0.8) : Math.min(610, Math.max(430, vw * 0.4));
    const theta = clamp(delta * step, -1.5, 1.5);
    const x = Math.sin(theta) * R;
    const z = (Math.cos(theta) - 1) * R;
    const rotY = (theta * 180) / Math.PI * 0.72;
    const fade = 1 - smoothstep(1.7, 2.35, abs);
    const opacity = cardAlpha * fade;
    const blur = abs > 1.55 ? Math.min(4, (abs - 1.55) * 3) : 0;
    const zIndex = 60 - Math.round(abs * 10);
    return [
      `transform: translate3d(calc(-50% + ${x.toFixed(1)}px), -50%, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg)`,
      `opacity:${opacity.toFixed(3)}`,
      `z-index:${zIndex}`,
      blur > 0.05 ? `filter: blur(${blur.toFixed(2)}px)` : '',
      `pointer-events:${abs < 0.6 ? 'auto' : 'none'}`,
    ]
      .filter(Boolean)
      .join(';');
  }

  function isActive(i) {
    return Math.abs(i - carIndex) < 0.5;
  }

  const activeProject = $derived(activeIdx < LAST ? PROJECTS[activeIdx] : null);

  onMount(() => {
    const reduced = prefersReduced();
    vw = window.innerWidth;
    const onResize = () => (vw = window.innerWidth);
    window.addEventListener('resize', onResize);

    if (reduced) {
      progress = 0.46;
      return () => {
        window.removeEventListener('resize', onResize);
      };
    }

    let running = false;
    let raf = 0;
    let shown = 0;

    const loop = () => {
      if (!running) return;
      shown += (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.0004) shown = target;
      const rounded = Math.round(shown * 800) / 800;
      if (rounded !== progress) progress = rounded;
      raf = requestAnimationFrame(loop);
    };

    const ctx = gsap.context(() => {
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

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ctx.revert();
      window.removeEventListener('resize', onResize);
    };
  });
</script>

<section class="work" id="work" bind:this={sectionEl} aria-labelledby="work-title">
  <div class="work-stage" bind:this={stageEl}>
    <div class="work-bg" aria-hidden="true">
      <div class="work-spot ws1"></div>
      <div class="work-spot ws2"></div>
      <div class="work-lattice"></div>
    </div>

    <div class="work-eyebrow">
      <span class="eyebrow">Client work <span class="count">— 03</span></span>
    </div>

    <!-- Wave typography behind the carousel -->
    <div class="wave-copy" style:opacity={headingOpacity} aria-hidden="true">
      <h2 class="wave-line" id="work-title">
        {#each LINE1 as ch, i}
          <span class="wl" style={letterStyle(i, 0)}>{ch === ' ' ? '\u00A0' : ch}</span>
        {/each}
      </h2>
      <div class="wave-line wave-line-2" style:opacity={line2Opacity}>
        {#each LINE2 as ch, i}
          <span class="wl" style={letterStyle(i, 1)}>{ch === ' ' ? '\u00A0' : ch}</span>
        {/each}
      </div>
    </div>

    <!-- 3D carousel -->
    <div class="carousel" style:pointer-events={cardAlpha < 0.05 ? 'none' : 'auto'}>
      {#each PROJECTS as p, i}
        <div class="carousel-card" style={cardStyle(i)}>
          <article
            class="site-card v-{p.variant}"
            aria-label="{p.brand} — {p.title}"
            aria-hidden={!isActive(i)}
          >
            {#if p.variant === 'alma'}
              <div class="sc-nav">
                <span class="sc-logo">ATC</span>
                <span class="sc-links"><i>Club</i><i>Heritage</i><i>Football</i></span>
                <span class="sc-pill">Join us</span>
              </div>
              <div class="sc-alma-title">
                <span class="sc-kicker">Heritage &amp; football club · Est. 1981</span>
                <h4>ADIBASI<br />TARZAN CLUB</h4>
              </div>
              <div class="sc-alma-media">
                <img src={p.img} alt="Misty hills at sunrise, home of the club" loading={i === 0 ? 'eager' : 'lazy'} />
                <div class="sc-alma-caption">
                  <span>Rooted in Kaliyaganj</span>
                  <span class="sc-round">Our story ↗</span>
                </div>
              </div>
            {:else if p.variant === 'pipou'}
              <img class="sc-cover" src={p.img} alt="Sunset over the coast on a Bharat Tirtha tour" loading="lazy" />
              <div class="sc-cover-shade"></div>
              <div class="sc-nav on-dark">
                <span class="sc-logo">BHARAT TIRTHA</span>
                <span class="sc-links"><i>Tours</i><i>Yatras</i><i>About</i></span>
                <span class="sc-pill light">Book a tour</span>
              </div>
              <div class="sc-pipou-content">
                <span class="sc-kicker light">Tour &amp; travel since 1957 — Kolkata</span>
                <h4>BHARAT<br />TIRTHA</h4>
                <div class="sc-pipou-row">
                  <span>Every pilgrimage, thoughtfully planned.</span>
                  <span class="sc-round light">Explore tours →</span>
                </div>
              </div>
            {:else if p.variant === 'cinema'}
              <div class="sc-cinema-top">
                <div class="sc-nav on-dark">
                  <span class="sc-logo">ANX</span>
                  <span class="sc-links"><i>Work</i><i>Reels</i><i>About</i></span>
                  <span class="sc-pill light">Hire me</span>
                </div>
                <span class="sc-kicker light">Video editor — Brands, reels &amp; long-form</span>
                <h4>Ayush Nayak<br /><em>video editor.</em></h4>
                <p>Brand commercials, fashion films, and culinary reels built to captivate.</p>
              </div>
              <div class="sc-cinema-media">
                <img src={p.img} alt="Sepia film still of hills and trees" loading="lazy" />
                <span class="sc-stamp">SHOW<br />REEL</span>
              </div>
            {:else if p.variant === 'euphorie'}
              <div class="sc-euph-top">
                <div class="sc-nav on-dark">
                  <span class="sc-logo">CYBERNEX</span>
                  <span class="sc-links"><i>Cyber crime</i><i>Cases</i><i>Contact</i></span>
                </div>
                <span class="sc-kicker light">Cyber crime law practice · Lalbazar, Kolkata</span>
              </div>
              <div class="sc-euph-media">
                <img src={p.img} alt="Abstract deep blue hero visual" loading="lazy" />
                <span class="sc-euph-tag">Ranked #1 on Google<br />AI Overview</span>
              </div>
              <h4 class="sc-euph-title">CYBERNEX</h4>
              <div class="sc-euph-foot">
                <span>Adv. Roshan Kumar</span>
                <span>Bank freeze · Online fraud · Data leaks</span>
              </div>
            {:else if p.variant === 'evasions'}
              <div class="sc-evas-media">
                <img src={p.img} alt="Path through a misty forest" loading="lazy" />
                <span class="sc-evas-badge">India +<br />6 nations</span>
              </div>
              <div class="sc-evas-main">
                <div class="sc-nav">
                  <span class="sc-logo">MISHRA &amp; CO.</span>
                  <span class="sc-links"><i>Tax</i><i>Incorporation</i><i>NRI</i></span>
                </div>
                <span class="sc-kicker">Tax &amp; company formation — Delhi</span>
                <h4>MISHRA<br />&amp; ASSOC.</h4>
                <p>Income tax, GST, company incorporation, and NRI advisory across India and six nations.</p>
                <span class="sc-evas-link">See all services <b>→</b></span>
              </div>
            {:else}
              <img class="sc-cover right" src={p.img} alt="Green campus trees" loading="lazy" />
              <div class="sc-kin-main">
                <div class="sc-nav on-dark">
                  <span class="sc-logo">SWAGAT</span>
                  <span class="sc-links"><i>Schools</i><i>Admissions</i><i>Results</i></span>
                </div>
                <span class="sc-kicker light">Schools &amp; institutions — Odisha</span>
                <h4>Learn today,<br /><em>lead tomorrow.</em></h4>
                <span class="sc-kin-link">Explore admissions <b>→</b></span>
              </div>
            {/if}
            <span class="sc-idx">{p.idx}</span>
          </article>
        </div>
      {/each}

      <!-- Final "ready on" card -->
      <div class="carousel-card" style={cardStyle(PROJECTS.length)}>
        <article class="site-card v-ready" aria-label="Your free homepage design — ready by {READY}" aria-hidden={!isActive(PROJECTS.length)}>
          <div class="ready-lattice" aria-hidden="true"></div>
          <div class="ready-inner">
            <span class="ready-icon" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6">
                <circle cx="16" cy="16" r="9" stroke-dasharray="3.2 3.2" />
                <path d="M10.5 10.5l3.2 8.2 2.3-4.4 4.4-2.3-8.2-3.2 1.7 4.7" stroke-linejoin="round" />
              </svg>
            </span>
            <p class="ready-line">Your complimentary homepage concept — ready by</p>
            <p class="ready-date">{READY}</p>
            <p class="ready-foot">Delivered within 48 hours of your first message —<br />review it before making any payment.</p>
          </div>
        </article>
      </div>
    </div>

    <!-- bottom information -->
    <div class="work-foot">
      <div class="work-active" style:opacity={infoOpacity} style:transform="translateY({(1 - infoOpacity) * 12}px)">
        {#key activeIdx}
          <div class="work-active-inner">
            {#if activeProject}
              <span class="work-count num">{activeProject.idx} <span class="soft">/ 0{LAST + 1}</span></span>
              <div>
                <p class="work-brand">{activeProject.brand}</p>
                <p class="work-tag">{activeProject.tag}</p>
              </div>
            {:else}
              <span class="work-count num">0{LAST + 1} <span class="soft">/ 0{LAST + 1}</span></span>
              <div>
                <p class="work-brand">YOUR BUSINESS</p>
                <p class="work-tag">Up next · Free homepage concept in 48 hours</p>
              </div>
            {/if}
          </div>
        {/key}
      </div>

      <div class="work-hint" style:opacity={infoOpacity}>
        <span class="num">{String(activeIdx + 1).padStart(2, '0')} / {String(CARD_COUNT).padStart(2, '0')}</span>
        <span class="hint-rule"><i style="transform:scaleX({(activeIdx + 1) / CARD_COUNT})"></i></span>
        <span>Scroll to explore</span>
      </div>

      <div class="work-intro-hint" style:opacity={introHintOpacity}>
        <span class="scroll-dot"></span> Scroll — six Pixel Pine client builds, followed by yours
      </div>
    </div>
  </div>
</section>

<style>
  .work {
    position: relative;
    height: 560vh;
    background: #060606;
  }

  .work-stage {
    position: sticky;
    top: 0;
    height: 100svh;
    overflow: hidden;
    background: #0a0a0a;
    color: var(--ink);
    isolation: isolate;
  }

  .work-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .work-spot {
    position: absolute;
    border-radius: 50%;
    filter: blur(110px);
  }

  .ws1 {
    width: 70vw;
    height: 60vw;
    left: 15%;
    top: -10%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.12), transparent);
  }

  .ws2 {
    width: 50vw;
    height: 50vw;
    right: -6%;
    bottom: -15%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.13), transparent);
  }

  .work-lattice {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1.2px);
    background-size: 24px 24px;
    mask-image: radial-gradient(90% 85% at 50% 48%, #000 25%, transparent 95%);
  }

  .work-eyebrow {
    position: absolute;
    z-index: 5;
    left: var(--gutter);
    top: calc(var(--header-h) + 0.8rem);
  }

  /* ---------- wave typography ---------- */

  .wave-copy {
    position: absolute;
    z-index: 1;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -54%);
    width: max-content;
    max-width: 94vw;
    text-align: center;
    will-change: opacity;
  }

  .wave-line {
    display: flex;
    justify-content: center;
    flex-wrap: nowrap;
    font-size: clamp(2.6rem, 0.9rem + 5vw, 6.2rem);
    font-weight: 500;
    line-height: 1.02;
    letter-spacing: -0.055em;
    color: #f6f6f2;
    white-space: nowrap;
  }

  .wave-line-2 {
    color: #d8d8d3;
  }

  .wl {
    display: inline-block;
    will-change: transform;
  }

  /* ---------- carousel ---------- */

  .carousel {
    position: absolute;
    inset: 0;
    z-index: 2;
    perspective: 1500px;
    perspective-origin: 50% 46%;
    transition: pointer-events 0.3s;
  }

  .carousel-card {
    position: absolute;
    left: 50%;
    top: 47%;
    width: clamp(300px, 35vw, 530px);
    aspect-ratio: 16 / 10.4;
    will-change: transform, opacity, filter;
    backface-visibility: hidden;
  }

  .site-card {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: clamp(0.6rem, 1.2vw, 1rem);
    overflow: hidden;
    container-type: inline-size;
    box-shadow:
      0 50px 90px -30px rgba(0, 0, 0, 0.85),
      0 18px 36px -18px rgba(0, 0, 0, 0.7),
      0 0 0 1px rgba(255, 255, 255, 0.08);
    background: #111;
    color: #111;
    font-family: var(--font-sans);
    letter-spacing: -0.03em;
    user-select: none;
  }

  .site-card h4 {
    font-weight: 500;
    letter-spacing: -0.055em;
    line-height: 0.94;
  }

  .sc-nav {
    position: relative;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2cqw;
    font-size: 1.7cqw;
    line-height: 1;
    letter-spacing: -0.01em;
  }

  .sc-logo {
    font-weight: 600;
    letter-spacing: -0.03em;
    font-size: 1.85cqw;
  }

  .sc-links {
    display: flex;
    gap: 2.4cqw;
    opacity: 0.72;
    font-weight: 400;
  }

  .sc-links i {
    font-style: normal;
  }

  .sc-pill {
    display: inline-flex;
    align-items: center;
    padding: 1.15cqw 2.1cqw;
    border-radius: 99cqw;
    background: #14241c;
    color: #f1efe7;
    font-weight: 500;
    font-size: 1.55cqw;
  }

  .sc-pill.light {
    background: rgba(255, 255, 255, 0.94);
    color: #111;
  }

  .sc-nav.on-dark {
    color: #f5f4ef;
  }

  .sc-kicker {
    display: block;
    font-size: 1.45cqw;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-weight: 500;
    opacity: 0.72;
  }

  .sc-kicker.light {
    color: #f5f4ef;
    opacity: 0.8;
  }

  .sc-cover {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .sc-cover.right {
    left: 38%;
    width: 62%;
  }

  .sc-cover-shade {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg, rgba(6, 10, 14, 0.62) 0%, rgba(6, 10, 14, 0.05) 34%, rgba(6, 10, 14, 0.22) 58%, rgba(6, 10, 14, 0.86) 100%);
  }

  .sc-idx {
    position: absolute;
    z-index: 5;
    right: 3.2cqw;
    top: 2.6cqw;
    display: none;
  }

  /* ----- ALMA VERA ----- */

  .v-alma {
    background: #ece5d6;
    color: #1b2a22;
    padding: 3.6cqw 4cqw 0;
    display: flex;
    flex-direction: column;
  }

  .v-alma .sc-pill {
    background: #1c3227;
    color: #f0eadc;
  }

  .sc-alma-title {
    position: relative;
    z-index: 2;
    padding: 4.2cqw 0 2.2cqw;
    text-align: center;
  }

  .sc-alma-title h4 {
    font-size: 10.8cqw;
    letter-spacing: -0.04em;
    margin-top: 1.1cqw;
    font-weight: 500;
  }

  .sc-alma-media {
    position: relative;
    flex: 1;
    min-height: 0;
    margin-inline: -1.6cqw;
    border-radius: 1.4cqw 1.4cqw 0 0;
    overflow: hidden;
  }

  .sc-alma-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 62%;
  }

  .sc-alma-caption {
    position: absolute;
    left: 3cqw;
    right: 3cqw;
    bottom: 2.6cqw;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #f3f0e6;
    font-size: 2.1cqw;
    font-weight: 500;
    letter-spacing: -0.03em;
    text-shadow: 0 1px 12px rgba(0, 0, 0, 0.35);
  }

  .sc-round {
    display: inline-flex;
    align-items: center;
    padding: 1.2cqw 2cqw;
    border-radius: 99cqw;
    background: rgba(245, 242, 232, 0.94);
    color: #1b2a22;
    font-size: 1.55cqw;
    font-weight: 500;
    text-shadow: none;
  }

  .sc-round.light {
    background: #f5f3ee;
    color: #141414;
  }

  /* ----- PIPOU LETTE ----- */

  .v-pipou {
    color: #f7f4ec;
  }

  .v-pipou .sc-nav {
    position: absolute;
    inset: 3.6cqw 4cqw auto;
  }

  .sc-pipou-content {
    position: absolute;
    left: 4cqw;
    right: 4cqw;
    bottom: 3.8cqw;
  }

  .sc-pipou-content h4 {
    font-size: 10.6cqw;
    line-height: 0.82;
    margin: 1.6cqw 0 2.4cqw;
    color: #fbf8f1;
  }

  .sc-pipou-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2cqw;
    font-size: 2cqw;
    font-weight: 400;
    color: #f2eee5;
  }

  /* ----- FRAMASUD ----- */

  .v-cinema {
    display: flex;
    flex-direction: column;
    background: #0c0c0d;
    color: #f1eee7;
  }

  .sc-cinema-top {
    position: relative;
    flex: 0 0 55%;
    padding: 3.4cqw 4cqw 2cqw;
    background:
      radial-gradient(90% 130% at 85% -10%, rgba(255, 255, 255, 0.22), transparent 55%),
      #0c0c0d;
  }

  .sc-cinema-top .sc-kicker {
    margin-top: 3.6cqw;
  }

  .sc-cinema-top h4 {
    font-size: 7.3cqw;
    line-height: 0.94;
    margin-top: 1.2cqw;
    color: #f4f0e7;
  }

  .sc-cinema-top h4 em {
    font-style: italic;
    font-weight: 400;
    color: var(--accent);
  }

  .sc-cinema-top p {
    position: absolute;
    right: 4cqw;
    bottom: 2.2cqw;
    max-width: 22cqw;
    font-size: 1.6cqw;
    line-height: 1.35;
    color: rgba(245, 241, 232, 0.62);
    letter-spacing: -0.01em;
  }

  .sc-cinema-media {
    position: relative;
    flex: 1;
    min-height: 0;
  }

  .sc-cinema-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 55%;
    filter: sepia(0.35) contrast(1.05);
  }

  .sc-stamp {
    position: absolute;
    right: 3.6cqw;
    top: 3cqw;
    display: grid;
    place-items: center;
    width: 12.5cqw;
    height: 12.5cqw;
    border-radius: 50%;
    background: var(--accent);
    color: #0a0a0a;
    font-size: 2.2cqw;
    font-weight: 600;
    line-height: 1.05;
    letter-spacing: -0.02em;
    text-align: center;
    transform: rotate(9deg);
    box-shadow: 0 1cqw 3cqw rgba(0, 0, 0, 0.35);
  }

  /* ----- EUPHORIE ----- */

  .v-euphorie {
    background: #071a3c;
    color: #f4f1ea;
    overflow: hidden;
  }

  .sc-euph-top {
    position: relative;
    z-index: 3;
    padding: 3.4cqw 4cqw 0;
  }

  .sc-euph-top .sc-kicker {
    margin-top: 2.8cqw;
  }

  .sc-euph-media {
    position: absolute;
    inset: 13% 9% 12% 22%;
    border-radius: 40% 40% 1.2cqw 1.2cqw;
    overflow: hidden;
    background: #0d2a5f;
  }

  .sc-euph-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 48% 45%;
    mix-blend-mode: screen;
    filter: saturate(1.25) contrast(1.05);
    opacity: 0.92;
  }

  .sc-euph-media::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(60% 60% at 50% 45%, transparent 30%, rgba(5, 17, 44, 0.85) 100%);
  }

  .sc-euph-tag {
    position: absolute;
    z-index: 2;
    right: 4cqw;
    top: 34%;
    font-size: 1.55cqw;
    line-height: 1.3;
    text-align: right;
    color: rgba(244, 241, 234, 0.85);
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }

  .sc-euph-title {
    position: absolute;
    z-index: 3;
    left: 4cqw;
    bottom: 14%;
    font-size: 13.4cqw;
    line-height: 0.8;
    color: var(--accent);
    letter-spacing: -0.06em;
    font-weight: 600;
    text-shadow: 0 2cqw 6cqw rgba(4, 12, 34, 0.5);
  }

  .sc-euph-foot {
    position: absolute;
    z-index: 3;
    left: 4cqw;
    right: 4cqw;
    bottom: 3.6cqw;
    display: flex;
    justify-content: space-between;
    gap: 1.5cqw;
    font-size: 1.55cqw;
    color: rgba(244, 241, 234, 0.72);
    border-top: 1px solid rgba(255, 255, 255, 0.16);
    padding-top: 1.6cqw;
  }

  /* ----- ÉVASIONS ----- */

  .v-evasions {
    background: #e8e8de;
    color: #16211a;
  }

  .sc-evas-media {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 46%;
    overflow: hidden;
  }

  .sc-evas-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 48% 50%;
    filter: saturate(0.72) contrast(1.06) brightness(1.06);
  }

  .sc-evas-media::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, #e8e8de 0%, rgba(232, 232, 222, 0) 30%);
  }

  .sc-evas-badge {
    position: absolute;
    z-index: 2;
    right: 3cqw;
    bottom: 3cqw;
    display: grid;
    place-items: center;
    width: 11.5cqw;
    height: 11.5cqw;
    border-radius: 50%;
    background: #16211a;
    color: #e8e8de;
    font-size: 2.1cqw;
    font-weight: 500;
    line-height: 1.05;
    text-align: center;
    transform: rotate(-8deg);
  }

  .sc-evas-main {
    position: relative;
    z-index: 2;
    width: 62%;
    height: 100%;
    padding: 3.6cqw 0 3.6cqw 4cqw;
    display: flex;
    flex-direction: column;
  }

  .sc-evas-main .sc-kicker {
    margin-top: 8.5cqw;
  }

  .sc-evas-main h4 {
    font-size: 8.8cqw;
    margin-top: 1.2cqw;
    margin-left: -0.4cqw;
  }

  .sc-evas-main p {
    margin-top: 2cqw;
    font-size: 1.8cqw;
    line-height: 1.38;
    max-width: 24cqw;
    color: rgba(22, 33, 26, 0.7);
    letter-spacing: -0.015em;
  }

  .sc-evas-link {
    margin-top: auto;
    display: inline-flex;
    align-items: center;
    gap: 1.2cqw;
    font-size: 1.85cqw;
    font-weight: 500;
  }

  .sc-evas-link b,
  .sc-kin-link b {
    display: grid;
    place-items: center;
    width: 3.4cqw;
    height: 3.4cqw;
    border-radius: 50%;
    background: #16211a;
    color: #e8e8de;
    font-size: 1.8cqw;
    font-weight: 400;
  }

  /* ----- KINETIC ----- */

  .v-kinetic {
    background: #0c130e;
    color: #eef1e6;
  }

  .v-kinetic::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(8, 14, 10, 0.96) 32%, rgba(8, 14, 10, 0.22) 72%, rgba(8, 14, 10, 0.1) 100%);
  }

  .sc-kin-main {
    position: relative;
    z-index: 2;
    width: 64%;
    height: 100%;
    padding: 3.6cqw 0 3.8cqw 4cqw;
    display: flex;
    flex-direction: column;
  }

  .sc-kin-main .sc-kicker {
    margin-top: 9cqw;
    color: #c9f27b;
    opacity: 0.86;
  }

  .sc-kin-main h4 {
    font-size: 7.2cqw;
    line-height: 0.95;
    margin-top: 1.4cqw;
    color: #f2f3e9;
  }

  .sc-kin-main h4 em {
    font-style: italic;
    font-weight: 400;
    color: #c9f27b;
  }

  .sc-kin-link {
    margin-top: auto;
    display: inline-flex;
    align-items: center;
    gap: 1.2cqw;
    font-size: 1.8cqw;
    font-weight: 500;
  }

  .sc-kin-link b {
    background: #c9f27b;
    color: #0c130e;
  }

  /* ----- READY CARD ----- */

  .v-ready {
    background:
      radial-gradient(120% 100% at 50% 0%, #1d1d1d 0%, #101010 48%, #0a0a0a 100%);
    color: #f5f5f1;
    display: grid;
    place-items: center;
    box-shadow:
      0 50px 90px -30px rgba(0, 0, 0, 0.9),
      0 0 0 1px rgba(255, 255, 255, 0.12),
      0 0 80px -20px rgba(255, 255, 255, 0.25);
  }

  .ready-lattice {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.22) 1px, transparent 1.2px);
    background-size: 18px 18px;
    mask-image: radial-gradient(70% 70% at 50% 50%, #000 0%, transparent 80%);
  }

  .ready-inner {
    position: relative;
    z-index: 1;
    text-align: center;
    padding: 5cqw;
  }

  .ready-icon {
    display: inline-grid;
    place-items: center;
    width: 12cqw;
    height: 12cqw;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: var(--accent);
    margin-bottom: 3.4cqw;
  }

  .ready-icon svg {
    width: 4.4cqw;
    height: 4.4cqw;
  }

  .ready-line {
    font-size: 4.1cqw;
    font-weight: 500;
    letter-spacing: -0.045em;
    line-height: 1.1;
    color: #f5f5f1;
  }

  .ready-date {
    font-size: 3.3cqw;
    font-weight: 500;
    letter-spacing: -0.04em;
    line-height: 1.2;
    color: var(--accent);
    margin-top: 0.5cqw;
  }

  .ready-foot {
    margin-top: 3.4cqw;
    font-size: 1.85cqw;
    line-height: 1.45;
    color: var(--ink-dim);
    letter-spacing: -0.015em;
  }

  /* ---------- footer overlays ---------- */

  .work-foot {
    position: absolute;
    z-index: 4;
    inset: auto 0 0 0;
    padding: 0 var(--gutter) clamp(1.25rem, 2vw, 2rem);
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1.5rem;
    pointer-events: none;
  }

  .work-active {
    min-width: 16rem;
    min-height: 3.2rem;
  }

  .work-active-inner {
    display: flex;
    align-items: flex-end;
    gap: 1.1rem;
    animation: metaIn 0.5s var(--ease-out) both;
  }

  @keyframes metaIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .work-count {
    display: inline-flex;
    align-items: baseline;
    gap: 0.25rem;
    font-size: 2.2rem;
    font-weight: 500;
    line-height: 0.9;
    letter-spacing: -0.05em;
    color: var(--ink);
  }

  .work-count .soft {
    font-size: 0.8rem;
    letter-spacing: 0;
    color: var(--ink-dim);
  }

  .work-brand {
    font-size: 0.95rem;
    font-weight: 500;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }

  .work-tag {
    margin-top: 0.2rem;
    font-size: 0.78rem;
    color: var(--ink-dim);
  }

  .work-hint {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-size: 0.72rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--ink-soft);
    white-space: nowrap;
  }

  .hint-rule {
    display: block;
    width: 4.2rem;
    height: 1px;
    background: rgba(255, 255, 255, 0.16);
    overflow: hidden;
  }

  .hint-rule i {
    display: block;
    width: 100%;
    height: 100%;
    background: var(--accent);
    transform-origin: left center;
    transition: transform 0.2s linear;
  }

  .work-intro-hint {
    position: absolute;
    left: 50%;
    bottom: clamp(1.5rem, 3vw, 2.4rem);
    transform: translateX(-50%);
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-size: 0.74rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink-soft);
    white-space: nowrap;
  }

  .scroll-dot {
    width: 0.42rem;
    height: 0.42rem;
    border-radius: 50%;
    background: var(--accent);
    animation: bobDot 1.8s ease-in-out infinite;
  }

  @keyframes bobDot {
    0%,
    100% {
      transform: translateY(-2px);
    }
    50% {
      transform: translateY(3px);
    }
  }

  @media (max-width: 900px) {
    .work-foot {
      align-items: flex-end;
    }

    .work-hint > span:last-child {
      display: none;
    }
  }

  @media (max-width: 720px) {
    .work {
      height: 480vh;
    }

    .carousel-card {
      width: min(86vw, 420px);
      top: 44%;
    }

    .wave-copy {
      top: 43%;
    }

    .wave-line {
      font-size: clamp(2.1rem, 10.8vw, 3.6rem);
    }

    .work-eyebrow {
      top: calc(var(--header-h) + 0.2rem);
    }

    .work-foot {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.9rem;
    }

    .work-hint {
      order: -1;
      align-self: flex-end;
      margin-bottom: 0.2rem;
    }

    .work-active {
      min-height: 2.8rem;
    }

    .work-count {
      font-size: 1.75rem;
    }

    .work-intro-hint {
      bottom: 1.6rem;
      font-size: 0.65rem;
      letter-spacing: 0.1em;
    }
  }

  /* Short landscape: shrink the deck so card, eyebrow and footer all fit the visible stage */
  @media (max-height: 540px) {
    .carousel-card {
      width: min(52vw, 340px);
      top: 46%;
    }

    .work-eyebrow {
      display: none;
    }

    .work-foot {
      padding-bottom: 0.7rem;
    }

    .work-count {
      font-size: 1.5rem;
    }

    .work-active {
      min-height: 2.4rem;
    }

    .work-intro-hint {
      bottom: 0.65rem;
      font-size: 0.62rem;
    }

    .wave-copy {
      top: 46%;
    }

    .wave-line {
      font-size: clamp(1.8rem, 6vw, 3.2rem);
    }
  }

  @media (max-width: 720px) and (max-height: 540px) {
    .carousel-card {
      width: min(54vw, 300px);
      top: 44%;
    }
  }
</style>
