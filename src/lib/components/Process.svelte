<script>
  import { onMount, tick } from 'svelte';
  import { ScrollTrigger } from '../motion.js';
  import ProcessDesktop from './ProcessDesktop.svelte';
  import ProcessMobile from './ProcessMobile.svelte';

  // Same phone breakpoint the scroll stage already used for its mobile layout.
  const MOBILE_QUERY = '(max-width: 640px)';

  const isPhone = () =>
    typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches;

  let mobile = $state(isPhone());

  onMount(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    let disposed = false;

    mobile = mql.matches;

    const onChange = async () => {
      if (disposed || mql.matches === mobile) return;
      mobile = mql.matches;
      // Let the stage mount/unmount settle, then re-measure every scroll trigger
      // because the section height changes between the 360vh stage and the collapse list.
      await tick();
      if (!disposed) ScrollTrigger.refresh();
    };

    mql.addEventListener('change', onChange);

    return () => {
      disposed = true;
      mql.removeEventListener('change', onChange);
    };
  });
</script>

{#if mobile}
  <ProcessMobile />
{:else}
  <ProcessDesktop />
{/if}
