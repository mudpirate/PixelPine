<script>
  import { onMount, tick } from 'svelte';
  import gsap from 'gsap';
  import { FAQ_GROUPS, waLink, WA_QUOTE_URL } from '../data.js';
  import FaqItem from './FaqItem.svelte';
  import CTA from './CTA.svelte';
  import Icon from './Icon.svelte';
  import { ambient } from '../audio.js';
  import { prefersReduced } from '../motion.js';

  let openKey = $state(`${FAQ_GROUPS[0].id}-0`);
  let formOpen = $state(false);
  let requestSent = $state(false);
  let attempted = $state(false);
  let sentName = $state('');
  let sentUrl = $state('');
  let name = $state('');
  let phone = $state('');
  let business = $state('');
  let need = $state('');
  let formPanelEl;
  let formInnerEl;
  let nameInputEl;
  let initialised = false;

  const totalQuestions = FAQ_GROUPS.reduce((n, g) => n + g.items.length, 0);
  const nameValid = $derived(name.trim().length >= 2);
  const phoneDigits = $derived(phone.replace(/\D/g, ''));
  const phoneValid = $derived(phoneDigits.length >= 10 && phoneDigits.length <= 15);
  const needValid = $derived(need.trim().length >= 4);
  const nameError = $derived(attempted && !nameValid ? 'Please enter your full name.' : '');
  const phoneError = $derived(
    attempted && !phoneValid ? 'Please enter a valid phone or WhatsApp number (10–15 digits).' : ''
  );
  const needError = $derived(attempted && !needValid ? 'Please briefly describe your project requirements.' : '');

  function toggleItem(key) {
    const opening = openKey !== key;
    openKey = opening ? key : null;
    ambient.blip(opening ? 640 : 420, 0.07, 0.035);
  }

  function toggleForm() {
    formOpen = !formOpen;
    ambient.blip(formOpen ? 600 : 420, 0.08, 0.04);
    if (formOpen) {
      setTimeout(() => nameInputEl?.focus({ preventScroll: true }), 320);
    }
  }

  onMount(() => {
    gsap.set(formPanelEl, { height: 0 });
    initialised = true;
  });

  $effect(() => {
    const isOpen = formOpen;
    if (!initialised || !formPanelEl || !formInnerEl) return;
    const target = isOpen ? formInnerEl.offsetHeight : 0;
    gsap.to(formPanelEl, {
      height: target,
      duration: prefersReduced() ? 0.01 : 0.55,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: () => {
        if (formOpen) gsap.set(formPanelEl, { height: 'auto' });
        else gsap.set(formPanelEl, { height: 0 });
      },
    });
  });

  async function sendRequest(e) {
    e.preventDefault();
    attempted = true;
    if (!nameValid || !phoneValid || !needValid) {
      ambient.blip(240, 0.12, 0.04);
      return;
    }
    const biz = business.trim() ? ` from ${business.trim()}` : '';
    const msg = `Hello Pixel Pine, this is ${name.trim()}${biz}. You can reach me on ${phone.trim()}. I’m looking for: ${need.trim()}`;
    const url = waLink(msg);
    sentName = name.trim();
    sentUrl = url;
    requestSent = true;
    ambient.blip(800, 0.12, 0.05);
    window.open(url, '_blank', 'noopener');
    await tick();
  }

  function resetRequest() {
    requestSent = false;
    attempted = false;
    name = '';
    phone = '';
    business = '';
    need = '';
    if (formOpen) {
      setTimeout(() => nameInputEl?.focus({ preventScroll: true }), 120);
    }
  }
</script>

