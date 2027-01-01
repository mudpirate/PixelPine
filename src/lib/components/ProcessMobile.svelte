<script>
  // Phone-sized replacement for the pinned Process scroll stage.
  // A plain accordion: every step starts as a single tap target, one open at a time.
  import { STEPS, FINAL_WORDS } from '../process.js';

  let openIndex = $state(0);

  function toggle(i) {
    openIndex = openIndex === i ? -1 : i;
  }
</script>

<section class="process-m" id="process" aria-labelledby="process-title">
  <div class="pm-bg" aria-hidden="true">
    <div class="pm-spot pm-spot-a"></div>
    <div class="pm-spot pm-spot-b"></div>
    <div class="pm-lattice"></div>
  </div>

  <div class="shell pm-inner">
    <header class="pm-head">
      <span class="eyebrow">How we work <span class="count">— 02</span></span>
      <span class="pm-day num">FROM INQUIRY TO LAUNCH · FREE DESIGN IN 48 HRS</span>
      <h2 id="process-title" class="pm-title">
        Four clear steps,<br /><span class="soft">from inquiry to launch.</span>
      </h2>
    </header>

    <ol class="pm-steps">
      {#each STEPS as s, i}
        <li class={['pm-item', openIndex === i && 'is-open']}>
          <h3 class="pm-step-heading">
            <button
              type="button"
              class="pm-trigger"
              id="pm-trigger-{i}"
              aria-expanded={openIndex === i}
              aria-controls="pm-panel-{i}"
              onclick={() => toggle(i)}
            >
              <span class="pm-trigger-copy">
                <span class="pm-kicker">
                  <i aria-hidden="true"></i>
                  Step {s.n}
                  <span class="pm-chip num">{s.chip}</span>
                </span>
                <span class="pm-step-title">
                  {#each s.lines as line, li}
                    {line}{#if li < s.lines.length - 1}<br />{' '}{/if}
                  {/each}
                </span>
              </span>
              <span class="pm-chev" aria-hidden="true">
                <svg
                  viewBox="0 0 16 16"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3.5 6l4.5 4.5L12.5 6" />
                </svg>
              </span>
            </button>
          </h3>

          <div
            class="pm-panel"
            id="pm-panel-{i}"
            role="region"
            aria-labelledby="pm-trigger-{i}"
            inert={openIndex !== i ? true : undefined}
          >
            <div class="pm-panel-inner">
              <p class="pm-copy">{s.copy}</p>
            </div>
          </div>
        </li>
      {/each}
    </ol>

    <div class="pm-final">
      <span class="eyebrow">One-time build <span class="count">— our commitment</span></span>
      <span class="pm-day num">OWN IT OUTRIGHT · ZERO MONTHLY PLATFORM FEES</span>
      <p class="pm-final-statement">
        {#each FINAL_WORDS as word}
          <span class={['fw', word === 'outright.' && 'accent-final']}>{word}</span>{' '}
        {/each}
      </p>
    </div>
  </div>
</section>

<style>
  .process-m {
    position: relative;
    padding-block: clamp(5rem, 14vw, 7rem) clamp(4.5rem, 12vw, 6.5rem);
    background: #080808;
    color: var(--ink);
    overflow: clip;
    isolation: isolate;
  }

  .pm-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }

  .pm-spot {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
  }

  .pm-spot-a {
    width: 85vw;
    height: 85vw;
    left: -24vw;
    top: -8%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.09), transparent);
  }

  .pm-spot-b {
    width: 80vw;
    height: 80vw;
    right: -28vw;
    top: 36%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.07), transparent);
  }

  .pm-lattice {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.13) 1px, transparent 1.2px);
    background-size: 22px 22px;
    mask-image: radial-gradient(95% 80% at 50% 30%, #000 20%, transparent 92%);
  }

  .pm-inner {
    position: relative;
    z-index: 1;
  }

  /* ---------- header ---------- */

  .pm-head {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .pm-day {
    display: inline-flex;
    align-items: center;
    max-width: 100%;
    margin-top: 0.9rem;
    padding: 0.34rem 0.68rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.04);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 0.07em;
    line-height: 1.25;
    color: var(--ink-soft);
  }

  .pm-title {
    margin-top: 0.85rem;
    font-size: clamp(1.95rem, 1.15rem + 4.2vw, 2.75rem);
    font-weight: 500;
    line-height: 1.02;
    letter-spacing: -0.05em;
    color: #fafaf7;
    text-wrap: balance;
  }

  .pm-title .soft {
    color: #7c7c79;
  }

  /* ---------- collapse list ---------- */

  .pm-steps {
    margin-top: clamp(1.75rem, 6vw, 2.25rem);
    border: 1px solid var(--line);
    border-radius: var(--r-panel);
    background:
      radial-gradient(120% 90% at 100% 0%, rgba(255, 255, 255, 0.05), transparent 55%),
      linear-gradient(180deg, #121212 0%, #0a0a0a 100%);
    overflow: hidden;
  }

  .pm-item {
    position: relative;
  }

  .pm-item + .pm-item {
    border-top: 1px solid var(--line-soft);
  }

  .pm-item::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(180deg, var(--accent), rgba(255, 255, 255, 0));
    opacity: 0;
    transition: opacity 0.35s var(--ease-out);
    pointer-events: none;
  }

  .pm-item.is-open::before {
    opacity: 0.9;
  }

  .pm-step-heading {
    font-size: 1rem;
    font-weight: 400;
    letter-spacing: 0;
    line-height: 1.45;
  }

  .pm-trigger {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 0.9rem;
    width: 100%;
    padding: 1.05rem 1.05rem 1.05rem 1.15rem;
    text-align: left;
    color: inherit;
    transition: background-color 0.35s var(--ease-out);
  }

  .pm-trigger:hover {
    background: rgba(255, 255, 255, 0.025);
  }

  .pm-trigger:active {
    background: rgba(255, 255, 255, 0.055);
  }

  .pm-trigger:focus-visible {
    outline-offset: -3px;
    border-radius: 0.75rem;
  }

  .pm-trigger-copy {
    display: block;
    min-width: 0;
  }

  .pm-kicker {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.45rem;
    font-size: 0.76rem;
    font-weight: 500;
    letter-spacing: -0.01em;
    line-height: 1.2;
    color: #dcdcd8;
  }

  .pm-kicker i {
    flex: none;
    width: 0.42rem;
    height: 0.42rem;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.14);
    transition: box-shadow 0.35s var(--ease-out);
  }

  .pm-item.is-open .pm-kicker i {
    box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.2);
  }

  .pm-chip {
    display: inline-flex;
    align-items: center;
    height: 1.4rem;
    margin-left: 0.15rem;
    padding-inline: 0.52rem;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.04);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    line-height: 1;
    color: var(--ink-soft);
    white-space: nowrap;
    transition:
      background-color 0.35s var(--ease-out),
      border-color 0.35s var(--ease-out),
      color 0.35s var(--ease-out);
  }

  .pm-item.is-open .pm-chip {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.22);
    color: var(--ink);
  }

  .pm-step-title {
    display: block;
    margin-top: 0.5rem;
    font-size: clamp(1.12rem, 1rem + 0.6vw, 1.32rem);
    font-weight: 500;
    line-height: 1.14;
    letter-spacing: -0.04em;
    color: #e8e8e4;
    transition: color 0.3s var(--ease-out);
  }

  .pm-item.is-open .pm-step-title,
  .pm-trigger:hover .pm-step-title {
    color: #fafaf7;
  }

  .pm-chev {
    flex: none;
    display: grid;
    place-items: center;
    width: 2rem;
    height: 2rem;
    margin-top: 0.05rem;
    border-radius: 50%;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.05);
    color: var(--ink-soft);
    transition:
      transform 0.45s var(--ease-out),
      background-color 0.35s var(--ease-out),
      border-color 0.35s var(--ease-out),
      color 0.35s var(--ease-out);
  }

  .pm-chev svg {
    width: 0.95rem;
    height: 0.95rem;
  }

  .pm-item.is-open .pm-chev {
    transform: rotate(180deg);
    background: var(--accent);
    border-color: transparent;
    color: #0a0a0a;
  }

  .pm-panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.42s var(--ease-out);
  }

  .pm-item.is-open .pm-panel {
    grid-template-rows: 1fr;
  }

  .pm-panel-inner {
    min-height: 0;
    overflow: hidden;
  }

  .pm-copy {
    max-width: 46ch;
    padding: 0 1.15rem 1.2rem;
    font-size: 0.95rem;
    line-height: 1.55;
    letter-spacing: -0.015em;
    color: var(--ink-soft);
    opacity: 0;
    transform: translateY(-6px);
    transition:
      opacity 0.28s ease,
      transform 0.42s var(--ease-out);
  }

  .pm-item.is-open .pm-copy {
    opacity: 1;
    transform: none;
    transition-delay: 0.06s, 0.02s;
  }

  /* ---------- closing promise ---------- */

  .pm-final {
    position: relative;
    margin-top: 1.75rem;
    padding: 1.35rem 1.2rem 1.45rem;
    border: 1px solid var(--line);
    border-radius: var(--r-panel);
    background:
      radial-gradient(120% 120% at 0% 0%, rgba(255, 255, 255, 0.07), transparent 55%),
      linear-gradient(160deg, #121212 0%, #090909 100%);
    overflow: hidden;
  }

  .pm-final .pm-day {
    margin-top: 0.8rem;
  }

  .pm-final-statement {
    margin-top: 0.85rem;
    font-size: clamp(1.35rem, 1.05rem + 1.7vw, 1.8rem);
    font-weight: 500;
    line-height: 1.16;
    letter-spacing: -0.045em;
    color: #f6f6f3;
    text-wrap: balance;
  }

  .pm-final-statement .fw {
    color: #f6f6f3;
  }

  .pm-final-statement .fw.accent-final {
    color: var(--accent);
  }

  @media (max-width: 360px) {
    .pm-trigger {
      padding: 0.95rem 0.9rem 0.95rem 1rem;
      gap: 0.65rem;
    }

    .pm-copy {
      padding: 0 1rem 1.1rem;
      font-size: 0.92rem;
    }

    .pm-final {
      padding: 1.2rem 1rem 1.25rem;
    }
  }
</style>
