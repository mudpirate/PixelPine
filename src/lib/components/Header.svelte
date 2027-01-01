<script>
  import { onMount, tick } from 'svelte';
  import Logo from './Logo.svelte';
  import Icon from './Icon.svelte';
  import CTA from './CTA.svelte';
  import { NAV, CONTACT, WA_QUOTE_URL } from '../data.js';
  import { gsap, lockScroll, prefersReduced, scrollToTarget, scrollToTop } from '../motion.js';
  import { ambient } from '../audio.js';

  let { ready = false } = $props();

  let headerEl;
  let menuEl;
  let open = $state(false);
  let soundOn = $state(false);
  let hidden = $state(false);
  let scrolled = $state(false);
  let activeIdx = $state(-1);
  let animating = false;

  onMount(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        scrolled = y > 40;
        const delta = y - lastY;
        if (Math.abs(delta) > 8) {
          hidden = delta > 0 && y > 720 && !open;
          lastY = y;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const onKey = (e) => {
      if (e.key === 'Escape' && open) closeMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  });

  $effect(() => {
    if (ready && headerEl && !prefersReduced()) {
      gsap.fromTo(
        headerEl.querySelectorAll('[data-hdr]'),
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.06, delay: 0.15, ease: 'expo.out' }
      );
    }
  });

  async function toggleSound() {
    soundOn = await ambient.toggle();
    if (soundOn) ambient.blip(720);
  }

  const go = (target) => {
    closeMenu(target);
  };

  async function openMenu() {
    if (open || animating) return;
    open = true;
    animating = true;
    lockScroll(true);
    await tick();
    const el = menuEl;
    const links = el.querySelectorAll('[data-menu-link]');
    const extras = el.querySelectorAll('[data-menu-extra]');
    if (prefersReduced()) {
      gsap.set(el, { clipPath: 'inset(0 0 0% 0)' });
      animating = false;
      el.querySelector('[data-close]')?.focus();
      return;
    }
    gsap
      .timeline({ onComplete: () => (animating = false) })
      .set(el, { visibility: 'visible' })
      .fromTo(
        el,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.85, ease: 'expo.inOut' }
      )
      .fromTo(
        links,
        { yPercent: 115, rotate: 2.5 },
        { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.055, ease: 'expo.out' },
        '-=0.42'
      )
      .fromTo(
        extras,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'expo.out' },
        '-=0.6'
      );
    el.querySelector('[data-close]')?.focus({ preventScroll: true });
  }

  async function closeMenu(target) {
    if (!open) return;
    const el = menuEl;
    open = false;
    activeIdx = -1;
    const finish = () => {
      lockScroll(false);
      if (target) scrollToTarget(target, { offset: -10 });
    };
    if (prefersReduced()) {
      gsap.set(el, { visibility: 'hidden' });
      finish();
      return;
    }
    const links = el.querySelectorAll('[data-menu-link]');
    gsap
      .timeline({ onComplete: finish })
      .to(links, { yPercent: -115, duration: 0.4, stagger: 0.03, ease: 'power2.in' })
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.65, ease: 'expo.inOut' }, '-=0.15')
      .set(el, { visibility: 'hidden' });
  }
</script>

<header
  class="site-header"
  class:is-hidden={hidden}
  class:is-scrolled={scrolled}
  class:menu-open={open}
  bind:this={headerEl}
  aria-label="Site header"
