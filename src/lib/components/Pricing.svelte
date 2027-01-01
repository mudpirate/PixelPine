<script>
  import CTA from './CTA.svelte';
  import Icon from './Icon.svelte';
  import {
    PRICING_TABS,
    PRICING_PROMISES,
    PRICING_EXTRAS,
    STORE_NOTES,
    DISCLAIMER,
    waLink,
  } from '../data.js';
  import { ambient } from '../audio.js';
  import { scrollToTarget } from '../motion.js';

  function defaultPlan(t) {
    return (t.plans.find((p) => p.badge === 'Most popular') ?? t.plans[0]).id;
  }

  let tabId = $state(PRICING_TABS[0].id);
  let activePlanId = $state(defaultPlan(PRICING_TABS[0]));

  const tab = $derived(PRICING_TABS.find((t) => t.id === tabId) ?? PRICING_TABS[0]);
  const activePlan = $derived(tab.plans.find((p) => p.id === activePlanId) ?? tab.plans[0]);

  const quoteUrl = $derived(
    waLink(
      `Hello Pixel Pine, I’d like to discuss ${tab.label} — ${activePlan.name} (${activePlan.hook}). Could you send me a quote for my business?`
    )
  );

  function selectTab(id) {
    if (id === tabId) return;
    const next = PRICING_TABS.find((t) => t.id === id);
    if (!next) return;
    tabId = id;
    activePlanId = defaultPlan(next);
    ambient.blip(540 + PRICING_TABS.findIndex((t) => t.id === id) * 40);
  }

  function selectPlan(p) {
    if (p.id === activePlanId) return;
    activePlanId = p.id;
    ambient.blip(620);
  }

  function onTabKey(e, idx) {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % PRICING_TABS.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + PRICING_TABS.length) % PRICING_TABS.length;
    else if (e.key === 'Home') next = 0;
    else next = PRICING_TABS.length - 1;
    const id = PRICING_TABS[next].id;
    selectTab(id);
    requestAnimationFrame(() => document.getElementById(`tab-${id}`)?.focus());
  }
</script>

