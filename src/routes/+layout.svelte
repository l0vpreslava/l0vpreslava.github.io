<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { afterNavigate } from '$app/navigation';
  import { provideTheme } from '#lib/theme.js';
  import NameSuffix from '#lib/NameSuffix.svelte';
  import '#lib/fonts.css';
  import '../app.css';

  let { children } = $props();
  let current = $state<'dark' | 'light'>('dark');
  let menu: HTMLDetailsElement;
  const navigation = [
    ['/', 'Home'], ['/portfolio/', 'Portfolio'], ['/commissions/', 'Commissions'], ['/characters/', 'OCs']
  ];
  function setTheme(theme: 'dark' | 'light') {
    current = theme;
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('l0vpre-theme', theme); } catch {}
  }
  provideTheme({ get current() { return current; }, set: setTheme });
  onMount(() => { current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'; });
  afterNavigate(() => { if (menu) menu.open = false; });

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key === 'Escape' && menu?.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  }
</script>

<svelte:head>
  <meta property="og:site_name" content="l0vpre · Digital illustrator" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://l0vpreslava.github.io/art/painted-window-thumb.webp" />
</svelte:head>

<svelte:window onkeydown={closeOnEscape} />
{#snippet navigationLinks()}
  {#each navigation as [url, label]}
    <a href={url} class="nav-btn" class:is-active={page.url.pathname === url} aria-current={page.url.pathname === url ? 'page' : undefined}>{label}</a>
  {/each}
{/snippet}
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container header-inner">
    <a href="/" class="brand-mark" aria-label="Artist home"><span>l0vpre<NameSuffix /></span><span class="brand-dot" aria-hidden="true">✦</span></a>

    <nav class="site-nav" aria-label="Primary navigation">{@render navigationLinks()}</nav>

    <div class="header-right">
      <button type="button" class="theme-toggle" aria-label="Light theme" aria-pressed={current === 'light'} title={current === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} onclick={() => setTheme(current === 'dark' ? 'light' : 'dark')}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          {#if current === 'dark'}
            <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z" />
          {:else}
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" />
          {/if}
        </svg>
      </button>
      <details class="mobile-menu" bind:this={menu}>
        <summary class="mobile-menu-btn" aria-label="Navigation menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </summary>
        <nav class="mobile-nav" aria-label="Mobile navigation">{@render navigationLinks()}</nav>
      </details>
    </div>
  </div>
</header>

<main id="main" class="site-main" tabindex="-1">{@render children()}</main>

<footer class="site-footer">
  <div class="container footer-inner">
    <div>© 2026 <strong>l0vpre</strong> · Digital Illustrator</div>
    <div class="footer-links">
      <a href="https://t.me/l0vpre">Telegram @l0vpre</a>
      <a href="https://www.pixiv.me/l0vpre">Pixiv</a>
      <a href="https://x.com/l0vpreslava">X @l0vpreslava</a>
    </div>
  </div>
</footer>
