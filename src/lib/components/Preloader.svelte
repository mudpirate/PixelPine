<script>
  import { onMount } from 'svelte';
  import Logo from './Logo.svelte';
  import { gsap, prefersReduced } from '../motion.js';

  let { onDone } = $props();

  let visible = $state(true);
  let pct = $state(0);
  let rootEl;
  let barEl;

  onMount(() => {
    if (prefersReduced()) {
      visible = false;
      pct = 100;
      onDone?.();
      return;
    }

    const counter = { v: 0 };
    const tl = gsap.timeline();

    tl.to(
      counter,
      {
        v: 100,
        duration: 1.05,
        ease: 'power2.inOut',
        onUpdate: () => (pct = Math.round(counter.v)),
      },
      0
    )
      .fromTo(barEl, { scaleX: 0 }, { scaleX: 1, duration: 1.05, ease: 'power2.inOut' }, 0)
      .fromTo(
        '.pl-word span',
        { yPercent: 115 },
        { yPercent: 0, duration: 0.75, stagger: 0.045, ease: 'expo.out' },
        0.1
      )
      .fromTo('.pl-meta', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.15)
      .call(() => onDone?.(), null, 1.12)
      .to('.pl-inner', { y: -26, opacity: 0, duration: 0.35, ease: 'power2.in' }, 1.12)
      .to(rootEl, {
        yPercent: -100,
        duration: 0.85,
        ease: 'expo.inOut',
        onComplete: () => (visible = false),
      }, 1.18);

    return () => {
      tl.kill();
    };
  });
</script>

{#if visible}
  <div class="preloader" bind:this={rootEl} aria-hidden="true">
    <div class="pl-lattice"></div>
    <div class="pl-glow"></div>

    <div class="pl-inner">
      <div class="pl-mark"><Logo height={44} /></div>
      <div class="pl-word" aria-label="Pixel Pine">
        {#each 'PIXEL PINE'.split('') as ch}<span class:space={ch === ' '}>{ch === ' ' ? '\u00A0' : ch}</span>{/each}
      </div>
      <p class="pl-tag">Websites, mobile apps, and AI agents — engineered in code.</p>
    </div>

    <div class="pl-meta">
      <span class="pl-loading">Preparing your experience</span>
      <span class="pl-count num">{String(pct).padStart(3, '0')}%</span>
    </div>

    <div class="pl-bar"><i bind:this={barEl}></i></div>
  </div>
{/if}

<style>
  .preloader {
    position: fixed;
    inset: 0;
    z-index: 300;
    background: #050505;
    color: var(--ink);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    will-change: transform;
  }

  .pl-lattice {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.16) 1px, transparent 1.2px);
    background-size: 24px 24px;
    mask-image: radial-gradient(70% 70% at 50% 50%, #000 0%, transparent 85%);
    opacity: 0.6;
  }

  .pl-glow {
    position: absolute;
    width: 70vw;
    height: 70vw;
    max-width: 900px;
    max-height: 900px;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.14), transparent 70%);
    filter: blur(40px);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -55%);
  }

  .pl-inner {
    position: relative;
    z-index: 2;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .pl-mark {
    color: var(--accent);
    margin-bottom: 1.2rem;
  }

  .pl-word {
    display: flex;
    overflow: hidden;
    font-size: clamp(2.3rem, 1.2rem + 4.6vw, 5.6rem);
    font-weight: 500;
    letter-spacing: -0.055em;
    line-height: 1.05;
    padding-bottom: 0.1em;
  }

  .pl-word span {
    display: inline-block;
    will-change: transform;
  }

  .pl-word .space {
    width: 0.34em;
  }

  .pl-tag {
    margin-top: 1rem;
    font-size: 0.8rem;
    letter-spacing: 0.02em;
    color: var(--ink-dim);
  }

  .pl-meta {
    position: absolute;
    z-index: 2;
    left: var(--gutter);
    right: var(--gutter);
    bottom: 2.2rem;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    font-size: 0.74rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }

  .pl-count {
    font-size: 0.9rem;
    color: var(--ink);
    letter-spacing: 0.02em;
  }

  .pl-bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background: rgba(255, 255, 255, 0.08);
  }

  .pl-bar i {
    display: block;
    width: 100%;
    height: 100%;
    background: var(--accent);
    transform-origin: left center;
    transform: scaleX(0);
  }
</style>
