<script>
  import { onMount } from 'svelte';
  import Preloader from './lib/components/Preloader.svelte';
  import Header from './lib/components/Header.svelte';
  import Hero from './lib/components/Hero.svelte';
  import Approach from './lib/components/Approach.svelte';
  import Process from './lib/components/Process.svelte';
  import Work from './lib/components/Work.svelte';
  import Pricing from './lib/components/Pricing.svelte';
  import Team from './lib/components/Team.svelte';
  import Faq from './lib/components/Faq.svelte';
  import Footer from './lib/components/Footer.svelte';
  import {
    initSmoothScroll,
    gsap,
    ScrollTrigger,
    prefersReduced,
  } from './lib/motion.js';

  let ready = $state(false);
  let progressEl;

  function onPreloaderDone() {
    if (ready) return;
    ready = true;
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }

  onMount(() => {
    initSmoothScroll();
    const reduced = prefersReduced();
    let ctx;

    if (!reduced) {
      ctx = gsap.context(() => {
        // Generic scroll reveals
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          const delay = parseFloat(el.style.getPropertyValue('--d')) || 0;
          gsap.fromTo(
            el,
            { y: 42, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.15,
              delay,
              ease: 'expo.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });

        // Masked line reveals
        gsap.utils.toArray('[data-lines]').forEach((el) => {
          const lines = el.querySelectorAll('.line-mask > span');
          if (!lines.length) return;
          gsap.fromTo(
            lines,
            { yPercent: 112 },
            {
              yPercent: 0,
              duration: 1.2,
              stagger: 0.085,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });

        // Top scroll progress bar
        if (progressEl) {
          gsap.set(progressEl, { scaleX: 0 });
          ScrollTrigger.create({
            start: 0,
            end: () => ScrollTrigger.maxScroll(window),
            onUpdate: (self) => {
              gsap.set(progressEl, { scaleX: self.progress });
            },
          });
        }
      }, document.body);
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh).catch(() => {});
    const t = setTimeout(refresh, 1400);

    return () => {
      clearTimeout(t);
      window.removeEventListener('load', refresh);
      ctx?.revert();
    };
  });
</script>

<Preloader onDone={onPreloaderDone} />

<a class="skip-link" href="#main">Skip to content</a>

<Header {ready} />

<main id="main">
  <Hero {ready} />
  <Approach />
  <Process />
  <Work />
  <Team />
  <Pricing />
  <Faq />
</main>

<Footer />

<div class="scroll-progress" aria-hidden="true">
  <i bind:this={progressEl}></i>
</div>

<div class="grain" aria-hidden="true"></div>
