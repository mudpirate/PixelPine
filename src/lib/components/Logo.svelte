<script>
  let { height = 34, class: className = '' } = $props();
</script>

<span class="logo-lockup {className}" style="--lh:{height}px" role="img" aria-label="Pixel Pine">
  <svg class="logo-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <path
      d="M16 2 L19.5 7 H17.8 L21.5 12.5 H19.8 L24.5 19 H18.2 V26 H20.5 V29 H11.5 V26 H13.8 V19 H7.5 L12.2 12.5 H10.5 L14.2 7 H12.5 Z"
    />
  </svg>
  <span class="logo-text">Pixel Pine</span>
</span>

<style>
  .logo-lockup {
    display: inline-flex;
    align-items: center;
    gap: calc(var(--lh) * 0.34);
    height: var(--lh);
    color: inherit;
    line-height: 1;
    user-select: none;
  }

  .logo-mark {
    display: block;
    flex: none;
    height: var(--lh);
    width: auto;
    fill: currentColor;
  }

  .logo-text {
    font-size: calc(var(--lh) * 0.62);
    font-weight: 600;
    letter-spacing: -0.035em;
    white-space: nowrap;
  }
</style>
