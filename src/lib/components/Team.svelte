<script>
  import Icon from './Icon.svelte';
  import { TEAM, WA_QUOTE_URL } from '../data.js';
</script>

<section id="team" class="team" aria-labelledby="team-title">
  <div class="team-bg" aria-hidden="true">
    <div class="t-glow tg1"></div>
    <div class="t-glow tg2"></div>
    <div class="t-lattice"></div>
  </div>

  <div class="shell team-inner">
    <div class="team-head" data-reveal>
      <div>
        <span class="eyebrow">Our team <span class="count">— 04</span></span>
        <h2 id="team-title" class="team-title">
          Three people. <span class="soft">Zero handoffs.</span>
        </h2>
      </div>
      <div class="team-head-side">
        <p class="team-lead">
          There are no layers of account managers between you and the work, and nothing gets passed
          from desk to desk. You collaborate directly with the founder, engineering team, and sales
          lead who design, build, and launch your project — from Noida, Uttar Pradesh, for clients
          worldwide.
        </p>
        <a class="team-link" href={WA_QUOTE_URL} target="_blank" rel="noopener noreferrer">
          Message the team on WhatsApp
          <span class="team-link-arrow"><Icon name="arrow-right" size={16} /></span>
        </a>
      </div>
    </div>

    <div class="team-grid">
      {#each TEAM as m, i (m.id)}
        <article
          class="team-card panel"
          class:is-lead={i === 0}
          data-reveal
          style="--d:{i * 0.06}s"
        >
          <div class="member-top">
            <span class="monogram" aria-hidden="true">{m.initials}</span>
            <span class="member-idx num">0{i + 1}</span>
          </div>
          <div class="member-body">
            <h3>{m.name}</h3>
            <span class="member-role">{m.role}</span>
            <p class="member-bio">{m.bio}</p>
          </div>
          <div class="member-foot">
            <span class="member-place"><i></i>{m.place}</span>
            <span class="member-mark" aria-hidden="true">PIXEL PINE</span>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .team {
    position: relative;
    background: #0c0c0c;
    padding-block: clamp(4.5rem, 8vw, 9rem);
    overflow: clip;
    isolation: isolate;
  }

  .team-bg {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    overflow: hidden;
  }

  .t-glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(110px);
  }

  .tg1 {
    width: 56vw;
    height: 44vw;
    right: -16vw;
    top: 0;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.08), transparent);
  }

  .tg2 {
    width: 58vw;
    height: 46vw;
    left: -18vw;
    bottom: -8%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.07), transparent);
  }

  .t-lattice {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1.2px);
    background-size: 26px 26px;
    mask-image: radial-gradient(90% 85% at 50% 40%, #000 15%, transparent 92%);
  }

  .team-inner {
    position: relative;
  }

  .team-head {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    align-items: end;
    gap: 1.5rem clamp(2rem, 5vw, 6rem);
  }

  .team-title {
    margin-top: 1.1rem;
    font-size: clamp(2.2rem, 1.25rem + 3.1vw, 4.5rem);
    line-height: 0.98;
    letter-spacing: -0.055em;
    text-wrap: balance;
  }

  .team-title .soft {
    color: #7c7c79;
  }

  .team-head-side {
    padding-bottom: 0.3rem;
  }

  .team-lead {
    font-size: clamp(0.98rem, 0.92rem + 0.26vw, 1.12rem);
    line-height: 1.55;
    color: var(--ink-soft);
    max-width: 46ch;
  }

  .team-link {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 1.1rem;
    font-size: 0.88rem;
    font-weight: 500;
    color: var(--ink);
    transition: color 0.3s ease;
  }

  .team-link-arrow {
    display: grid;
    place-items: center;
    width: 1.9rem;
    height: 1.9rem;
    border-radius: 50%;
    background: var(--accent);
    color: #0a0a0a;
    transition: transform 0.45s var(--ease-out);
  }

  .team-link:hover {
    color: var(--accent);
  }

  .team-link:hover .team-link-arrow {
    transform: translateX(4px);
  }

  /* ---------- team cards ---------- */

  .team-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(0.85rem, 1.3vw, 1.2rem);
    margin-top: clamp(2rem, 3.6vw, 3.4rem);
  }

  .team-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: clamp(1.3rem, 2vw, 2rem);
    border-radius: var(--r-card);
    background:
      radial-gradient(90% 70% at 100% 0%, rgba(255, 255, 255, 0.06), transparent 60%),
      linear-gradient(165deg, #151515 0%, #0b0b0b 100%);
    border: 1px solid var(--line);
    transition:
      border-color 0.45s var(--ease-out),
      transform 0.55s var(--ease-out);
  }

  .team-card:hover {
    border-color: rgba(255, 255, 255, 0.22);
    transform: translateY(-5px);
  }

  .team-card.is-lead {
    background:
      radial-gradient(90% 70% at 100% 0%, rgba(255, 255, 255, 0.12), transparent 60%),
      linear-gradient(165deg, #191919 0%, #0b0b0b 100%);
    border-color: rgba(255, 255, 255, 0.2);
  }

  .member-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: clamp(1.5rem, 2.4vw, 2.4rem);
  }

  .monogram {
    display: grid;
    place-items: center;
    width: clamp(4rem, 3.2rem + 1.8vw, 5.3rem);
    height: clamp(4rem, 3.2rem + 1.8vw, 5.3rem);
    border-radius: 50%;
    background: linear-gradient(150deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.04));
    border: 1px solid rgba(255, 255, 255, 0.24);
    color: var(--accent);
    font-size: clamp(1.2rem, 1rem + 0.6vw, 1.6rem);
    font-weight: 500;
    letter-spacing: -0.03em;
    box-shadow: inset 0 0 30px rgba(255, 255, 255, 0.07);
  }

  .team-card.is-lead .monogram {
    background: var(--accent);
    border-color: transparent;
    color: #0a0a0a;
    box-shadow: 0 0 44px -12px rgba(255, 255, 255, 0.35);
  }

  .member-idx {
    font-size: 0.72rem;
    color: var(--ink-dim);
    letter-spacing: 0.06em;
  }

  .member-body h3 {
    font-size: clamp(1.45rem, 1.15rem + 0.9vw, 2rem);
    font-weight: 500;
    letter-spacing: -0.045em;
    line-height: 1.05;
  }

  .member-role {
    display: inline-flex;
    align-items: center;
    margin-top: 0.65rem;
    padding: 0.32rem 0.7rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.07);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #d6d6d1;
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .team-card.is-lead .member-role {
    background: rgba(255, 255, 255, 0.14);
    border-color: rgba(255, 255, 255, 0.28);
    color: var(--ink);
  }

  .member-bio {
    margin-top: 1rem;
    font-size: clamp(0.87rem, 0.83rem + 0.16vw, 0.96rem);
    line-height: 1.55;
    color: var(--ink-soft);
    max-width: 36ch;
  }

  .member-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-top: auto;
    padding-top: 1rem;
    border-top: 1px solid var(--line-soft);
    font-size: 0.72rem;
    color: var(--ink-dim);
    position: relative;
  }

  .member-body {
    margin-bottom: 1.6rem;
  }

  .member-place {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    white-space: nowrap;
  }

  .member-place i {
    width: 0.36rem;
    height: 0.36rem;
    border-radius: 50%;
    background: var(--accent);
    flex: none;
  }

  .member-mark {
    font-size: 0.58rem;
    letter-spacing: 0.12em;
    color: var(--ink-faint);
    text-transform: uppercase;
  }

  @media (max-width: 1024px) {
    .team-head {
      grid-template-columns: 1fr;
      align-items: start;
    }
  }

  @media (max-width: 860px) {
    .team-grid {
      grid-template-columns: 1fr;
    }

    .member-bio {
      max-width: 48ch;
    }
  }

  @media (max-width: 480px) {
    .team-card {
      padding: 1.25rem;
    }

    .member-top {
      margin-bottom: 1.35rem;
    }
  }
</style>
