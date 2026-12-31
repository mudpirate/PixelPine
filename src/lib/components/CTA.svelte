<script>
  import Icon from './Icon.svelte';
  import { ambient } from '../audio.js';

  let {
    variant = 'ghost',
    label = 'Start a project',
    sub = '',
    icon = 'arrow-right',
    size = '',
    href = '',
    newTab = false,
    onclick = null,
    class: cls = '',
    ariaLabel = '',
  } = $props();

  function handle(e) {
    ambient.blip(variant === 'primary' ? 640 : 480);
    onclick?.(e);
  }
</script>

{#if href}
  <a
    class="btn btn-{variant} {size === 'lg' ? 'btn-lg' : ''} {size === 'sm' ? 'btn-sm' : ''} {cls}"
    {href}
    target={newTab ? '_blank' : undefined}
    rel={newTab ? 'noopener noreferrer' : undefined}
    aria-label={ariaLabel || undefined}
    onclick={handle}
  >
    <span class="btn-disc"><Icon name={icon} size={18} /></span>
    <span class="btn-label">
      <span>{label}</span>
      {#if sub}<span class="btn-sub">{sub}</span>{/if}
    </span>
  </a>
{:else}
  <button
    type="button"
    class="btn btn-{variant} {size === 'lg' ? 'btn-lg' : ''} {size === 'sm' ? 'btn-sm' : ''} {cls}"
    aria-label={ariaLabel || undefined}
    onclick={handle}
  >
    <span class="btn-disc"><Icon name={icon} size={18} /></span>
    <span class="btn-label">
      <span>{label}</span>
      {#if sub}<span class="btn-sub">{sub}</span>{/if}
    </span>
  </button>
{/if}
