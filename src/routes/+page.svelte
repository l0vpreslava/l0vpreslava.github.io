<script lang="ts">
  import NameSuffix from '#lib/NameSuffix.svelte';
  import { artworks } from '#lib/artworks.js';
  import { getTheme } from '#lib/theme.js';
  import './home.css';

  function parallax(frame: HTMLDivElement) {
    const motion = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || !motion.matches) return;
      const bounds = frame.getBoundingClientRect();
      frame.style.setProperty('--stage-x', `${(.5 - (event.clientX - bounds.left) / bounds.width) * 14}px`);
      frame.style.setProperty('--stage-y', `${(.5 - (event.clientY - bounds.top) / bounds.height) * 8}px`);
    }
    function reset() {
      frame.style.removeProperty('--stage-x');
      frame.style.removeProperty('--stage-y');
    }
    frame.addEventListener('pointermove', move);
    frame.addEventListener('pointerleave', reset);
    return () => {
      frame.removeEventListener('pointermove', move);
      frame.removeEventListener('pointerleave', reset);
    };
  }

  const theme = getTheme();
  const light = $derived(theme.current === 'light');
  const persona = $derived(light ? 'l0vpreslava' : 'l0vpre');
  const selected = ['moonlit', 'daylight', 'valkyrie', 'poolside', 'boardwalk', 'painted-window']
    .map(id => artworks.find(work => work.id === id))
    .filter(work => work !== undefined);
  const collageSlots = ['a', 'b', 'c', 'd', 'e', 'f'];
  const socials = [
    { name: 'Telegram', handle: '@l0vpre', url: 'https://t.me/l0vpre' },
    { name: 'Pixiv', handle: 'l0vpre', url: 'https://www.pixiv.me/l0vpre' },
    { name: 'X / Twitter', handle: '@l0vpreslava', url: 'https://x.com/l0vpreslava' }
  ];
</script>

<svelte:head>
  <title>l0vpre · Digital Illustrator</title>
  <meta name="description" content="Explore anime illustrations and original characters by l0vpre, browse character references, and build an illustration commission." />
  <meta property="og:title" content="l0vpre · Digital Illustrator" />
  <meta property="og:description" content="Anime illustration, original characters, and commissions by l0vpre." />
</svelte:head>

<section class="hero-section" aria-labelledby="artist-name">
  <div class="container">
    <div class="hero-frame" {@attach parallax}>
      <div class="hero-backdrop" aria-hidden="true"></div>
      <div class="hero-lines" aria-hidden="true">
        <svg viewBox="0 0 1280 700" preserveAspectRatio="none" stroke="var(--hero-slash)">
          <path d="M720 0 1280 390 M880 700 1280 210" /><path d="M0 540 540 0" opacity=".5" />
        </svg>
      </div>
      <div class="hero-corner hero-corner--tl">✦ ILLUSTRATION STUDIO</div>
      <div class="hero-corner hero-corner--tr pixel-hearts" aria-hidden="true">♡ ♡ ♡</div>
      <a class="hero-corner hero-corner--bl" href="#about">SCROLL TO EXPLORE ↓</a>

      <div class="hero-copy">
        <span class="kicker">✦ Portfolio &amp; commissions · USD</span>
        <div class="hero-title-lockup">
          <h1 class="hero-logo-title" id="artist-name" aria-label={persona}>
            <span>l0vpre</span><span class="hero-logo-suffix"><NameSuffix /></span><span class="type-caret" aria-hidden="true"></span>
          </h1>
          <span class="hero-role">Digital Illustrator</span>
        </div>
        <p class="hero-tagline">Expressive anime illustrations, bunny girls, and character-driven scenes. From deep violets at midnight to soft pastel skies.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="/commissions/">Build a Commission ✦</a>
          <a class="btn btn-outline" href="/portfolio/">View Full Portfolio</a>
        </div>
        <button class="hero-theme-hint" type="button" onclick={() => theme.set(light ? 'dark' : 'light')}>
          <span>Switch to <strong>{light ? 'Dark Theme' : 'Light Theme'}</strong> to meet <strong>{light ? 'l0vpre' : 'l0vpreslava'}</strong> {light ? '☾' : '☀'}</span>
        </button>
      </div>

      <div class="hero-stage">
        <div class="hero-aura" aria-hidden="true"></div>
        <div class="hero-ring" aria-hidden="true"></div>
        <div class="hero-char-wrap">
          <img class="hero-char hero-char--dark" src="/art/dark-reference-cutout.webp" alt="l0vpre in her black-and-white maid dress with raspberry ribbons" aria-hidden={light} width="385" height="1221" />
          <img class="hero-char hero-char--light" src="/art/light-reference-cutout.webp" alt="l0vpreslava in a pale blue gingham skirt and striped stockings" aria-hidden={!light} width="414" height="1114" />
        </div>
        <a class="hero-char-badge" href={'/characters/#' + persona}>
          <div><span>Featured Persona</span><strong>{persona}</strong></div>
          <b aria-hidden="true">✦</b>
        </a>
      </div>
    </div>
  </div>
