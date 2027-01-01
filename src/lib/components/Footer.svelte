<script>
  import { onMount } from 'svelte';
  import CTA from './CTA.svelte';
  import Logo from './Logo.svelte';
  import Icon from './Icon.svelte';
  import { NAV, CONTACT, WA_QUOTE_URL } from '../data.js';
  import { scrollToTarget, scrollToTop } from '../motion.js';

  let istTime = $state('');
  let istZone = $state('GMT+5:30');

  function updateTime() {
    const now = new Date();
    try {
      istTime = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Kolkata',
      }).format(now);
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        timeZoneName: 'shortOffset',
      }).formatToParts(now);
      istZone = (parts.find((p) => p.type === 'timeZoneName')?.value || 'GMT+5:30').replace('GMT', 'GMT');
    } catch {
      istTime = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      istZone = 'GMT+5:30';
    }
  }

  onMount(() => {
    updateTime();
    const id = setInterval(updateTime, 20000);
    return () => clearInterval(id);
  });

  const explore = NAV;

  function go(e, href) {
    e.preventDefault();
    scrollToTarget(href, { offset: -10 });
  }
</script>

<footer class="footer" id="contact" aria-labelledby="footer-title">
  <div class="footer-bg" aria-hidden="true">
    <div class="fglow fg1"></div>
    <div class="fglow fg2"></div>
    <div class="footer-lattice"></div>
    <div class="footer-mark"><Logo height={190} /></div>
  </div>

  <div class="shell footer-inner">
    <div class="footer-top">
      <div class="footer-cta" data-reveal>
        <span class="eyebrow">Next step <span class="count">— get in touch</span></span>
        <h2 id="footer-title" class="footer-h2">
          <span class="soft">Tell us about your business.</span><br />
          Preview your homepage design for free.
        </h2>
        <div class="footer-buttons">
          <CTA
            variant="primary"
            size="lg"
            label="Request a quote on WhatsApp"
            sub="Free concept within 48 hours"
            icon="spark"
            onclick={() => window.open(WA_QUOTE_URL, '_blank', 'noopener')}
          />
          <CTA
            variant="ghost"
            size="lg"
            label="Explore plans"
            icon="arrow-right"
            onclick={() => scrollToTarget('#pricing', { offset: -10 })}
          />
        </div>
      </div>

      <div class="footer-links" data-reveal>
        <div class="link-col">
          <span class="link-head">Navigation</span>
          <nav aria-label="Footer explore">
            {#each explore as item}
              <a href={item.href} onclick={(e) => go(e, item.href)}>{item.label}</a>
            {/each}
            <a href="#contact-card" onclick={(e) => go(e, '#contact-card')}>Contact</a>
          </nav>
        </div>
        <div class="link-col">
          <span class="link-head">Contact</span>
          <nav aria-label="Footer contact">
            <a href="mailto:{CONTACT.email}">{CONTACT.email}</a>
            <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            <a href={WA_QUOTE_URL} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
            <span class="link-note">Noida, Uttar Pradesh<br />India</span>
          </nav>
        </div>
      </div>
    </div>

    <div class="footer-meta">
      <span class="locale-chip">
        <span>India · IST (GMT+5:30)</span>
      </span>

      <div class="footer-right">
        <div class="footer-people" aria-label="The Pixel Pine team: Nomesh Singh, Avra Paul and Prince Raghuvanshi">
          <span class="people-chip">NS</span>
          <span class="people-chip">AP</span>
          <span class="people-chip">PR</span>
        </div>
        <button type="button" class="footer-logo-btn" onclick={() => scrollToTop()} aria-label="Back to top">
          <Icon name="arrow-up" size={18} />
        </button>
      </div>
    </div>
  </div>

  <div class="footer-bar">
    <div class="shell footer-bar-inner">
      <span>© Pixel Pine 2026 — All Rights Reserved.</span>
      <span class="bar-mid">Websites, mobile apps, and AI agents — engineered in code.</span>
      <span class="bar-time num">NOIDA {istTime} ({istZone})</span>
    </div>
  </div>
</footer>

<style>
  .footer {
    position: relative;
    background: #070707;
    overflow: clip;
    isolation: isolate;
  }

  .footer-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }

  .fglow {
    position: absolute;
    border-radius: 50%;
    filter: blur(120px);
  }

  .fg1 {
    width: 64vw;
    height: 50vw;
    left: -16vw;
    top: 0;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.1), transparent);
  }

  .fg2 {
    width: 58vw;
    height: 48vw;
    right: -14vw;
    top: 20%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.08), transparent);
  }

  .footer-lattice {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.13) 1px, transparent 1.2px);
    background-size: 24px 24px;
    mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.5) 60%, transparent 100%);
  }

  .footer-mark {
    position: absolute;
    right: -3vw;
    bottom: -2vw;
    opacity: 0.055;
    transform: rotate(-6deg);
    pointer-events: none;
  }

  .footer-inner {
    position: relative;
    z-index: 1;
    padding-top: clamp(5rem, 9vw, 9.5rem);
    padding-bottom: clamp(2rem, 4vw, 3.5rem);
  }

  .footer-top {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(260px, 0.55fr);
    gap: clamp(2rem, 5vw, 5rem);
    align-items: start;
  }

  .footer-h2 {
    margin-top: 1.1rem;
    font-size: clamp(2.15rem, 1.15rem + 3.5vw, 4.9rem);
    line-height: 1.02;
    letter-spacing: -0.05em;
    max-width: 16em;
  }

  .footer-h2 .soft {
    color: #7c7c79;
  }

  .footer-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
    margin-top: clamp(1.5rem, 2.6vw, 2.4rem);
  }

  .footer-links {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 1.5rem;
    padding-top: 2.7rem;
  }

  .link-col {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }

  .link-head {
    font-size: 0.76rem;
    font-weight: 500;
    color: var(--ink-dim);
    letter-spacing: 0.01em;
    margin-bottom: 0.15rem;
  }

  .link-col nav {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .link-col a {
    position: relative;
    font-size: 0.94rem;
    font-weight: 500;
    letter-spacing: -0.02em;
    color: var(--ink-soft);
    transition: color 0.3s, transform 0.35s var(--ease-out);
  }

  .link-col a:hover {
    color: #fff;
    transform: translateX(3px);
  }

  .link-note {
    margin-top: 0.35rem;
    font-size: 0.86rem;
    line-height: 1.5;
    color: var(--ink-dim);
  }

  .footer-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: clamp(2.8rem, 5vw, 5rem);
    padding-top: 1.5rem;
    border-top: 1px solid var(--line-soft);
  }

  .locale-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    height: 2.75rem;
    padding-inline: 1.15rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 0.78rem;
    font-weight: 500;
    color: var(--ink-soft);
  }

  .footer-right {
    display: flex;
    align-items: center;
    gap: 1.1rem;
  }

  .footer-people {
    display: flex;
    padding-left: 0.2rem;
  }

  .people-chip {
    display: grid;
    place-items: center;
    width: 2.7rem;
    height: 2.7rem;
    border-radius: 50%;
    border: 2px solid #0a0a0a;
    margin-left: -0.55rem;
    background: #1c1c1c;
    color: var(--ink);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  .people-chip:first-child {
    margin-left: 0;
    background: var(--accent);
    color: #0a0a0a;
  }

  .footer-logo-btn {
    display: grid;
    place-items: center;
    width: 2.7rem;
    height: 2.7rem;
    border-radius: 50%;
    background: var(--accent);
    color: #0a0a0a;
    transition: transform 0.4s var(--ease-spring), background 0.3s;
  }

  .footer-logo-btn:hover {
    transform: translateY(-3px) rotate(-6deg);
    background: var(--accent-hot);
  }

  .footer-bar {
    position: relative;
    z-index: 1;
    background: var(--accent);
    color: #0a0a0a;
  }

  .footer-bar-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 2.55rem;
    padding-block: 0.55rem;
    font-size: 0.66rem;
    font-weight: 500;
    letter-spacing: 0.045em;
    text-transform: uppercase;
    line-height: 1.3;
  }

  .bar-mid {
    opacity: 0.8;
    letter-spacing: 0.02em;
    text-transform: none;
    font-weight: 400;
  }

  @media (max-width: 980px) {
    .footer-top {
      grid-template-columns: 1fr;
      gap: 2.5rem;
    }

    .footer-links {
      padding-top: 0;
      max-width: 34rem;
    }
  }

  @media (max-width: 720px) {
    .footer-links {
      grid-template-columns: 1fr 1fr;
    }

    .link-col:last-child {
      grid-column: 1 / -1;
    }

    .link-col:last-child nav {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 0.45rem 1rem;
    }

    .bar-mid {
      display: none;
    }

    .footer-bar-inner {
      font-size: 0.6rem;
    }
  }
</style>
