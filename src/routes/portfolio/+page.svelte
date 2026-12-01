<script lang="ts">
	import { afterNavigate, replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { tick } from 'svelte';
	import { artworks, filters, type Filter } from '#lib/artworks.js';

	let filter = $state<Filter>('All');
	let selection = $state(0);
	let filtered = $state(false);
	let dialog = $state<HTMLDialogElement>();
	let isOpen = $state(false);

	const visible = $derived(artworks.filter((artwork) => filter === 'All' || artwork.tags.includes(filter)));
	const current = $derived(visible[selection]);
	const cardDateFormatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
	const dateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });

	function applyFilter(option: Filter) {
		filter = option;
		filtered = true;
	}

	function filterFromViewer(option: Filter) {
		dialog?.close();
		applyFilter(option);
		document.getElementById(`filter-${option.replaceAll(' ', '-').toLowerCase()}`)?.focus();
	}

	function openArtwork(index: number) {
		selection = index;
		isOpen = true;
		if (dialog && !dialog.open) dialog.showModal();
	}

	async function followLink() {
		await tick();
		const target = window.location.hash.slice(1);
		const artwork = artworks.find((candidate) => candidate.id === target);
		if (!artwork) return;
		if (!visible.includes(artwork)) filter = 'All';
		openArtwork(visible.indexOf(artwork));
	}

	function closeArtwork() {
		isOpen = false;
		if (artworks.some((artwork) => artwork.id === window.location.hash.slice(1))) {
			const url = new URL(window.location.href);
			url.hash = '';
			replaceState(url, page.state);
		}
	}

	afterNavigate(followLink);

	function switchArtwork(offset: number) {
		selection = (selection + offset + visible.length) % visible.length;
	}

	function handleKeys(event: KeyboardEvent) {
		if (!dialog?.open || visible.length < 2) return;
		if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
			event.preventDefault();
			switchArtwork(event.key === 'ArrowLeft' ? -1 : 1);
		}
	}
</script>

<svelte:head>
	<title>Portfolio · l0vpre Studio</title>
	<meta name="description" content="Digital illustrations, character designs, and sketches by l0vpre." />
</svelte:head>

<svelte:window onkeydown={handleKeys} onhashchange={followLink} />

<div class="container">
	<header class="page-hero">
		<div class="page-hero-row">
			<div>
				<span class="kicker">✦ Gallery Archive · Newest First</span>
				<h1 class="page-title">Portfolio</h1>
				<p class="page-subtitle">Browse all works from newest to oldest, or filter by framing, render style, and background type. Click any piece to view full-size.</p>
			</div>
			<a class="btn btn-primary" href="/commissions/">Commission Something Like This ✦</a>
		</div>
		<div class="filter-bar" role="group" aria-label="Filter artworks by category">
			{#each filters as option}
				<button id="filter-{option.replaceAll(' ', '-').toLowerCase()}" class="filter-chip" type="button" class:is-active={filter === option} aria-pressed={filter === option} onclick={() => applyFilter(option)}>{option}</button>
			{/each}
			<span class="filter-count" role="status">{visible.length} {visible.length === 1 ? 'work' : 'works'}</span>
		</div>
	</header>

	<section class="portfolio-masonry" aria-label="Artwork gallery">
		{#key filter}
			{#each visible as artwork, index (artwork.id)}
				<button class="art-card" class:is-filtered={filtered} id={artwork.id} type="button" onclick={() => openArtwork(index)} style:animation-delay={`${Math.min(index * 30, 180)}ms`}>
					<span class="art-card-media" class:sheet={artwork.tags.includes('Character design')}>
						<img src="/art/{artwork.id}-thumb.webp" alt={artwork.alt} loading={index < 6 ? 'eager' : 'lazy'} style:object-position={artwork.position} />
					</span>
					<span class="art-card-meta">
						<span class="art-card-top">
							<span class="art-card-title">{artwork.title}</span>
							<time class="art-card-date" datetime={artwork.date}>{cardDateFormatter.format(new Date(artwork.date))}</time>
						</span>
						<span class="art-card-tags">
							{#each artwork.tags as tag}
								<span class="mini-tag">{tag}</span>
							{/each}
						</span>
					</span>
				</button>
			{/each}
		{/key}
	</section>
</div>

<dialog class="lightbox-dialog" bind:this={dialog} aria-labelledby="artwork-title" onclose={closeArtwork} onclick={(event) => { if (event.target === dialog) dialog?.close(); }}>
	{#if current}
		<div class="lightbox-content">
			<button type="button" class="lightbox-close" aria-label="Close viewer" onclick={() => dialog?.close()}>✕</button>
			<div class="lightbox-media">
				{#if visible.length > 1}
					<button type="button" class="lightbox-nav lightbox-nav--prev" aria-label="Previous artwork" onclick={() => switchArtwork(-1)}>‹</button>
				{/if}
				{#key current.id}
					<a href="/art/{current.id}.webp" target="_blank" rel="noopener" aria-label="Open full-resolution image in a new tab">
						<img src={isOpen ? `/art/${current.id}.webp` : undefined} alt={current.alt} />
					</a>
				{/key}
				{#if visible.length > 1}
					<button type="button" class="lightbox-nav lightbox-nav--next" aria-label="Next artwork" onclick={() => switchArtwork(1)}>›</button>
				{/if}
			</div>
			<div class="lightbox-caption" aria-live="polite">
				<div class="lightbox-title-group">
					<h2 class="lightbox-title" id="artwork-title">{current.title}</h2>
					<time class="lightbox-date" datetime={current.date} title="Date from the supplied artwork file">{dateFormatter.format(new Date(current.date))}</time>
				</div>
				<div class="lightbox-tags" role="group" aria-label="Filter by artwork tag">
					{#each current.tags as tag}
						<button type="button" class="lightbox-tag-btn" onclick={() => filterFromViewer(tag)}>#{tag}</button>
					{/each}
				</div>
			</div>
		</div>
	{/if}
</dialog>

<style>
.page-hero {
  padding: clamp(32px, 4.5vw, 52px) 0 24px;
}

.page-hero-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 18px;
}

.page-title {
  margin: 8px 0 0;
  font-family: var(--font-display);
  font-size: clamp(34px, 4.8vw, 56px);
  line-height: 1.02;
  letter-spacing: -0.03em;
}

.page-subtitle {
  margin: 10px 0 0;
  max-width: 560px;
  color: var(--ink-soft);
  font-size: 15.5px;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-subtle);
}

.filter-chip {
  padding: 8px 16px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border);
  background: var(--bg-card);
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-soft);
  transition: all 0.25s var(--ease-out-expo);
}

.filter-chip:hover {
  border-color: var(--accent);
  color: var(--ink);
  transform: translateY(-1px);
}

.filter-chip.is-active {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--btn-ink);
  box-shadow: 0 8px 20px -8px var(--accent);
}

.filter-count {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--ink-muted);
}

/* Responsive Masonry Gallery (no awkward aspect cropping!) */
.portfolio-masonry {
  columns: 3 320px;
  column-gap: 20px;
  padding: 26px 0 64px;
}

.art-card {
  display: inline-block;
  width: 100%;
  break-inside: avoid;
  scroll-margin-top: calc(var(--nav-h) + 16px);
  margin-bottom: 20px;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--border);
  background: var(--bg-card);
  cursor: pointer;
  text-align: left;
  transition: transform 0.35s var(--ease-out-expo), border-color 0.3s ease, box-shadow 0.35s ease;
}

.art-card.is-filtered {
  animation: cardFadeIn 0.34s var(--ease-out-expo) both;
}

@keyframes cardFadeIn {
  from { opacity: 0; transform: translateY(10px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.art-card:hover {
  transform: translateY(-5px);
  border-color: var(--accent);
  box-shadow: var(--shadow-glow);
}

.art-card-media {
  position: relative;
  overflow: hidden;
  background: var(--bg-card-2);
}

.art-card-media img {
  width: 100%;
  height: auto;
  max-height: 540px;
  object-fit: cover;
  object-position: 50% 18%;
  display: block;
  transition: transform 0.6s var(--ease-out-expo);
}

.art-card:hover .art-card-media img {
  transform: scale(1.035);
}

.art-card-meta {
  padding: 14px 16px 16px;
}

.art-card-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}

.art-card-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--ink);
}

.art-card-date {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-muted);
  white-space: nowrap;
}

.art-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.mini-tag {
  padding: 3px 9px;
  border-radius: var(--radius-pill);
  background: var(--bg-pill);
  border: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--ink-soft);
}