</section>

<section class="home-section" id="about" aria-labelledby="about-heading">
  <div class="container about-pass">
    <div class="about-pass-side">
      <div class="about-thumb-frame"><img src="/art/duo-thumb.webp" alt="l0vpre and n0emo together in dark outfits" loading="lazy" /></div>
      <div class="about-pass-id"><span>ID // L0V-2026</span><a href="https://t.me/l0vpre">@L0VPRE</a></div>
    </div>
    <div class="about-pass-body">
      <div>
        <div class="about-pass-top">
          <div><span class="kicker">✦ About the artist</span><h2 class="about-heading" id="about-heading">Cute girls, bunny suits &amp; atmospheric stories.</h2></div>
          <a href="/characters/" class="btn btn-outline">Meet My OCs</a>
        </div>
        <p class="about-bio">Hello! My name is <strong>l0vpre</strong>. I’m a digital illustrator who loves drawing bunny girls and expressive anime characters. I draw everything from outfit sketches to fully painted scenes, paying particular attention to light, fabric, and the little details that make a character feel like herself.</p>
      </div>
      <div class="about-facts">
        <div class="fact-pill"><small>Specialty</small><strong>Anime &amp; Bunny Girls</strong></div>
        <div class="fact-pill"><small>Starting at</small><strong>≈ $15 USD</strong></div>
        <div class="fact-pill"><small>Turnaround</small><strong>1–3 Months</strong></div>
        <div class="fact-pill"><small>Loyalty perk</small><strong>10% Off for Regulars</strong></div>
      </div>
      <div class="about-footer-row">
        <div class="social-links">
          {#each socials as social}
            <a class="social-pill" href={social.url}>{social.name}<span>{social.handle}</span></a>
          {/each}
        </div>
        <div class="barcode-stamp" aria-hidden="true"><div class="barcode-bars"></div>L0VPRE.ART</div>
      </div>
    </div>
  </div>
</section>

<section class="home-section gallery-teaser" aria-labelledby="selected-heading">
  <div class="container">
    <div class="section-head">
      <div><span class="kicker">✦ Selected works</span><h2 class="section-title" id="selected-heading">A Glimpse Into the Gallery</h2></div>
      <a class="btn btn-outline" href="/portfolio/">See All {artworks.length} Artworks</a>
    </div>
    <div class="collage-shell">
      <div class="art-rail" aria-hidden="true"><span>ART ✦ ART ✦ ART ✦ ART ✦ ART ✦ ART</span></div>
      <div class="collage-grid">
        {#each selected as work, i}
          <a class={'collage-item collage-item--' + collageSlots[i]} href={'/portfolio/#' + work.id} aria-label={'View ' + work.title}>
            <img src={'/art/' + work.id + '-thumb.webp'} alt={work.alt} loading="lazy" style:object-position={work.position} />
            <div class="collage-overlay"><strong>{work.title}</strong><span>{work.date.slice(0, 4)}</span></div>
          </a>
        {/each}
      </div>
    </div>
    <div class="home-cta-banner">
      <div><span class="kicker">✦ Ready to commission?</span><h3>Have a character or scene in mind?</h3>
        <p>Pick a framing, background, and extras, then copy your order and send it to me on Telegram.</p></div>
      <div class="cta-group"><a class="btn btn-primary" href="/commissions/">Open Commission Builder ✦</a><a class="btn btn-outline" href="/portfolio/">Full Portfolio</a></div>
    </div>
  </div>
</section>