>
  <button class="brand" data-hdr data-cursor="link" onclick={() => scrollToTop()} aria-label="Pixel Pine — back to top">
    <Logo height={30} />
  </button>

  <div class="header-actions" role="group" aria-label="Quick actions">
    <button
      class="hbtn hbtn-contact"
      data-hdr
      data-cursor="link"
      onclick={() => scrollToTarget('#contact-card')}
      aria-label="Contact"
    >
      <span class="hbtn-icon"><Icon name="chat" size={19} /></span>
      <span class="hbtn-label">Contact</span>
    </button>

    <button
      class="hbtn desktop-only"
      class:is-on={soundOn}
      data-hdr
      data-cursor="link"
      onclick={toggleSound}
      aria-pressed={soundOn}
      aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
    >
      <span class="hbtn-icon">
        <Icon name={soundOn ? 'sound-on' : 'sound-off'} size={19} />
      </span>
      <span class="hbtn-label">{soundOn ? 'Audio on' : 'Audio'}</span>
      {#if soundOn}
        <span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
      {/if}
    </button>

    <a
      class="hbtn desktop-only"
      data-hdr
      data-cursor="link"
      href={WA_QUOTE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Request a quote on WhatsApp"
    >
      <span class="hbtn-icon"><Icon name="spark" size={19} /></span>
      <span class="hbtn-label">Request a quote</span>
    </a>

    <button
      class="hbtn"
      data-hdr
      data-cursor="link"
      onclick={openMenu}
      aria-label="Open navigation"
      aria-haspopup="dialog"
      aria-expanded={open}
    >
      <span class="hbtn-icon"><Icon name="menu" size={19} /></span>
      <span class="hbtn-label">Menu</span>
    </button>
  </div>
</header>

<div
  class="menu-overlay"
  class:open
  bind:this={menuEl}
  role="dialog"
  aria-modal="true"
  aria-label="Main navigation"
>
  <div class="menu-top">
    <button class="brand" onclick={() => closeMenu()} aria-label="Pixel Pine — back to top">
      <Logo height={28} />
    </button>
    <div class="menu-top-right">
      <span class="menu-tag">Menu</span>
      <button class="hbtn" data-close onclick={() => closeMenu()} aria-label="Close navigation">
        <span class="hbtn-icon"><Icon name="close" size={19} /></span>
      </button>
    </div>
  </div>

  <div class="menu-body shell">
    <nav class="menu-nav" aria-label="Primary">
      {#each NAV as item, i}
        <a
          href={item.href}
          class="menu-link"
          class:is-active={activeIdx === i}
          onmouseenter={() => (activeIdx = i)}
          onmouseleave={() => (activeIdx = -1)}
          onfocus={() => (activeIdx = i)}
          onblur={() => (activeIdx = -1)}
          onclick={(e) => {
            e.preventDefault();
            ambient.blip(520 + i * 30);
            go(item.href);
          }}
        >
          <span class="menu-idx">{item.n}</span>
          <span class="menu-clip"><span class="menu-text" data-menu-link>{item.label}</span></span>
          <span class="menu-go"><Icon name="arrow-right" size={26} /></span>
        </a>
      {/each}
    </nav>

    <aside class="menu-aside">
      <div class="menu-card" data-menu-extra>
        <div class="menu-card-top">
          <div class="avatars sm" aria-hidden="true">
            <span class="avatar-chip">NS</span>
            <span class="avatar-chip">AP</span>
            <span class="avatar-chip">PR</span>
          </div>
          <span class="menu-live"><i></i> Free homepage design in 48 hours</span>
        </div>
        <h3>Ready to build something enduring?<br /><span class="soft">Let’s engineer it in code.</span></h3>
        <p>Share a brief overview of your business on WhatsApp. We will respond with a written quote, relevant client work, and a complimentary homepage design.</p>
        <CTA
          variant="primary"
          label="Request a quote on WhatsApp"
          sub="Zero advance on Starter · No GST"
          icon="spark"
          onclick={() => {
            closeMenu();
            window.open(WA_QUOTE_URL, '_blank', 'noopener');
          }}
        />
      </div>
      <div class="menu-side-meta" data-menu-extra>
        <div>
          <span class="meta-k">Email</span>
          <a class="link-underline" href="mailto:{CONTACT.email}">{CONTACT.email}</a>
        </div>
        <div>
          <span class="meta-k">WhatsApp · Call</span>
          <a class="link-underline" href={WA_QUOTE_URL} target="_blank" rel="noopener noreferrer">{CONTACT.phoneDisplay}</a>
        </div>
      </div>
    </aside>
  </div>

  <div class="menu-foot shell" data-menu-extra>
    <span>India · IST (GMT+5:30)</span>
    <span>Noida, Uttar Pradesh · Serving clients globally</span>
    <span>© 2026 Pixel Pine</span>
  </div>
</div>

<style>
  .site-header {
    position: fixed;
    inset: 0 0 auto 0;
    z-index: 80;
    height: var(--header-h);
    padding-inline: var(--gutter);
    display: flex;
    align-items: center;
    justify-content: space-between;
    pointer-events: none;
    transition:
      transform 0.6s var(--ease-out),
      background-color 0.4s ease;
  }

  .site-header.is-scrolled:not(.menu-open) {
    background: linear-gradient(180deg, rgba(5, 5, 5, 0.82) 0%, rgba(5, 5, 5, 0.35) 55%, rgba(5, 5, 5, 0) 100%);
  }

  .site-header.is-hidden {
    transform: translateY(-110%);
  }

  .site-header.menu-open {
    opacity: 0;
    pointer-events: none;
  }

  .brand {
    pointer-events: auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--ink);
    padding: 0.35rem;
    margin-left: -0.35rem;
    transition: transform 0.6s var(--ease-spring), color 0.3s;
  }

  .brand:hover {
    transform: scale(1.05);
    opacity: 0.9;
  }

  .header-actions {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 0.55rem;
    pointer-events: auto;
  }

  .hbtn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 3rem;
    min-width: 3rem;
    padding-inline: 0.9rem;
    border-radius: 999px;
    background: rgba(18, 18, 18, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.09);
    color: var(--ink);
    text-decoration: none;
    font-family: inherit;
    font-size: 1rem;
    cursor: pointer;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    overflow: hidden;
    transition:
      background-color 0.35s var(--ease-out),
      border-color 0.35s var(--ease-out),
      color 0.3s,
      transform 0.4s var(--ease-spring);
  }

  .hbtn:hover {
    background: rgba(34, 34, 34, 0.9);
    border-color: rgba(255, 255, 255, 0.22);
    transform: translateY(-1px);
  }

  .hbtn:active {
    transform: scale(0.95);
  }

  .hbtn-icon {
    display: grid;
    place-items: center;
    width: 1.25rem;
    height: 1.25rem;
  }

  .hbtn-label {
    max-width: 0;
    margin-left: 0;
    opacity: 0;
    white-space: nowrap;
    font-size: 0.82rem;
    font-weight: 500;
    letter-spacing: -0.01em;
    overflow: hidden;
    transition:
      max-width 0.5s var(--ease-out),
      opacity 0.35s ease,
      margin-left 0.5s var(--ease-out);
  }

  .hbtn:hover .hbtn-label,
  .hbtn:focus-visible .hbtn-label,
  .hbtn:focus-within .hbtn-label {
    max-width: 6rem;
    margin-left: 0.5rem;
    opacity: 1;
  }

  .hbtn-contact {
    background: var(--accent);
    border-color: transparent;
    color: #0a0a0a;
    padding-inline: 0.9rem;
  }

  .hbtn-contact:hover {
    background: var(--accent-hot);
    border-color: transparent;
    color: #0a0a0a;
  }

  .hbtn.is-on {
    border-color: rgba(255, 255, 255, 0.5);
    background: rgba(255, 255, 255, 0.12);
  }

  .eq {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    height: 12px;
    margin-left: 0.45rem;
  }

  .eq i {
    width: 2px;
    height: 100%;
    background: var(--accent);
    border-radius: 2px;
    transform-origin: bottom;
    animation: eq 0.7s ease-in-out infinite alternate;
  }

  .eq i:nth-child(2) {
    animation-delay: -0.3s;
    animation-duration: 0.5s;
  }

  .eq i:nth-child(3) {
    animation-delay: -0.5s;
    animation-duration: 0.85s;
  }

  @keyframes eq {
    from {
      transform: scaleY(0.25);
    }
    to {
      transform: scaleY(1);
    }
  }

  /* ---------- overlay menu ---------- */

  .menu-overlay {
    position: fixed;
    inset: 0;
    z-index: 120;
    display: flex;
    flex-direction: column;
    background:
      radial-gradient(70% 60% at 82% 18%, rgba(255, 255, 255, 0.12), transparent 60%),
      radial-gradient(60% 60% at 8% 92%, rgba(255, 255, 255, 0.05), transparent 60%),
      #070707;
    visibility: hidden;
    clip-path: inset(0 0 100% 0);
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  .menu-overlay::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1.2px);
    background-size: 24px 24px;
    mask-image: radial-gradient(70% 70% at 50% 45%, #000 0%, transparent 80%);
    pointer-events: none;
  }

  .menu-overlay.open {
    visibility: visible;
    clip-path: inset(0 0 0% 0);
  }

  .menu-top {
    position: relative;
    z-index: 2;
    height: var(--header-h);
    padding-inline: var(--gutter);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex: none;
  }

  .menu-top-right {
    display: flex;
    align-items: center;
    gap: 0.55rem;
  }

  .menu-tag {
    height: 3rem;
    display: inline-flex;
    align-items: center;
    padding-inline: 1.1rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 0.8rem;
    color: var(--ink-soft);
  }

  .menu-body {
    position: relative;
    z-index: 2;
    flex: 1;
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(280px, 0.7fr);
    gap: clamp(1.5rem, 4vw, 5rem);
    align-items: center;
    padding-block: clamp(1rem, 3vh, 2.5rem);
  }

  .menu-nav {
    display: flex;
    flex-direction: column;
  }

  .menu-link {
    position: relative;
    display: flex;
    align-items: center;
    gap: clamp(0.8rem, 1.6vw, 1.6rem);
    padding-block: clamp(0.45rem, 1.25vh, 0.9rem);
    font-size: clamp(1.65rem, 1rem + 3.35vw, 4.3rem);
    font-weight: 500;
    letter-spacing: -0.055em;
    line-height: 1.02;
    color: var(--ink);
    border-bottom: 1px solid var(--line-soft);
    transition: color 0.4s var(--ease-out);
  }

  .menu-idx {
    font-size: 0.78rem;
    font-weight: 500;
    letter-spacing: 0;
    color: var(--ink-dim);
    width: 1.6rem;
    flex: none;
    align-self: flex-start;
    padding-top: 0.65em;
    transition: color 0.35s;
  }

  .menu-clip {
    display: block;
    overflow: hidden;
    padding-bottom: 0.1em;
    margin-bottom: -0.1em;
    flex: 1;
  }

  .menu-text {
    display: block;
    transform-origin: left center;
    transition: transform 0.55s var(--ease-out), color 0.4s;
  }

  .menu-go {
    flex: none;
    width: 2.8rem;
    height: 2.8rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--accent);
    color: #0a0a0a;
    opacity: 0;
    transform: translateX(-14px) rotate(-35deg) scale(0.7);
    transition:
      opacity 0.35s ease,
      transform 0.55s var(--ease-out);
  }

  .menu-link:hover .menu-text,
  .menu-link.is-active .menu-text {
    transform: translateX(0.35rem);
    color: #fff;
  }

  .menu-link:hover .menu-idx,
  .menu-link.is-active .menu-idx {
    color: var(--accent);
  }

  .menu-link:hover .menu-go,
  .menu-link.is-active .menu-go {
    opacity: 1;
    transform: translateX(0) rotate(0) scale(1);
  }

  .menu-aside {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .menu-card {
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.025));
    border: 1px solid var(--line);
    border-radius: var(--r-panel);
    padding: clamp(1.25rem, 2vw, 2rem);
    backdrop-filter: blur(10px);
  }

  .menu-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 1.25rem;
  }

  .avatars {
    position: relative;
    display: flex;
    isolation: isolate;
  }

  .avatars > * {
    width: 2.6rem;
    height: 2.6rem;
    border-radius: 50%;
    border: 2px solid #111;
    flex: none;
  }

  .avatars > *:not(:first-child) {
    margin-left: -0.6rem;
  }

  .avatar-chip {
    display: grid;
    place-items: center;
    background: #1c1c1c;
    color: var(--ink);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  .avatar-chip:first-child {
    background: var(--accent);
    color: #0a0a0a;
  }

  .avatars.sm > * {
    width: 2.2rem;
    height: 2.2rem;
  }

  .avatars.sm .avatar-chip {
    font-size: 0.6rem;
  }

  .menu-card h3 .soft {
    color: #7c7c79;
  }

  .menu-live {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.72rem;
    color: var(--ink-soft);
  }

  .menu-live i {
    width: 0.42rem;
    height: 0.42rem;
    border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 0 3px rgba(89, 227, 145, 0.16);
  }

  .menu-card h3 {
    font-size: clamp(1.35rem, 1.05rem + 1vw, 2rem);
    line-height: 1.04;
    margin-bottom: 0.8rem;
  }

  .menu-card p {
    font-size: 0.92rem;
    line-height: 1.5;
    color: var(--ink-soft);
    margin-bottom: 1.4rem;
    max-width: 34ch;
  }

  .menu-side-meta {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
    padding-inline: 0.25rem;
    font-size: 0.86rem;
  }

  .meta-k {
    display: block;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--ink-dim);
    margin-bottom: 0.35rem;
  }

  .menu-foot {
    position: relative;
    z-index: 2;
    flex: none;
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding-block: 1.1rem;
    border-top: 1px solid var(--line-soft);
    font-size: 0.74rem;
    color: var(--ink-dim);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  @media (max-width: 960px) {
    .menu-body {
      grid-template-columns: 1fr;
      align-content: start;
      gap: 2rem;
      padding-top: 1rem;
    }

    .menu-aside {
      max-width: 30rem;
    }
  }

  @media (max-width: 720px) {
    .desktop-only {
      display: none;
    }

    .hbtn {
      height: 2.75rem;
      min-width: 2.75rem;
    }

    .menu-foot span:nth-child(2) {
      display: none;
    }

    .menu-side-meta {
      grid-template-columns: 1fr;
    }
  }
</style>
