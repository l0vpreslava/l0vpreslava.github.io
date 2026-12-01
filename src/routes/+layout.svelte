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
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  }
</script>

<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;family=Syne:wght@700;800&amp;display=swap" />
  <meta property="og:site_name" content="l0vpre · Digital illustrator" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://l0vpreslava.github.io/images/nocturne.webp" />
</svelte:head>

<svelte:window onkeydown={closeOnEscape} />
{#snippet navigationLinks()}
  {#each navigation as [url, label]}
    <a href={url} class="nav-btn" class:is-active={page.url.pathname === url} aria-current={page.url.pathname === url ? 'page' : undefined}>{label}</a>
  {/each}
{/snippet}
<a class="skip" href="#main">Skip to content</a>
<div class="ambient-bg" aria-hidden="true"></div>
<header class="site-header">
  <div class="container header-inner">
    <div class="header-left">
      <button type="button" class="theme-toggle" aria-label="Light theme" aria-pressed={current === 'light'} title="Switch theme and persona" onclick={() => setTheme(current === 'dark' ? 'light' : 'dark')}>
        <span class="theme-toggle-orb" aria-hidden="true">{current === 'dark' ? '☾' : '☀'}</span>
        <span class="theme-toggle-label">{current === 'dark' ? 'l0vpre' : 'l0vpreslava'}</span>
      </button>
      <a href="/" class="brand-mark" aria-label="Artist home"><span>l0vpre<NameSuffix /></span><span class="brand-dot" aria-hidden="true">✦</span></a>
    </div>

    <nav class="site-nav" aria-label="Primary navigation">{@render navigationLinks()}</nav>

    <div class="header-right">
      <a href="/commissions/" class="status-chip"><span aria-hidden="true">✦</span>Commission info</a>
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