<section id="faq" class="faq" aria-labelledby="faq-title">
  <div class="faq-bg" aria-hidden="true">
    <div class="f-spot f1"></div>
    <div class="f-spot f2"></div>
    <div class="f-lattice"></div>
  </div>

  <div class="shell faq-inner">
    <div class="faq-head" data-reveal>
      <span class="eyebrow">FAQ <span class="count">— 06 · {totalQuestions} clear, direct answers</span></span>
      <div class="faq-head-row">
        <h2 id="faq-title" class="h2">Your questions. <span class="soft">Direct answers.</span></h2>
        <p class="faq-lead">
          Everything you need to know about plans, billing schedules, domains, mobile apps, and AI
          agents. Need further clarity? Message us on WhatsApp to speak directly with our team.
        </p>
      </div>
    </div>

    <div class="faq-grid">
      <div class="faq-main">
        {#each FAQ_GROUPS as group, gi}
          <div class="faq-card panel" data-reveal style="--d:{gi * 0.03}s">
            <div class="group-head">
              <span class="group-title">{group.title}</span>
              <span class="group-count num">{String(group.items.length).padStart(2, '0')} questions</span>
            </div>
            <div class="group-items">
              {#each group.items as item, ii}
                {@const key = `${group.id}-${ii}`}
                <FaqItem
                  q={item.q}
                  a={item.a}
                  open={openKey === key}
                  onToggle={() => toggleItem(key)}
                  index={`${group.id}-${ii}`}
                />
              {/each}
            </div>
          </div>
        {/each}
      </div>

      <aside class="faq-aside">
        <div class="contact-card panel" id="contact-card" data-reveal>
          <div class="contact-glow" aria-hidden="true"></div>
          <div class="contact-top">
            <div class="contact-avatars" aria-hidden="true">
              <span>NS</span>
              <span>AP</span>
              <span>PR</span>
            </div>
            <span class="contact-live"><i></i> WhatsApp · Based in Noida</span>
          </div>

          <h3>Tell us about your project.<br /><span class="soft">We will call you back.</span></h3>
          <p class="contact-copy">
            Request a callback or connect with us on WhatsApp for a written quote and relevant
            examples. Your complimentary homepage design is delivered within 48 hours—with zero
            advance on Starter.
          </p>

          <div class="contact-cta">
            <CTA
              variant="primary"
              size="lg"
              label="Message us on WhatsApp"
              sub="Fastest response · Zero GST"
              icon="spark"
              href={WA_QUOTE_URL}
              newTab
            />
            <div class="contact-reply">
              <div class="reply-faces" aria-hidden="true">
                <span>NS</span>
                <span>PR</span>
              </div>
              <span>Speak directly with<br /><b>the team building it</b></span>
            </div>
          </div>

          <div class="email-zone">
            <button
              type="button"
              class="email-toggle"
              aria-expanded={formOpen}
              aria-controls="callback-panel"
              onclick={toggleForm}
            >
              <span>Prefer a callback? Leave your details</span>
              <span class="email-chev" class:open={formOpen}><Icon name="chevron-down" size={18} /></span>
            </button>

            <div class="email-panel" id="callback-panel" bind:this={formPanelEl}>
              <div class="email-inner" bind:this={formInnerEl}>
                {#if !requestSent}
                  <form class="email-form" onsubmit={sendRequest} novalidate>
                    <label class="field" class:has-error={Boolean(nameError)}>
                      <span>Name <b>*</b></span>
                      <input
                        type="text"
                        name="name"
                        autocomplete="name"
                        placeholder="e.g. Ananya Verma"
                        bind:this={nameInputEl}
                        bind:value={name}
                        aria-invalid={Boolean(nameError)}
                      />
                      {#if nameError}<em class="mail-err">{nameError}</em>{/if}
                    </label>

                    <label class="field" class:has-error={Boolean(phoneError)}>
                      <span>Phone or WhatsApp <b>*</b></span>
                      <input
                        type="tel"
                        name="phone"
                        autocomplete="tel"
                        placeholder="+91 98100 12345"
                        bind:value={phone}
                        aria-invalid={Boolean(phoneError)}
                      />
                      {#if phoneError}<em class="mail-err">{phoneError}</em>{/if}
                    </label>

                    <label class="field">
                      <span>Company <span class="opt">(optional)</span></span>
                      <input
                        type="text"
                        name="business"
                        autocomplete="organization"
                        placeholder="Company name or city"
                        bind:value={business}
                      />
                    </label>

                    <label class="field field-area" class:has-error={Boolean(needError)}>
                      <span>Project requirements <b>*</b></span>
                      <textarea
                        name="need"
                        rows="3"
                        placeholder="A business website, mobile app, AI agent, or SEO…"
                        bind:value={need}
                        aria-invalid={Boolean(needError)}
                      ></textarea>
                      {#if needError}<em class="mail-err">{needError}</em>{/if}
                    </label>

                    <button type="submit" class="btn btn-ghost email-send">
                      <span class="btn-disc"><Icon name="arrow-right" size={18} /></span>
                      <span class="btn-label"><span>Send via WhatsApp</span></span>
                    </button>
                    <p class="email-fine">
                      Opens WhatsApp with your message pre-filled and ready to send. No data is
                      stored on this page.
                    </p>
                  </form>
                {:else}
                  <div class="mail-sent" role="status">
                    <span class="mail-sent-icon"><Icon name="check" size={20} /></span>
                    <p class="mail-sent-title">Your message is ready.</p>
                    <p class="mail-sent-copy">
                      Thank you, <b>{sentName}</b>. WhatsApp should have opened in a new tab with
                      your inquiry. If it did not, <a class="sent-link" href={sentUrl} target="_blank" rel="noopener noreferrer">launch WhatsApp here</a>.
                    </p>
                    <button type="button" class="link-underline" onclick={resetRequest}>Edit details</button>
                  </div>
                {/if}
              </div>
            </div>
          </div>

          <div class="contact-foot">
            <a class="link-underline" href="mailto:contact@pixelpine.in">contact@pixelpine.in</a>
            <span>Noida, Uttar Pradesh · IST</span>
          </div>
        </div>
      </aside>
    </div>
  </div>
</section>

<style>
  .faq {
    position: relative;
    padding-block: clamp(4rem, 6.5vw, 7.5rem) clamp(5rem, 8vw, 9rem);
    background: #080808;
    overflow: clip;
  }

  .faq-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .f-spot {
    position: absolute;
    border-radius: 50%;
    filter: blur(110px);
  }

  .f1 {
    width: 60vw;
    height: 52vw;
    right: -16vw;
    top: 2%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.08), transparent);
  }

  .f2 {
    width: 52vw;
    height: 46vw;
    left: -14vw;
    top: 46%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.09), transparent);
  }

  .f-lattice {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1.2px);
    background-size: 24px 24px;
    mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.5) 55%, transparent 100%);
  }

  .faq-inner {
    position: relative;
    z-index: 1;
  }

  .faq-head {
    margin-bottom: clamp(2rem, 3.6vw, 3.5rem);
  }

  .faq-head-row {
    margin-top: 0.95rem;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1.5rem 3rem;
    flex-wrap: wrap;
  }

  .faq-head-row h2 {
    font-size: clamp(2.25rem, 1.25rem + 3.5vw, 4.9rem);
    max-width: 14em;
  }

  .faq-lead {
    max-width: 34ch;
    color: var(--ink-soft);
    font-size: var(--fs-lead);
    line-height: 1.5;
    padding-bottom: 0.35rem;
  }

  .faq-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(290px, 370px);
    gap: clamp(1.25rem, 2.4vw, 2.6rem);
    align-items: start;
  }

  .faq-main {
    display: flex;
    flex-direction: column;
    gap: clamp(0.85rem, 1.3vw, 1.2rem);
    min-width: 0;
  }

  .panel {
    position: relative;
    background: linear-gradient(170deg, #121212 0%, #0b0b0b 100%);
    border: 1px solid var(--line);
    border-radius: var(--r-card);
    overflow: hidden;
  }

  .faq-card {
    padding: 0.35rem clamp(1rem, 2.2vw, 2.1rem) 0.15rem;
    border-radius: clamp(1.35rem, 1.1rem + 0.8vw, 2rem);
  }

  .group-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-block: 1.15rem 0.85rem;
  }

  .group-title {
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--ink-soft);
    letter-spacing: -0.015em;
  }

  .group-count {
    font-size: 0.68rem;
    color: var(--ink-dim);
    letter-spacing: 0.03em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  /* ---------- contact card ---------- */

  .faq-aside {
    position: sticky;
    top: calc(var(--header-h) + 0.75rem);
  }

  .contact-card {
    padding: clamp(1.25rem, 1.8vw, 1.7rem);
    border-radius: var(--r-card);
    background:
      radial-gradient(100% 70% at 20% 0%, rgba(255, 255, 255, 0.07), transparent 62%),
      linear-gradient(170deg, #141414 0%, #0b0b0b 100%);
    scroll-margin-top: calc(var(--header-h) + 1.5rem);
    overflow: hidden;
  }

  .contact-glow {
    position: absolute;
    right: -20%;
    top: -25%;
    width: 70%;
    height: 50%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.18), transparent);
    pointer-events: none;
  }

  .contact-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 1.1rem;
    position: relative;
  }

  .contact-avatars {
    display: flex;
    padding-left: 0.15rem;
  }

  .contact-avatars span {
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 3.2rem;
    height: 3.2rem;
    border-radius: 50%;
    border: 2px solid #111;
    margin-left: -0.65rem;
    background: #1c1c1c;
    color: var(--ink);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  .contact-avatars span:first-child {
    margin-left: 0;
    background: var(--accent);
    color: #0a0a0a;
  }

  .contact-live {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.7rem;
    color: var(--ink-soft);
    white-space: nowrap;
  }

  .contact-live i {
    width: 0.42rem;
    height: 0.42rem;
    border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 0 3px rgba(89, 227, 145, 0.14);
  }

  .contact-card h3 {
    position: relative;
    font-size: clamp(1.55rem, 1.2rem + 1vw, 2rem);
    line-height: 1.02;
    margin-bottom: 0.7rem;
  }

  .contact-card h3 .soft {
    color: var(--ink-dim);
  }

  .contact-copy {
    font-size: 0.88rem;
    line-height: 1.52;
    color: var(--ink-soft);
    margin-bottom: 1.2rem;
    max-width: 32ch;
  }

  .contact-cta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.85rem 1.1rem;
  }

  .contact-reply {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    font-size: 0.7rem;
    line-height: 1.35;
    color: var(--ink-dim);
  }

  .contact-reply b {
    color: var(--ink-soft);
    font-weight: 500;
  }

  .reply-faces {
    display: flex;
    padding-left: 0.3rem;
  }

  .reply-faces span {
    display: grid;
    place-items: center;
    width: 1.95rem;
    height: 1.95rem;
    border-radius: 50%;
    border: 2px solid #111;
    margin-left: -0.32rem;
    background: #1c1c1c;
    color: var(--ink);
    font-size: 0.5rem;
    font-weight: 600;
    letter-spacing: 0.01em;
  }

  .reply-faces span:first-child {
    background: var(--accent);
    color: #0a0a0a;
  }

  .field .opt {
    color: var(--ink-dim);
    font-weight: 400;
  }

  .sent-link {
    color: var(--ink);
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  .email-zone {
    margin-top: 1.3rem;
    padding-top: 0.35rem;
    border-top: 1px solid var(--line-soft);
  }

  .email-toggle {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-block: 0.85rem 0.35rem;
    font-size: 0.88rem;
    font-weight: 500;
    letter-spacing: -0.02em;
    text-align: left;
    color: var(--ink);
  }

  .email-chev {
    display: grid;
    place-items: center;
    color: var(--ink-soft);
    transition: transform 0.4s var(--ease-out);
  }

  .email-chev.open {
    transform: rotate(180deg);
    color: var(--accent);
  }

  .email-panel {
    height: 0;
    overflow: hidden;
    will-change: height;
  }

  .email-inner {
    padding-top: 0.55rem;
    padding-bottom: 0.2rem;
  }

  .email-form {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }

  .email-form .field {
    min-height: 3.65rem;
    background: rgba(255, 255, 255, 0.055);
    position: relative;
  }

  .field-area {
    padding-bottom: 0.6rem;
  }

  .field-area textarea {
    min-height: 2.8rem;
    resize: vertical;
  }

  .email-form .field.has-error {
    border-color: rgba(255, 255, 255, 0.7);
  }

  .mail-err {
    font-style: normal;
    font-size: 0.68rem;
    color: #e9e9e6;
    line-height: 1.3;
  }

  .email-send {
    margin-top: 0.15rem;
    justify-content: flex-start;
    align-self: flex-start;
    --btn-h: 2.85rem;
    padding-right: 1.25rem;
    font-size: 0.86rem;
  }

  .email-fine {
    font-size: 0.66rem;
    line-height: 1.4;
    color: var(--ink-faint);
    margin-top: 0.1rem;
  }

  .mail-sent {
    padding: 0.9rem 0.95rem 1rem;
    border-radius: 1.1rem;
    background: rgba(89, 227, 145, 0.07);
    border: 1px solid rgba(89, 227, 145, 0.22);
  }

  .mail-sent-icon {
    display: grid;
    place-items: center;
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    background: var(--green);
    color: #052012;
    margin-bottom: 0.6rem;
  }

  .mail-sent-title {
    font-size: 0.92rem;
    font-weight: 500;
    letter-spacing: -0.02em;
    margin-bottom: 0.3rem;
  }

  .mail-sent-copy {
    font-size: 0.8rem;
    line-height: 1.5;
    color: var(--ink-soft);
    margin-bottom: 0.6rem;
  }

  .mail-sent-copy b {
    color: var(--ink);
    font-weight: 500;
  }

  .mail-sent .link-underline {
    font-size: 0.78rem;
    color: var(--ink-soft);
  }

  .contact-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    margin-top: 1rem;
    padding-top: 0.95rem;
    border-top: 1px solid var(--line-soft);
    font-size: 0.72rem;
    color: var(--ink-dim);
  }

  .contact-foot .link-underline {
    color: var(--ink-soft);
  }

  @media (max-width: 980px) {
    .faq-grid {
      grid-template-columns: 1fr;
    }

    .faq-aside {
      position: static;
      order: -1;
    }

    .contact-card {
      max-width: 36rem;
    }
  }

  @media (max-width: 640px) {
    .faq-head-row {
      gap: 0.9rem;
    }

    .faq-lead {
      font-size: 1rem;
    }

    .faq-card {
      padding-inline: 0.95rem;
    }

    .group-head {
      padding-block: 1rem 0.7rem;
    }

    .contact-card {
      border-radius: 1.75rem;
    }
  }
</style>
