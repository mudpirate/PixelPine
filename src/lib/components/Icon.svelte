<script>
  let { name, size = 20 } = $props();
</script>

<svg
  viewBox="0 0 24 24"
  width={size}
  height={size}
  aria-hidden="true"
  focusable="false"
  class="icon"
>
  {#if name === 'chat'}
    <path
      fill="currentColor"
      d="M17 2H7C4.24 2 2 4.23 2 6.98v6.98c0 2.75 2.24 4.98 5 4.98h1.5c.27 0 .63.18.8.4l1.5 1.99c.66.88 1.74.88 2.4 0l1.5-1.99c.19-.25.49-.4.8-.4H17c2.76 0 5-2.23 5-4.98V6.98C22 4.23 19.76 2 17 2ZM8 12c-.56 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.44 1-1 1Zm4 0c-.56 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.44 1-1 1Zm4 0c-.56 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.44 1-1 1Z"
    />
  {:else if name === 'sound-on'}
    <path
      fill="currentColor"
      d="M18 16.75a.74.74 0 0 1-.45-.15.75.75 0 0 1-.15-1.05c1.57-2.09 1.57-4.99 0-7.1a.75.75 0 1 1 1.2-.9c1.96 2.62 1.96 6.28 0 8.9a.76.76 0 0 1-.6.3Zm1.83 2.5a.75.75 0 0 1-.45-1.35c2.67-3.56 2.67-8.54 0-12.1a.75.75 0 1 1 1.2-.9c3.07 4.09 3.07 9.81 0 13.9a.75.75 0 0 1-.6.3l-.15.15Zm-5.81-15.47c-1.12-.62-2.55-.46-4.01.45L7.09 6.06a1.4 1.4 0 0 1-.66.19H5c-2.42 0-3.75 1.33-3.75 3.75v4c0 2.42 1.33 3.75 3.75 3.75h.5c.23 0 .46.07.66.19l2.92 1.83c.88.55 1.74.82 2.54.82.52 0 1.02-.12 1.47-.37 1.11-.62 1.73-1.91 1.73-3.63V7.41c0-1.72-.62-3.01-1.73-3.63h-.09Z"
    />
  {:else if name === 'sound-off'}
    <path
      fill="currentColor"
      d="M18 16.75a.76.76 0 0 1-.6-.3.75.75 0 0 1 .15-1.05c1.26-1.02 1.62-2.68.57-3.99a.75.75 0 0 1 1.2-.9c1.53 2.04 1.1 4.66-.87 6.09a.74.74 0 0 1-.45.15Zm1.83 2.5a.75.75 0 0 1-.6-1.2c2.04-2.6 2.17-5.62.63-8.16a.75.75 0 1 1 1.28-.78c1.81 2.97 1.64 6.58-.75 9.69a.75.75 0 0 1-.6.3l.04.15Zm-5.79-6.29c.63-.63 1.71-.18 1.71.71v2.93c0 1.72-.62 3.01-1.73 3.63-.45.25-.95.37-1.47.37-.8 0-1.66-.27-2.54-.82l-.64-.4c-.54-.34-.63-1.1-.18-1.55l4.85-4.87Zm7.73-10.73a.75.75 0 0 1 0 1.06l-18 18a.75.75 0 0 1-1.06-1.06l18-18a.75.75 0 0 1 1.06 0ZM14 15.02c.07-1.6-.53-2.8-1.59-3.39-1.12-.62-2.55-.46-4.01.45l-2.91 1.82a1.4 1.4 0 0 1-.66.19H4.5c-2.42 0-3.75 1.33-3.75 3.75v4c0 2.42 1.33 3.75 3.75 3.75h.66c.23 0 .46.07.66.19l2.92 1.83c.88.55 1.74.82 2.54.82.52 0 1.02-.12 1.47-.37 1.11-.62 1.73-1.91 1.73-3.63v-4.4l-1.48 1.48v-1.06Z"
    />
  {:else if name === 'user'}
    <path
      fill="currentColor"
      d="M12 2C9.38 2 7.25 4.13 7.25 6.75S9.26 11.4 11.88 11.49c.08-.01.16-.01.24 0 2.56-.09 4.57-2.17 4.58-4.74C16.75 4.13 14.62 2 12 2Zm5.08 12.15c-2.79-1.86-7.34-1.86-10.15 0C5.66 15 4.96 16.15 4.96 17.38s.7 2.37 1.96 3.21c1.4.94 3.24 1.41 5.08 1.41s3.68-.47 5.08-1.41c1.26-.85 1.96-1.99 1.96-3.23-.01-1.23-.7-2.37-1.96-3.21Z"
    />
  {:else if name === 'menu'}
    <path
      fill="currentColor"
      d="M17.54 8.81a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92Zm-11.08 0a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92Zm11.08 12.3a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92Zm-11.08 0a2.96 2.96 0 1 0 0-5.92 2.96 2.96 0 0 0 0 5.92Z"
    />
  {:else if name === 'close'}
    <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
  {:else if name === 'arrow-right'}
    <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4.5 12h14M12.5 6l6 6-6 6" />
  {:else if name === 'arrow-down'}
    <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v14M6 12.5l6 6 6-6" />
  {:else if name === 'arrow-up'}
    <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 19.5v-14M6 11.5l6-6 6 6" />
  {:else if name === 'chevron-down'}
    <path fill="currentColor" d="M6.2 8.6a1 1 0 0 1 1.4 0L12 13l4.4-4.4a1 1 0 1 1 1.4 1.4l-5.1 5.1a1 1 0 0 1-1.4 0L6.2 10a1 1 0 0 1 0-1.4Z" />
  {:else if name === 'check'}
    <path fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.6l4.6 4.6L19.5 6.8" />
  {:else if name === 'plus'}
    <path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M12 5v14M5 12h14" />
  {:else if name === 'minus'}
    <path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M5 12h14" />
  {:else if name === 'spark'}
    <path
      fill="currentColor"
      d="M12 1.8c.48 0 .9.3 1.06.75l1.36 3.82a3.6 3.6 0 0 0 2.16 2.16l3.82 1.36a1.12 1.12 0 0 1 0 2.12l-3.82 1.36a3.6 3.6 0 0 0-2.16 2.16l-1.36 3.82a1.12 1.12 0 0 1-2.12 0l-1.36-3.82a3.6 3.6 0 0 0-2.16-2.16l-3.82-1.36a1.12 1.12 0 0 1 0-2.12l3.82-1.36a3.6 3.6 0 0 0 2.16-2.16l1.36-3.82A1.12 1.12 0 0 1 12 1.8Z"
    />
  {:else if name === 'globe'}
    <path
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-18c-3 2.4-3 15.6 0 18m0-18c3 2.4 3 15.6 0 18M3.5 9h17M3.5 15h17"
    />
  {:else if name === 'mail'}
    <path
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linejoin="round"
      d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6"
    />
  {:else if name === 'lock'}
    <path
      fill="currentColor"
      d="M12 2a5 5 0 0 0-5 5v3H6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z"
    />
  {:else if name === 'calendar'}
    <path
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      d="M4 7.5h16v12H4zM4 11.5h16M8 4.5v4M16 4.5v4"
    />
  {/if}
</svg>

<style>
  .icon {
    flex: none;
  }
</style>
