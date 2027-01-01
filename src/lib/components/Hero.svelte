<script>
  import { onMount } from 'svelte';
  import HeroCanvas from './HeroCanvas.svelte';
  import CTA from './CTA.svelte';
  import { gsap, ScrollTrigger, prefersReduced, scrollToTarget } from '../motion.js';

  let { ready = false } = $props();

  let wrapEl;
  let heroEl;
  let birdEl;
  let contentEl;

  let introDone = false;

  onMount(() => {
    const reduced = prefersReduced();
    const ctx = gsap.context(() => {
      if (reduced) return;

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: wrapEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });

      // UI copy lifts away
      tl.to('.hero-left', { y: -70, opacity: 0, duration: 0.7, ease: 'power1.in' }, 0.05)
        .to('.hero-title .line-mask > span', { yPercent: -115, opacity: 0, duration: 0.75, stagger: 0.06, ease: 'power2.in' }, 0.05)
        // canvas drifts and dims
        .to(birdEl, { y: -110, scale: 0.94, opacity: 0.12, duration: 1.1, ease: 'power1.inOut' }, 0)
        .to('.hero-glow', { y: -60, opacity: 0.35, duration: 1.1 }, 0)
        .to('.hero-lattice', { opacity: 0.25, duration: 1.1 }, 0)
        .to('.hero-top-fade', { opacity: 0.85, duration: 0.8 }, 0.1);
    }, heroEl);

    return () => ctx.revert();
  });

  $effect(() => {
    if (!ready || introDone || !heroEl) return;
    introDone = true;
    if (prefersReduced()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.hero-bg', { opacity: 0, scale: 1.04, duration: 1.6, ease: 'power2.out' }, 0)
        .from('.hero-price-block', { y: 38, opacity: 0, duration: 1.15 }, 0.1)
        .from('.hero-ctas .btn', { y: 26, opacity: 0, duration: 1, stagger: 0.09 }, 0.22)
        .from('.hero-title .line-mask > span', { yPercent: 118, duration: 1.2, stagger: 0.09 }, 0.12)
        .from('.hero-side-note', { opacity: 0, x: 18, duration: 1 }, 0.9);
    }, heroEl);
    return () => ctx.revert();
  });
</script>

<section id="top" class="hero-wrap" bind:this={wrapEl} data-section="hero" aria-label="Introduction">
  <div class="hero" bind:this={heroEl}>
    <div class="hero-bg">
      <div class="hero-glow"></div>
      <div class="hero-lattice lattice"></div>
      <div class="hero-bird" bind:this={birdEl}>
        <HeroCanvas />
      </div>
      <div class="hero-top-fade"></div>
      <div class="hero-bottom-fade"></div>
      <div class="hero-vignette"></div>
    </div>

    <div class="hero-content shell" bind:this={contentEl}>
      <div class="hero-left">
        <div class="hero-price-block">
          <p class="hero-from">Complimentary homepage design in</p>
          <p class="hero-price"><span class="amount">48 hrs</span><span class="per">before any commitment</span></p>
          <p class="hero-perks">Zero advance on Starter · 1-year domain included · No GST</p>
        </div>
        <div class="hero-ctas">
          <CTA
            variant="primary"
            size="lg"
            label="Request a quote"
            sub="Free concept within 48 hours"
            icon="spark"
            onclick={() => scrollToTarget('#contact-card')}
          />
          <CTA
            variant="ghost"
            size="lg"
            label="Compare plans"
            icon="arrow-right"
            onclick={() => scrollToTarget('#pricing')}
          />
        </div>
      </div>

      <div class="hero-right">
        <h1 class="hero-title">
          <span class="line-mask"><span>Websites, apps, and AI</span></span>
          <span class="line-mask"><span>agents, engineered in code.</span></span>
          <span class="line-mask muted"><span>Tailored to your business,</span></span>
          <span class="line-mask muted"><span>built for Google and AI search.</span></span>
        </h1>
      </div>
    </div>

    <div class="hero-side-note" aria-hidden="true">
      <span class="dot"></span>
      <span>Scroll to explore</span>
    </div>
  </div>
</section>

