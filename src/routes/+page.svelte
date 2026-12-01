<script lang="ts">
  import NameSuffix from '#lib/NameSuffix.svelte';
  import { artworks } from '#lib/artworks.js';
  import { getTheme } from '#lib/theme.js';
  import './home.css';

  const theme = getTheme();
  const light = $derived(theme.current === 'light');
  const persona = $derived(light ? 'l0vpreslava' : 'l0vpre');
  const featured = artworks.find(work => work.id === 'painted-window')!;
  const selected = ['daylight', 'ribbons', 'boardwalk']
    .map(id => artworks.find(work => work.id === id))
    .filter(work => work !== undefined);
</script>

<svelte:head>
  <title>l0vpre · Digital Illustrator</title>
  <meta name="description" content="Explore anime illustrations and original characters by l0vpre, browse character references, and build an illustration commission." />
  <meta property="og:title" content="l0vpre · Digital Illustrator" />
  <meta property="og:description" content="Anime illustration, original characters, and commissions by l0vpre." />
</svelte:head>

<section class="hero-section" aria-labelledby="artist-name">
  <div class="container hero-layout">
    <div class="hero-copy">
      <p class="home-eyebrow">Digital illustrator</p>
      <h1 class="hero-title" id="artist-name" aria-label={persona} aria-describedby="commission-status">
        <span class="hero-nickname"><span>l0vpre</span><NameSuffix /></span>
        <span class="commission-dot" aria-hidden="true"></span>
      </h1>
      <p class="commission-status" id="commission-status">Commissions open</p>
      <p class="hero-tagline">Anime characters in soft light and richly painted worlds.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/commissions/">Build a Commission <span aria-hidden="true">↗</span></a>
        <a class="btn btn-outline" href="/portfolio/">View Portfolio</a>
      </div>
    </div>

    <div class="hero-portrait">
      {#if light}
        <img src="/images/l0vpreslava-sketch.webp" width="1200" height="800" alt="Sketch of l0vpreslava sitting in a blue gingham skirt, her braid resting on her shoulder" fetchpriority="high" />
      {:else}
        <img src="/images/eran-sketch.webp" width="1200" height="910" alt="Sketch of l0vpre looking over her shoulder in her ruffled maid dress" fetchpriority="high" />
      {/if}
    </div>
  </div>
</section>

<section class="home-section gallery-teaser" aria-labelledby="selected-heading">
  <div class="container">
    <div class="home-section-header">
      <h2 class="home-heading" id="selected-heading">Selected works</h2>
      <a class="home-link" href="/portfolio/">Full portfolio <span aria-hidden="true">↗</span></a>
    </div>
    <div class="home-works">
      {#each selected as work}
        <a class="home-work" href={'/portfolio/#' + work.id}>
          <div class="home-work-image">
            <img src={'/art/' + work.id + '-thumb.webp'} alt={work.alt} loading="lazy" style:object-position={work.position} />
          </div>
          <div class="home-work-caption"><span>{work.title}</span><span aria-hidden="true">↗</span></div>
        </a>
      {/each}
    </div>
  </div>
</section>

<section class="home-section home-about" id="about" aria-labelledby="about-heading">
  <div class="container about-layout">
    <a class="about-art" href={'/portfolio/#' + featured.id}>
      <img
        src="/art/painted-window.webp"
        srcset="/art/painted-window-thumb.webp 760w, /art/painted-window.webp 2048w"
        sizes="(max-width: 760px) calc(100vw - 54px), (max-width: 1290px) 44vw, 560px"
        alt={featured.alt}
        width="2048"
        height="2048"
        loading="lazy"
      />
      <div class="about-caption"><span>{featured.title}</span><span aria-hidden="true">↗</span></div>
    </a>
    <div class="about-copy">
      <h2 class="home-heading" id="about-heading">About me</h2>
      <p>Hi, I’m <strong>{persona}</strong>. I’m a digital illustrator drawing original characters, fan art, and commissions. My favourite part is figuring out the little things: a ribbon, a pose, the way the light catches someone’s hair.</p>
      <a class="home-link" href="/characters/">Meet my original characters <span aria-hidden="true">↗</span></a>
    </div>
  </div>
</section>
