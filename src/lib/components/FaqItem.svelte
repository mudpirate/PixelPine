<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import Icon from './Icon.svelte';
  import { prefersReduced } from '../motion.js';

  let { q, a, open = false, onToggle, index = 0 } = $props();

  let contentEl;
  let innerEl;
  let mounted = false;

  onMount(() => {
    mounted = true;
    gsap.set(contentEl, { height: open ? 'auto' : 0 });
  });

  $effect(() => {
    const isOpen = open;
    if (!mounted || !contentEl || !innerEl) return;
    const h = isOpen ? innerEl.offsetHeight : 0;
    const dur = prefersReduced() ? 0.01 : 0.5;
    gsap.to(contentEl, {
      height: h,
      duration: dur,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: () => {
        if (open) gsap.set(contentEl, { height: 'auto' });
        else gsap.set(contentEl, { height: 0 });
      },
    });
  });
</script>

<div class="faq-item" class:is-open={open}>
  <button
    type="button"
    class="faq-q"
    aria-expanded={open}
    aria-controls="faq-answer-{index}"
    id="faq-question-{index}"
    onclick={() => onToggle?.()}
  >
    <span>{q}</span>
    <span class="faq-chev" aria-hidden="true"><Icon name="chevron-down" size={18} /></span>
  </button>
  <div
    class="faq-a"
    id="faq-answer-{index}"
    role="region"
    aria-labelledby="faq-question-{index}"
    bind:this={contentEl}
  >
    <div class="faq-a-inner" bind:this={innerEl}>
      {@html a}
    </div>
  </div>
</div>

<style>
  .faq-item {
    border-top: 1px solid var(--line-soft);
  }

  .faq-q {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem;
    width: 100%;
    padding: 1.05rem 0.1rem;
    text-align: left;
    font-size: clamp(0.92rem, 0.88rem + 0.16vw, 1.02rem);
    font-weight: 500;
    line-height: 1.35;
    letter-spacing: -0.02em;
    color: #e9e9e5;
    transition: color 0.3s var(--ease-out);
  }

  .faq-q:hover {
    color: #fff;
  }

  .faq-chev {
    flex: none;
    display: grid;
    place-items: center;
    width: 1.9rem;
    height: 1.9rem;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.05);
    color: var(--ink-soft);
    transition:
      transform 0.45s var(--ease-out),
      background 0.35s,
      color 0.35s;
  }

  .faq-item.is-open .faq-chev {
    transform: rotate(180deg);
    background: var(--accent);
    color: #0a0a0a;
  }

  .faq-a {
    height: 0;
    overflow: hidden;
    will-change: height;
  }

  .faq-a-inner {
    padding: 0 2.8rem 1.35rem 0.1rem;
    font-size: 0.92rem;
    line-height: 1.64;
    color: var(--ink-soft);
    letter-spacing: -0.012em;
    max-width: 62ch;
  }

  .faq-a-inner :global(p) {
    margin-bottom: 0.8em;
  }

  .faq-a-inner :global(p:last-child) {
    margin-bottom: 0;
  }

  .faq-a-inner :global(strong) {
    color: var(--ink);
    font-weight: 500;
  }

  @media (max-width: 640px) {
    .faq-q {
      padding-block: 0.95rem;
      gap: 0.8rem;
    }

    .faq-a-inner {
      padding-right: 0.5rem;
      font-size: 0.88rem;
    }
  }
</style>
