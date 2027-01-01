<script>
  import CTA from './CTA.svelte';
  import DotTile from './DotTile.svelte';
  import { FEATURES } from '../data.js';
  import { scrollToTarget } from '../motion.js';
</script>

<section id="approach" class="approach" aria-labelledby="approach-title">
  <div class="approach-bg" aria-hidden="true">
    <div class="spot spot-a"></div>
    <div class="spot spot-b"></div>
    <div class="lattice-grid"></div>
  </div>

  <div class="shell approach-inner">
    <div class="approach-head" data-reveal>
      <span class="eyebrow">What we do <span class="count">— 01</span></span>
    </div>

    <div class="bento">
      <article class="intro-card panel" data-reveal>
        <div class="intro-glow" aria-hidden="true"></div>
        <div class="intro-lattice" aria-hidden="true"></div>
        <div class="intro-copy">
          <h2 id="approach-title" class="h2" data-lines>
            <span class="line-mask"><span>Websites, apps, and AI,</span></span>
            <span class="line-mask soft"><span>built around how you operate.</span></span>
          </h2>
          <p class="lead">
            Pixel Pine is an independent digital studio based in Noida, Uttar Pradesh, serving
            businesses across India and internationally. From initial architecture and copywriting to
            deployment and ongoing support, every project is delivered under a single written quote—with
            zero monthly platform fees and no GST.
          </p>
          <dl class="intro-stats">
            <div><dt>19</dt><dd>live client websites launched</dd></div>
            <div><dt>48 hrs</dt><dd>for your free homepage concept</dd></div>
            <div><dt>1 yr</dt><dd>domain included with every site</dd></div>
          </dl>
        </div>

        <div class="intro-foot">
          <CTA
            variant="primary"
            label="Request a quote"
            icon="spark"
            onclick={() => scrollToTarget('#contact-card', { offset: -10 })}
          />
          <div class="intro-team">
            <div class="team-avatars" aria-hidden="true">
              <span>NS</span>
              <span>AP</span>
              <span>PR</span>
            </div>
            <span>Nomesh, Avra &amp; Prince<br /><span class="soft">The dedicated team behind your build.</span></span>
          </div>
        </div>
      </article>

      {#each FEATURES as f, i}
        <article class="feature-card panel" data-reveal style="--d:{i * 0.06}s">
          <div class="feature-copy">
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            <span class="feature-idx num">{f.idx}.</span>
          </div>
          <div class="feature-tile lattice-soft">
            <DotTile pattern={f.pattern} gap={8.5} />
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .approach {
    position: relative;
    padding-block: clamp(3.5rem, 6vw, 7rem) clamp(5rem, 8vw, 9rem);
    background: #070707;
    overflow: clip;
  }

  .approach-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }

  .spot {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    opacity: 0.85;
  }

  .spot-a {
    width: 60vw;
    height: 46vw;
    left: -14vw;
    top: 8%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.09), transparent);
  }

  .spot-b {
    width: 52vw;
    height: 42vw;
    right: -12vw;
    top: 36%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.08), transparent);
  }

  .lattice-grid {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1.2px);
    background-size: 26px 26px;
    mask-image: radial-gradient(90% 80% at 50% 42%, #000 20%, transparent 90%);
  }

  .approach-inner {
    position: relative;
    z-index: 1;
  }

  .approach-head {
    margin-bottom: clamp(1.25rem, 2.2vw, 2rem);
  }

  .bento {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: minmax(240px, 1fr);
    gap: clamp(0.85rem, 1.4vw, 1.35rem);
  }

  .panel {
    position: relative;
    border-radius: var(--r-card);
    overflow: hidden;
  }

  /* ---------- intro card ---------- */

  .intro-card {
    grid-column: span 2;
    grid-row: span 2;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2rem;
    padding: clamp(1.5rem, 2.5vw, 2.8rem);
    background:
      radial-gradient(120% 90% at 10% 0%, #1b1b1b 0%, #0c0c0c 55%, #070707 100%);
    border: 1px solid rgba(255, 255, 255, 0.09);
  }

  .intro-glow {
    position: absolute;
    width: 140%;
    height: 70%;
    left: -20%;
    top: -20%;
    background: radial-gradient(closest-side, rgba(255, 255, 255, 0.12), transparent 75%);
    filter: blur(20px);
    pointer-events: none;
  }

  .intro-lattice {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.18) 1px, transparent 1.2px);
    background-size: 22px 22px;
    mask-image: linear-gradient(155deg, rgba(0, 0, 0, 0.9) 0%, transparent 52%);
    pointer-events: none;
  }

  .intro-copy,
  .intro-foot {
    position: relative;
    z-index: 1;
  }

  .intro-copy h2 {
    font-size: clamp(2rem, 1.15rem + 2.45vw, 3.7rem);
    line-height: 0.99;
    max-width: 15em;
    margin-bottom: clamp(1rem, 1.6vw, 1.5rem);
  }

  .intro-copy h2 .soft {
    color: #8a8a87;
  }

  .intro-copy .lead {
    font-size: clamp(0.98rem, 0.9rem + 0.26vw, 1.13rem);
    color: #a6a6a2;
    max-width: 54ch;
    line-height: 1.55;
  }

  .intro-stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem 1.5rem;
    margin-top: clamp(1.4rem, 2.4vw, 2.2rem);
    padding-top: clamp(1.1rem, 1.8vw, 1.5rem);
    border-top: 1px solid var(--line-soft);
    max-width: 36rem;
  }

  .intro-stats dt {
    font-size: clamp(1.45rem, 1.1rem + 1.1vw, 2.1rem);
    font-weight: 500;
    letter-spacing: -0.05em;
    color: var(--ink);
    line-height: 1;
    margin-bottom: 0.35rem;
  }

  .intro-stats div:first-child dt {
    color: var(--accent);
  }

  .intro-stats dd {
    font-size: 0.78rem;
    line-height: 1.35;
    color: var(--ink-dim);
    max-width: 16ch;
  }

  .intro-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--line-soft);
  }

  .intro-team {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    font-size: 0.76rem;
    line-height: 1.25;
    color: var(--ink-soft);
  }

  .team-avatars {
    display: flex;
    padding-left: 0.4rem;
  }

  .team-avatars span {
    display: grid;
    place-items: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 50%;
    border: 2px solid #0e0e0e;
    background: #1c1c1c;
    color: var(--ink);
    margin-left: -0.45rem;
    font-size: 0.58rem;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  .team-avatars span:first-child {
    background: var(--accent);
    color: #0a0a0a;
  }

  /* ---------- feature cards ---------- */

  .feature-card {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.92fr);
    align-items: stretch;
    gap: clamp(0.75rem, 1.2vw, 1.1rem);
    padding: clamp(0.75rem, 1.1vw, 1.05rem);
    padding-left: clamp(1.25rem, 1.8vw, 1.8rem);
    background: linear-gradient(155deg, #131313 0%, #0b0b0b 100%);
    border: 1px solid var(--line);
    transition:
      border-color 0.45s var(--ease-out),
      transform 0.55s var(--ease-out),
      background 0.45s var(--ease-out);
  }

  .feature-card:hover {
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-4px);
  }

  .feature-copy {
    display: flex;
    flex-direction: column;
    padding-block: clamp(0.9rem, 1.4vw, 1.35rem);
    min-width: 0;
  }

  .feature-copy h3 {
    font-size: clamp(1.2rem, 1rem + 0.62vw, 1.55rem);
    letter-spacing: -0.045em;
    margin-bottom: 0.45rem;
    color: #f2f2ef;
  }

  .feature-copy p {
    font-size: clamp(0.86rem, 0.82rem + 0.16vw, 0.98rem);
    line-height: 1.42;
    color: var(--ink-dim);
    max-width: 19ch;
    transition: color 0.4s;
  }

  .feature-card:hover .feature-copy p {
    color: var(--ink-soft);
  }

  .feature-idx {
    margin-top: auto;
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--ink-soft);
    letter-spacing: 0;
  }

  .feature-tile {
    position: relative;
    border-radius: calc(var(--r-card) - 0.65rem);
    background:
      radial-gradient(110% 110% at 30% 20%, rgba(255, 255, 255, 0.09), transparent 65%),
      #121212;
    border: 1px solid rgba(255, 255, 255, 0.08);
    min-height: 170px;
    overflow: hidden;
  }

  .feature-tile::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(90% 90% at 50% 50%, transparent 55%, rgba(0, 0, 0, 0.4));
    pointer-events: none;
  }

  @media (max-width: 1180px) {
    .bento {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .intro-card {
      grid-column: span 2;
      grid-row: auto;
      min-height: 0;
    }

    .feature-card:last-child {
      grid-column: span 2;
    }
  }

  @media (max-width: 760px) {
    .bento {
      grid-template-columns: 1fr;
      grid-auto-rows: auto;
    }

    .intro-card,
    .feature-card:last-child {
      grid-column: auto;
    }

    .intro-stats {
      grid-template-columns: 1fr 1fr;
    }

    .feature-card {
      min-height: 215px;
    }

    .feature-tile {
      min-height: 170px;
    }
  }
</style>