.lightbox-dialog {
  position: fixed;
  inset: 0;
  margin: auto;
  max-width: min(1160px, calc(100% - 2rem));
  max-height: 92dvh;
  width: auto;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #131019;
  color: #f6eef5;
  overscroll-behavior: contain;
  padding: 0;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.72);
  animation: modalPop 0.32s var(--ease-out-expo) forwards;
}

@keyframes modalPop {
  from { opacity: 0; transform: scale(0.95) translateY(8px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

.lightbox-media {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0a080e;
  overflow: hidden;
}

.lightbox-media img {
  max-height: calc(92dvh - 130px);
  max-width: min(1120px, calc(100vw - 2rem));
  display: block;
  width: auto;
  height: auto;
  object-fit: contain;
}

.lightbox-nav {
  position: absolute;
  z-index: 1;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(18, 14, 26, 0.76);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #fff;
  font-size: 20px;
  display: grid;
  place-items: center;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.lightbox-nav:hover {
  background: var(--accent);
  color: var(--btn-ink);
  transform: translateY(-50%) scale(1.06);
}

.lightbox-nav--prev { left: 14px; }
.lightbox-nav--next { right: 14px; }

.lightbox-close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 4;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(18, 14, 26, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  font-size: 18px;
  display: grid;
  place-items: center;
  transition: background-color 0.2s ease;
}

.lightbox-close:hover {
  background: var(--accent);
  color: var(--btn-ink);
}

.lightbox-caption {
  padding: 16px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.lightbox-title-group {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}

.lightbox-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
}

.lightbox-date {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: rgba(246, 238, 245, 0.48);
}

.lightbox-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.lightbox-tag-btn {
  padding: 4px 11px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  font-family: var(--font-mono);
  font-size: 11px;
  color: rgba(246, 238, 245, 0.82);
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.lightbox-tag-btn:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--btn-ink);
}
.lightbox-dialog::backdrop {
  background: rgba(8, 6, 12, .87);
  backdrop-filter: blur(12px);
}
.lightbox-content { position: relative; }
.art-card-media, .art-card-meta { display: block; }
.art-card-media.sheet img { object-fit: contain; object-position: center; }
@media (max-width: 420px) {
  .filter-chip { padding: 7px 12px; }
  .lightbox-caption { padding: 12px 14px; }
  .lightbox-nav { width: 36px; height: 36px; }
}
</style>