<section id="pricing" class="pricing" aria-labelledby="pricing-title">
  <div class="pricing-bg" aria-hidden="true">
    <div class="p-glow pg1"></div>
    <div class="p-glow pg2"></div>
    <div class="p-lattice"></div>
  </div>

  <div class="shell pricing-inner">
    <div class="pricing-head" data-reveal>
      <span class="eyebrow">Plans &amp; pricing <span class="count">— 05</span></span>
      <h2 id="pricing-title" class="pricing-title">
        One project. <span class="soft">One written quote,</span><br />
        finalized before kickoff.
      </h2>
      <p class="lead pricing-lead">
        Every solution is custom-coded from the ground up rather than assembled on a website
        builder—eliminating monthly platform fees, hidden extras, and GST. Select only the tier your
        business needs; if a lighter plan will accomplish your goals, we will advise you accordingly.
      </p>
    </div>

    <ul class="promises" data-reveal aria-label="Pixel Pine promises">
      {#each PRICING_PROMISES as s}
        <li>
          <b>{s.value}</b>
          <span>{s.label}</span>
        </li>
      {/each}
    </ul>

    <div class="tabs-wrap" data-reveal>
      <div class="tabs" role="tablist" aria-label="Plan categories">
        {#each PRICING_TABS as t, i (t.id)}
          <button
            type="button"
            class="tab"
            role="tab"
            id="tab-{t.id}"
            aria-selected={tab.id === t.id}
            aria-controls="panel-{t.id}"
            tabindex={tab.id === t.id ? 0 : -1}
            onclick={() => selectTab(t.id)}
            onkeydown={(e) => onTabKey(e, i)}
          >
            <span>{t.label}</span>
            <span class="tab-count num">0{t.plans.length}</span>
          </button>
        {/each}
      </div>
      <p class="tab-intro">{tab.intro}</p>
    </div>

    <div
      class="tab-panel"
      id="panel-{tab.id}"
      role="tabpanel"
      aria-labelledby="tab-{tab.id}"
    >
      {#key tab.id}
        <div class="plans">
          {#each tab.plans as p, i (p.id)}
            {@const selected = p.id === activePlan.id}
            <button
              type="button"
              class="plan"
              class:is-selected={selected}
              aria-pressed={selected}
              style="--i:{i}"
              onclick={() => selectPlan(p)}
            >
              <span class="plan-top">
                {#if p.badge}
                  <span class="plan-badge">{p.badge}</span>
                {/if}
                <span class="plan-mark" aria-hidden="true"></span>
              </span>

              <span class="plan-name">{p.name}</span>
              <span class="plan-hook">{p.hook}</span>
              <span class="plan-desc">{p.desc}</span>

              <span class="plan-stat">
                <b>{p.stat}</b>
                <span>{p.statNote}</span>
              </span>

              <span class="plan-lead">{p.lead}</span>
              <span class="plan-feats">
                {#each p.features as f}
                  <span class="plan-feat"><Icon name="check" size={14} /><span>{f}</span></span>
                {/each}
              </span>

              <span class="plan-foot">
                <span class="plan-time">{p.timeline}</span>
                <span class="plan-note">{p.quoteNote}</span>
              </span>
            </button>
          {/each}
        </div>
      {/key}

      {#if tab.id === 'apps'}
        <div class="store-notes">
          {#each STORE_NOTES as n}
            <article class="store-note">
              <h4>{n.title}</h4>
              <span class="store-tag">{n.tag}</span>
              <ul>
                {#each n.points as point}
                  <li>{point}</li>
                {/each}
              </ul>
            </article>
          {/each}
        </div>
      {/if}

      <p class="tab-note">{tab.note}</p>
      <p class="tab-foot">{tab.footNote}</p>
    </div>

    <div class="quote-bar" data-reveal aria-live="polite">
      <div class="quote-info">
        <span class="quote-kicker">Your pick · {tab.label}</span>
        <p class="quote-title">{activePlan.name} — <span class="soft">{activePlan.hook}</span></p>
        <p class="quote-meta">{activePlan.timeline} · {activePlan.quoteNote} · Complimentary homepage design included</p>
      </div>
      <div class="quote-actions">
        <CTA
          variant="primary"
          size="lg"
          label="Request a quote on WhatsApp"
          sub="Confirmed in writing · Zero GST"
          icon="spark"
          href={quoteUrl}
          newTab
        />
        <button
          type="button"
          class="quote-alt"
          onclick={() => scrollToTarget('#contact-card', { offset: -10 })}
        >
          Request a callback
        </button>
      </div>
    </div>

    <div class="compare" aria-labelledby="compare-title">
      <div class="compare-head" data-reveal>
        <span class="eyebrow">Transparent pricing <span class="count">— 05.1</span></span>
        <h3 id="compare-title" class="compare-title">Built once. <span class="soft">Never rented.</span></h3>
        <p class="compare-sub">
          You receive one agreed quote in writing before any work begins. Below is exactly what is
          included in your investment—and what you will never be billed for.
        </p>
      </div>

      <div class="compare-grid" data-reveal>
        <article class="cmp-col cmp-build">
          <h4>The Pixel Pine standard</h4>
          <ul>
            <li><Icon name="check" size={17} /><span>One fixed price, confirmed in writing prior to kickoff—never changing mid-project.</span></li>
            <li><Icon name="check" size={17} /><span>Complimentary homepage design delivered within 48 hours, with zero obligation.</span></li>
            <li><Icon name="check" size={17} /><span>No advance required on Starter. Plus, Pro, and Max begin with a 40% deposit, refunded in full if the initial draft does not meet expectations.</span></li>
            <li><Icon name="check" size={17} /><span>Zero monthly platform fees and no recurring website-builder subscriptions.</span></li>
            <li><Icon name="check" size={17} /><span>Global edge hosting on Cloudflare with SSL included, at no monthly platform cost.</span></li>
            <li><Icon name="check" size={17} /><span>First-year domain registration included—.in with Starter and Plus, .com with Pro, or both with Max.</span></li>
            <li><Icon name="check" size={17} /><span>Original business copywriting and built-in SEO, AEO, and GEO optimization.</span></li>
          </ul>
        </article>

        <article class="cmp-col cmp-after">
          <h4>Post-launch &amp; third-party costs</h4>
          <ul>
            <li><Icon name="arrow-right" size={17} /><span>From year two onward, domains renew at standard registrar rates with zero markup from us.</span></li>
            <li><Icon name="arrow-right" size={17} /><span>Admin panels and dashboards use a dedicated database in your own account, billed directly at provider cost.</span></li>
            <li><Icon name="arrow-right" size={17} /><span>Mobile app timelines exclude store review periods, and iOS apps are published via your own Apple Developer account.</span></li>
            <li><Icon name="arrow-right" size={17} /><span>Any third-party usage fees for AI APIs, WhatsApp, or telephony are disclosed upfront in your quote.</span></li>
            <li><Icon name="arrow-right" size={17} /><span>Post-launch updates are complimentary during your support window (15 days on Starter, up to 90 days on Max). Afterward, our care plan covers up to five minor edits monthly.</span></li>
            <li><Icon name="arrow-right" size={17} /><span>Digital marketing is billed monthly. Paid ad spend remains separate, and #1 search rankings are never guaranteed.</span></li>
          </ul>
        </article>
      </div>

      <div class="extras" data-reveal>
        <span class="extras-label">Add-ons &amp; upgrades</span>
        <ul>
          {#each PRICING_EXTRAS as e}
            <li>{e}</li>
          {/each}
        </ul>
      </div>

      <p class="disclaimer">{DISCLAIMER}</p>
    </div>
  </div>
</section>

<style>
  .pricing {
    position: relative;
    background: #080808;
    padding-block: clamp(4.5rem, 8vw, 9rem);
    overflow: clip;
    isolation: isolate;
  }

  .pricing-bg {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    overflow: hidden;
  }

  .p-glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(110px);
  }

  .pg1 {
    width: 60vw;
    height: 46vw;
    left: -15vw;
    top: 6%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.08), transparent);
  }

  .pg2 {
    width: 56vw;
    height: 46vw;
    right: -14vw;
    top: 34%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.11), transparent);
  }

  .p-lattice {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1.2px);
    background-size: 26px 26px;
    mask-image: radial-gradient(95% 80% at 50% 35%, #000 20%, transparent 92%);
  }

  .pricing-inner {
    position: relative;
  }

  .pricing-head {
    max-width: 60rem;
  }

  .pricing-title {
    margin-top: 1.1rem;
    font-size: clamp(2.15rem, 1.25rem + 3.1vw, 4.5rem);
    line-height: 0.98;
    letter-spacing: -0.055em;
    text-wrap: balance;
  }

  .pricing-title .soft {
    color: #7c7c79;
  }

  .pricing-lead {
    margin-top: clamp(1rem, 1.8vw, 1.5rem);
    max-width: 56ch;
  }

  /* ---------- promises ---------- */

  .promises {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin-top: clamp(2rem, 3.6vw, 3.4rem);
    border-block: 1px solid var(--line-soft);
  }

  .promises li {
    padding: clamp(1rem, 1.8vw, 1.5rem) clamp(0.9rem, 1.6vw, 1.5rem);
    border-left: 1px solid var(--line-soft);
    min-width: 0;
  }

  .promises li:first-child {
    border-left: 0;
    padding-left: 0;
  }

  .promises b {
    display: block;
    font-size: clamp(1.65rem, 1.15rem + 1.7vw, 2.7rem);
    font-weight: 500;
    letter-spacing: -0.055em;
    line-height: 1;
    margin-bottom: 0.45rem;
  }

  .promises li:first-child b {
    color: var(--accent);
  }

  .promises span {
    display: block;
    font-size: clamp(0.76rem, 0.72rem + 0.15vw, 0.86rem);
    line-height: 1.38;
    color: var(--ink-dim);
    max-width: 22ch;
  }

  /* ---------- tabs ---------- */

  .tabs-wrap {
    margin-top: clamp(2rem, 3.4vw, 3.2rem);
  }

  .tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .tab {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    height: 3.05rem;
    padding-inline: 1.3rem;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.025);
    color: var(--ink-soft);
    font-family: inherit;
    font-size: 0.9rem;
    font-weight: 500;
    letter-spacing: -0.02em;
    white-space: nowrap;
    transition:
      background-color 0.35s var(--ease-out),
      border-color 0.35s var(--ease-out),
      color 0.3s,
      transform 0.35s var(--ease-spring);
  }

  .tab:hover {
    border-color: rgba(255, 255, 255, 0.24);
    color: var(--ink);
    transform: translateY(-1px);
  }

  .tab[aria-selected='true'] {
    background: var(--accent);
    border-color: transparent;
    color: #0a0a0a;
    box-shadow: 0 16px 36px -18px rgba(255, 255, 255, 0.35);
  }

  .tab-count {
    font-size: 0.66rem;
    font-weight: 500;
    opacity: 0.55;
    letter-spacing: 0.02em;
  }

  .tab-intro {
    margin-top: 1.15rem;
    font-size: clamp(0.98rem, 0.92rem + 0.25vw, 1.1rem);
    line-height: 1.5;
    color: var(--ink-soft);
    max-width: 62ch;
  }

  /* ---------- plan cards ---------- */

  .tab-panel {
    margin-top: clamp(1.2rem, 2vw, 1.7rem);
  }

  .plans {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(0.75rem, 1.2vw, 1.05rem);
    align-items: stretch;
  }

  .plan {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    text-align: left;
    min-width: 0;
    padding: clamp(1.2rem, 1.6vw, 1.7rem);
    border-radius: var(--r-panel);
    border: 1px solid var(--line);
    background: linear-gradient(168deg, #151515 0%, #0c0c0c 100%);
    color: var(--ink);
    font-family: inherit;
    font-size: 1rem;
    letter-spacing: inherit;
    overflow: hidden;
    cursor: pointer;
    animation: plan-in 0.7s var(--ease-out) both;
    animation-delay: calc(var(--i) * 65ms);
    transition:
      transform 0.5s var(--ease-out),
      border-color 0.4s ease,
      background 0.45s ease,
      box-shadow 0.45s ease;
  }

  @keyframes plan-in {
    from {
      opacity: 0;
      transform: translateY(22px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .plan::before {
    content: '';
    position: absolute;
    inset: 0 0 auto 0;
    height: 45%;
    background: radial-gradient(80% 100% at 50% 0%, rgba(255, 255, 255, 0.06), transparent 70%);
    opacity: 0;
    transition: opacity 0.45s ease;
    pointer-events: none;
  }

  .plan:hover {
    transform: translateY(-5px);
    border-color: rgba(255, 255, 255, 0.22);
  }

  .plan:hover::before {
    opacity: 1;
  }

  .plan.is-selected {
    border-color: var(--accent);
    background: linear-gradient(168deg, rgba(255, 255, 255, 0.18) 0%, #121212 44%, #0b0b0b 100%);
    box-shadow: 0 28px 60px -32px rgba(255, 255, 255, 0.3);
  }

  .plan.is-selected::before {
    opacity: 1;
  }

  .plan-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    min-height: 1.7rem;
    margin-bottom: 1rem;
  }

  .plan-badge {
    display: inline-flex;
    align-items: center;
    padding: 0.3rem 0.6rem;
    border-radius: 999px;
    border: 1px solid var(--line-soft);
    background: rgba(255, 255, 255, 0.06);
    color: var(--ink-soft);
    font-size: 0.64rem;
    font-weight: 500;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .plan.is-selected .plan-badge {
    background: var(--accent);
    border-color: transparent;
    color: #0a0a0a;
  }

  .plan-mark {
    margin-left: auto;
    flex: none;
    width: 1.4rem;
    height: 1.4rem;
    border-radius: 50%;
    border: 1px solid var(--line-strong);
    display: grid;
    place-items: center;
    transition: border-color 0.3s ease;
  }

  .plan-mark::after {
    content: '';
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: var(--accent);
    opacity: 0;
    transform: scale(0.4);
    transition:
      opacity 0.3s ease,
      transform 0.35s var(--ease-spring);
  }

  .plan.is-selected .plan-mark {
    border-color: var(--accent);
  }

  .plan.is-selected .plan-mark::after {
    opacity: 1;
    transform: scale(1);
  }

  .plan-name {
    display: block;
    font-size: clamp(1.2rem, 1rem + 0.5vw, 1.5rem);
    font-weight: 500;
    letter-spacing: -0.045em;
    line-height: 1.05;
  }

  .plan-hook {
    display: block;
    margin-top: 0.2rem;
    font-size: clamp(1rem, 0.92rem + 0.3vw, 1.15rem);
    font-weight: 500;
    letter-spacing: -0.035em;
    color: var(--accent);
  }

  .plan-desc {
    display: block;
    margin-top: 0.8rem;
    font-size: 0.85rem;
    line-height: 1.5;
    color: var(--ink-soft);
  }

  .plan-stat {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 0.25rem 0.55rem;
    margin-top: 1.1rem;
    padding-top: 1rem;
    border-top: 1px solid var(--line-soft);
  }

  .plan-stat b {
    font-size: clamp(1.55rem, 1.15rem + 1vw, 2.05rem);
    font-weight: 500;
    letter-spacing: -0.055em;
    line-height: 1;
    color: var(--ink);
  }

  .plan-stat span {
    font-size: 0.73rem;
    line-height: 1.3;
    color: var(--ink-dim);
    max-width: 14ch;
  }

  .plan-lead {
    display: block;
    margin-top: 1.05rem;
    font-size: 0.66rem;
    font-weight: 500;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--ink-dim);
  }

  .plan-feats {
    display: flex;
    flex-direction: column;
    gap: 0.48rem;
    margin-top: 0.7rem;
    margin-bottom: 1.3rem;
  }

  .plan-feat {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    font-size: 0.85rem;
    line-height: 1.38;
    color: #d6d6d1;
  }

  .plan-feat :global(.icon) {
    flex: none;
    margin-top: 0.16rem;
    color: var(--accent);
  }

  .plan-foot {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    margin-top: auto;
    padding-top: 0.95rem;
    border-top: 1px solid var(--line-soft);
  }

  .plan-time {
    display: block;
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--ink);
    letter-spacing: -0.01em;
  }

  .plan-note {
    display: block;
    font-size: 0.71rem;
    color: var(--ink-dim);
    letter-spacing: 0.005em;
  }

  /* ---------- store notes + tab footnotes ---------- */

  .store-notes {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    margin-top: 1.1rem;
  }

  .store-note {
    padding: 1.2rem 1.35rem;
    border-radius: var(--r-panel);
    background: #0f0f0f;
    border: 1px solid var(--line-soft);
  }

  .store-note h4 {
    font-size: 1.02rem;
    letter-spacing: -0.035em;
  }

  .store-tag {
    display: block;
    margin-top: 0.3rem;
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--accent);
  }

  .store-note ul {
    margin-top: 0.8rem;
    display: flex;
    flex-direction: column;
    gap: 0.42rem;
  }

  .store-note li {
    position: relative;
    padding-left: 0.9rem;
    font-size: 0.82rem;
    line-height: 1.45;
    color: var(--ink-soft);
  }

  .store-note li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.55em;
    width: 0.28rem;
    height: 0.28rem;
    border-radius: 50%;
    background: var(--ink-dim);
  }

  .tab-note {
    margin-top: 1.1rem;
    font-size: 0.8rem;
    line-height: 1.6;
    color: var(--ink-dim);
    max-width: 95ch;
  }

  .tab-foot {
    margin-top: 0.35rem;
    font-size: 0.8rem;
    line-height: 1.55;
    color: var(--ink-soft);
    max-width: 95ch;
  }

  /* ---------- quote bar ---------- */

  .quote-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1.25rem 2rem;
    margin-top: 1.25rem;
    padding: clamp(1.15rem, 1.7vw, 1.6rem) clamp(1.15rem, 2vw, 1.9rem);
    border-radius: var(--r-panel);
    border: 1px solid rgba(255, 255, 255, 0.36);
    background:
      radial-gradient(70% 140% at 0% 50%, rgba(255, 255, 255, 0.2), transparent 65%),
      #0e0e0e;
  }

  .quote-info {
    min-width: 0;
  }

  .quote-kicker {
    display: block;
    font-size: 0.67rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent);
  }

  .quote-title {
    margin-top: 0.35rem;
    font-size: clamp(1.2rem, 1rem + 0.7vw, 1.65rem);
    font-weight: 500;
    letter-spacing: -0.04em;
    line-height: 1.1;
  }

  .quote-title .soft {
    color: var(--ink-soft);
  }

  .quote-meta {
    margin-top: 0.35rem;
    font-size: 0.8rem;
    line-height: 1.45;
    color: var(--ink-dim);
  }

  .quote-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65rem;
  }

  .quote-alt {
    height: 3rem;
    padding-inline: 1.15rem;
    border-radius: 999px;
    border: 1px solid var(--line);
    color: var(--ink-soft);
    font-family: inherit;
    font-size: 0.82rem;
    font-weight: 500;
    white-space: nowrap;
    transition:
      border-color 0.3s ease,
      color 0.3s ease,
      background-color 0.3s ease;
  }

  .quote-alt:hover {
    border-color: var(--line-strong);
    color: var(--ink);
    background: rgba(255, 255, 255, 0.04);
  }

  /* ---------- compare ---------- */

  .compare {
    margin-top: clamp(3.5rem, 6vw, 6rem);
    padding-top: clamp(2.4rem, 4vw, 4rem);
    border-top: 1px solid var(--line-soft);
  }

  .compare-head {
    max-width: 52rem;
  }

  .compare-title {
    margin-top: 1rem;
    font-size: clamp(1.9rem, 1.2rem + 2.4vw, 3.5rem);
    line-height: 1;
    letter-spacing: -0.055em;
  }

  .compare-title .soft {
    color: #7c7c79;
  }

  .compare-sub {
    margin-top: 0.95rem;
    font-size: clamp(0.96rem, 0.9rem + 0.25vw, 1.08rem);
    line-height: 1.5;
    color: var(--ink-soft);
    max-width: 56ch;
  }

  .compare-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(0.75rem, 1.2vw, 1.05rem);
    margin-top: clamp(1.5rem, 2.5vw, 2.2rem);
  }

  .cmp-col {
    padding: clamp(1.25rem, 2vw, 2rem);
    border-radius: var(--r-panel);
    border: 1px solid var(--line-soft);
    background: #0d0d0d;
  }

  .cmp-build {
    background:
      radial-gradient(90% 80% at 0% 0%, rgba(255, 255, 255, 0.11), transparent 60%),
      #0e0e0e;
    border-color: rgba(255, 255, 255, 0.22);
  }

  .cmp-col h4 {
    font-size: clamp(1.05rem, 0.95rem + 0.4vw, 1.3rem);
    font-weight: 500;
    letter-spacing: -0.04em;
  }

  .cmp-build h4 {
    color: var(--accent);
  }

  .cmp-col ul {
    display: flex;
    flex-direction: column;
    gap: 0.72rem;
    margin-top: 1.1rem;
  }

  .cmp-col li {
    display: flex;
    align-items: flex-start;
    gap: 0.65rem;
    font-size: clamp(0.84rem, 0.8rem + 0.15vw, 0.92rem);
    line-height: 1.48;
    color: var(--ink-soft);
  }

  .cmp-col li :global(.icon) {
    flex: none;
    margin-top: 0.16rem;
  }

  .cmp-build li :global(.icon) {
    color: var(--green);
  }

  .cmp-after li :global(.icon) {
    color: var(--ink-dim);
  }

  .extras {
    display: flex;
    align-items: flex-start;
    gap: 1rem 1.5rem;
    flex-wrap: wrap;
    margin-top: 1.25rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--line-soft);
  }

  .extras-label {
    flex: none;
    padding-top: 0.42rem;
    font-size: 0.67rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--ink-dim);
  }

  .extras ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .extras li {
    padding: 0.42rem 0.8rem;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.025);
    font-size: 0.78rem;
    line-height: 1.3;
    color: var(--ink-soft);
  }

  .disclaimer {
    margin-top: 1.5rem;
    font-size: 0.72rem;
    line-height: 1.62;
    color: #5f5f5d;
    max-width: 110ch;
  }

  /* ---------- responsive ---------- */

  @media (max-width: 1180px) {
    .plans {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .promises {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .promises li {
      border-left: 0;
      padding-left: 0;
      border-top: 1px solid var(--line-soft);
    }

    .promises li:nth-child(-n + 2) {
      border-top: 0;
    }

    .promises li:nth-child(even) {
      padding-left: clamp(0.9rem, 2vw, 1.5rem);
      border-left: 1px solid var(--line-soft);
    }
  }

  @media (max-width: 860px) {
    .compare-grid {
      grid-template-columns: 1fr;
    }

    .quote-actions {
      width: 100%;
    }
  }

  @media (max-width: 640px) {
    .plans {
      grid-template-columns: 1fr;
    }

    .store-notes {
      grid-template-columns: 1fr;
    }

    .tabs {
      flex-wrap: nowrap;
      overflow-x: auto;
      padding-bottom: 0.35rem;
      margin-inline: calc(var(--gutter) * -1);
      padding-inline: var(--gutter);
      scrollbar-width: none;
    }

    .tabs::-webkit-scrollbar {
      display: none;
    }

    .tab {
      flex: none;
      height: 2.8rem;
      padding-inline: 1.05rem;
      font-size: 0.84rem;
    }

    .quote-actions {
      flex-direction: column;
      align-items: stretch;
    }

    .quote-actions :global(.btn) {
      width: 100%;
    }

    .quote-alt {
      width: 100%;
    }
  }
</style>