<style>
  .hero-wrap {
    position: relative;
    height: 188svh;
    background: var(--bg);
  }

  .hero {
    position: sticky;
    top: 0;
    height: 100svh;
    min-height: 0;
    overflow: clip;
    display: flex;
    flex-direction: column;
    background: #0b0b0b;
    color: var(--ink);
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    background:
      radial-gradient(80% 70% at 50% 30%, #202020 0%, #121212 48%, #070707 100%);
  }

  .hero-glow {
    position: absolute;
    inset: -20%;
    background:
      radial-gradient(34% 42% at 32% 32%, rgba(255, 255, 255, 0.16), transparent 70%),
      radial-gradient(30% 36% at 72% 48%, rgba(255, 255, 255, 0.1), transparent 70%),
      radial-gradient(40% 50% at 52% 60%, rgba(255, 255, 255, 0.06), transparent 70%);
    filter: blur(10px);
  }

  .hero-lattice {
    position: absolute;
    inset: 0;
    opacity: 0.55;
    mask-image: radial-gradient(85% 85% at 50% 40%, #000 30%, rgba(0, 0, 0, 0.35) 70%, transparent 100%);
    -webkit-mask-image: radial-gradient(85% 85% at 50% 40%, #000 30%, rgba(0, 0, 0, 0.35) 70%, transparent 100%);
  }

  .hero-bird {
    position: absolute;
    inset: 0;
    will-change: transform, opacity;
  }

  .hero-top-fade {
    position: absolute;
    inset: 0 0 auto 0;
    height: 190px;
    background: linear-gradient(180deg, rgba(5, 5, 5, 0.72), rgba(5, 5, 5, 0));
    opacity: 0;
  }

  .hero-bottom-fade {
    position: absolute;
    inset: auto 0 0 0;
    height: 36%;
    background: linear-gradient(180deg, rgba(5, 5, 5, 0), rgba(5, 5, 5, 0.5) 70%, rgba(5, 5, 5, 0.72));
  }

  .hero-vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(120% 100% at 50% 45%, transparent 55%, rgba(0, 0, 0, 0.55) 100%);
  }

  .hero-content {
    position: relative;
    z-index: 3;
    flex: 1;
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    align-items: end;
    column-gap: 2rem;
    padding-top: calc(var(--header-h) + 2.5rem);
    padding-bottom: clamp(1.25rem, 3vh, 2.75rem);
    min-height: 0;
  }

  .hero-left {
    display: flex;
    flex-direction: column;
    gap: clamp(0.9rem, 1.6vh, 1.35rem);
    padding-bottom: clamp(0rem, 2.5vh, 2rem);
  }

  .hero-from {
    font-size: 0.82rem;
    font-weight: 500;
    color: var(--ink-soft);
    letter-spacing: -0.01em;
    margin-bottom: 0.1rem;
  }

  .hero-price {
    display: flex;
    align-items: baseline;
    gap: 0.55rem;
    line-height: 0.88;
    letter-spacing: -0.06em;
    font-weight: 500;
  }

  .hero-price .amount {
    font-size: clamp(2.9rem, 1.7rem + 3.5vw, 4.65rem);
    color: var(--ink);
  }

  .hero-price .per {
    font-size: clamp(1.05rem, 0.85rem + 0.7vw, 1.5rem);
    letter-spacing: -0.04em;
    color: var(--ink-dim);
    font-weight: 500;
  }

  .hero-perks {
    margin-top: 0.55rem;
    font-size: 0.82rem;
    line-height: 1.45;
    color: var(--ink-soft);
    letter-spacing: -0.005em;
  }

  .hero-ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    align-items: center;
  }

  .hero-right {
    align-self: center;
    justify-self: start;
    padding-left: 2vw;
    padding-bottom: 1rem;
  }

  .hero-title {
    font-size: clamp(1.3rem, 0.8rem + 1.5vw, 2.1rem);
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -0.045em;
    color: #f7f7f4;
    max-width: 17em;
    text-wrap: balance;
  }

  .hero-title .line-mask {
    padding-bottom: 0.09em;
    margin-bottom: -0.09em;
  }

  .hero-title .muted {
    color: var(--ink-dim);
  }

  .hero-side-note {
    position: absolute;
    z-index: 4;
    right: var(--gutter);
    bottom: 1.5rem;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.7rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }

  .hero-side-note .dot {
    width: 0.42rem;
    height: 0.42rem;
    border-radius: 50%;
    background: var(--accent);
    animation: bob 1.8s ease-in-out infinite;
  }

  @keyframes bob {
    0%,
    100% {
      transform: translateY(-2px);
    }
    50% {
      transform: translateY(3px);
    }
  }

  @media (max-width: 1024px) {
    .hero-content {
      grid-template-columns: 1fr 0.85fr;
    }

    .hero-right {
      padding-left: 0;
    }
  }

  @media (max-width: 760px) {
    .hero-wrap {
      height: 168svh;
    }

    .hero {
      min-height: 0;
    }

    .hero-content {
      grid-template-columns: 1fr;
      align-content: end;
      align-items: end;
      gap: 0.4rem;
      padding-top: calc(var(--header-h) + 1rem);
      padding-bottom: 1.1rem;
    }

    .hero-right {
      order: -1;
      align-self: start;
      padding-top: 0.5rem;
      padding-bottom: 0;
      max-width: 24rem;
    }

    .hero-title {
      font-size: clamp(1.35rem, 0.9rem + 2vw, 1.9rem);
      line-height: 1.08;
    }

    .hero-left {
      padding-bottom: 0.2rem;
      gap: 0.85rem;
    }

    .hero-price .amount {
      font-size: clamp(2.5rem, 11vw, 3.4rem);
    }

    .hero-ctas {
      gap: 0.5rem;
    }

    .hero-ctas :global(.btn) {
      --btn-h: 3.05rem;
      padding-right: 1.1rem;
      font-size: 0.9rem;
    }

    .hero-side-note {
      display: none;
    }
  }

  @media (max-width: 380px) {
    .hero-ctas {
      gap: 0.4rem;
    }

    .hero-ctas :global(.btn) {
      --btn-h: 2.85rem;
      gap: 0.55rem;
      padding-right: 0.8rem;
      font-size: 0.86rem;
    }

    .hero-ctas :global(.btn-sub) {
      font-size: 0.64rem;
    }
  }

  /* Laptop / phone landscape with limited height: keep everything in view */
  @media (max-height: 560px) and (min-width: 761px) {
    .hero-content {
      padding-top: calc(var(--header-h) + 0.5rem);
      padding-bottom: 0.55rem;
    }

    .hero-left {
      gap: 0.5rem;
      padding-bottom: 0;
    }

    .hero-from {
      font-size: 0.76rem;
    }

    .hero-price .amount {
      font-size: clamp(2rem, 1.3rem + 2.6vw, 3rem);
    }

    .hero-price .per {
      font-size: clamp(0.88rem, 0.75rem + 0.5vw, 1.1rem);
    }

    .hero-perks {
      margin-top: 0.2rem;
      font-size: 0.74rem;
    }

    .hero-ctas {
      gap: 0.45rem;
    }

    .hero-ctas :global(.btn) {
      --btn-h: 2.9rem;
      gap: 0.55rem;
      padding-right: 0.95rem;
      font-size: 0.84rem;
    }

    .hero-ctas :global(.btn-sub) {
      font-size: 0.64rem;
    }

    .hero-right {
      padding-bottom: 0;
    }

    .hero-title {
      font-size: clamp(1.12rem, 0.72rem + 1.1vw, 1.55rem);
      line-height: 1.06;
    }

    .hero-bird {
      opacity: 0.55;
    }

    .hero-side-note {
      display: none;
    }
  }

  @media (max-width: 760px) and (max-height: 540px) {
    .hero-wrap {
      height: 150svh;
    }

    .hero-content {
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
      align-content: center;
      align-items: center;
      gap: 0.5rem 1.1rem;
      padding-top: calc(var(--header-h) + 0.35rem);
      padding-bottom: 0.45rem;
    }

    .hero-right {
      order: 0;
      align-self: center;
      padding: 0;
      max-width: none;
    }

    .hero-title {
      font-size: clamp(1rem, 0.7rem + 1.1vw, 1.32rem);
      line-height: 1.06;
    }

    .hero-left {
      gap: 0.4rem;
      padding-bottom: 0;
    }

    .hero-from {
      font-size: 0.72rem;
    }

    .hero-price {
      gap: 0.4rem;
    }

    .hero-price .amount {
      font-size: clamp(1.85rem, 7vw, 2.5rem);
    }

    .hero-price .per {
      font-size: 0.88rem;
    }

    .hero-perks {
      margin-top: 0.15rem;
      font-size: 0.7rem;
      line-height: 1.35;
    }

    .hero-ctas {
      gap: 0.4rem;
    }

    .hero-ctas :global(.btn) {
      --btn-h: 2.7rem;
      gap: 0.5rem;
      padding-right: 0.8rem;
      font-size: 0.8rem;
    }

    .hero-ctas :global(.btn-sub) {
      margin-top: 1px;
      font-size: 0.6rem;
    }

    .hero-bird {
      opacity: 0.4;
    }

    .hero-side-note {
      display: none;
    }

    .hero-bottom-fade {
      height: 60%;
    }
  }
</style>
