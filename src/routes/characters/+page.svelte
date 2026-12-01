<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { fly } from 'svelte/transition';
	import { characters } from '#lib/characters.js';
	import { getTheme } from '#lib/theme.js';

	const theme = getTheme();
	let selection = $state('');
	let copiedColor = $state('');
	let reducedMotion = $state(true);
	let heading = $state<HTMLHeadingElement>();
	let lastSelection = '';

	const active = $derived(characters.find((character) => character.id === selection));
	const other = $derived(characters.find((character) => character.id !== selection));
	const isDay = $derived(active?.id === 'l0vpreslava');

	async function copyColor(hex: string) {
		try {
			await navigator.clipboard.writeText(hex);
			copiedColor = hex;
		} catch {
			copiedColor = '';
		}
	}

	onMount(() => {
		const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
		const updateMotion = () => (reducedMotion = motion.matches);
		updateMotion();
		motion.addEventListener('change', updateMotion);
		selection = window.location.hash.slice(1);
		return () => motion.removeEventListener('change', updateMotion);
	});

	async function handleHashChange() {
		const next = window.location.hash.slice(1);
		if (next === selection) return;
		lastSelection = active?.id ?? lastSelection;
		selection = next;
		copiedColor = '';
		await tick();
		if (active) {
			heading?.focus({ preventScroll: true });
			window.scrollTo(0, 0);
		} else if (lastSelection) {
			document.getElementById(lastSelection)?.focus({ preventScroll: true });
		}
	}
</script>

<svelte:head>
	<title>{active?.id ?? 'Characters'} · l0vpre Studio</title>
	<meta name="description" content="Explore l0vpre and l0vpreslava, with original artwork and downloadable character references." />
</svelte:head>

<svelte:window onhashchange={handleHashChange} />

<div class="container">
	<section class="characters" id="characters">
		{#if active && other}
			{#key active.id}
				<div class="dossier-screen" in:fly={{ x: reducedMotion ? 0 : isDay ? 58 : -58, duration: reducedMotion ? 0 : 360 }}>
					<div class="dossier-topbar">
						<a class="btn btn-outline" href="#characters">← Back to Character Select</a>
						<div class="dossier-topbar-right">
							<button class="btn btn-ghost" type="button" onclick={() => theme.set(isDay ? 'light' : 'dark')}>Apply {active.id} Theme ({isDay ? '☀ Light' : '☾ Dark'})</button>
							<a class="btn btn-primary" href="#{other.id}">Switch to {other.id} ⇄</a>
						</div>
					</div>

					<section class="dossier-shell" data-char={active.id} aria-labelledby="dossier-name">
						<div class="dossier-ribbon"></div>
						<div class="dossier-main">
							<div class="dossier-stage">
								<span class="dossier-stage-tag">UNIT // {isDay ? '02' : '01'}</span>
								<img class="dossier-stage-art" src="/art/{active.references[0].id}-cutout.webp" alt={active.alt} />
							</div>
							<div class="dossier-info">
								<div class="dossier-header-row">
									<div>
										<span class="kicker dossier-kicker">Character Dossier // {isDay ? '02' : '01'}</span>
										<h1 class="dossier-name" id="dossier-name" bind:this={heading} tabindex="-1">{active.id}</h1>
										<p class="dossier-subtitle">{isDay ? 'Sky Porcelain · Pastel Street' : 'Velvet Dusk · Gothic Maid'}</p>
									</div>
									<div class="dossier-seal" aria-hidden="true">{active.symbol}</div>
								</div>
								<p class="dossier-bio">{active.description}</p>
								<div class="palette-row" role="group" aria-label="Color palette">
									{#each active.palette as color}
										<button class="swatch-pill" type="button" onclick={() => copyColor(color.hex)} title="Copy {color.hex}">
											<span class="swatch-dot" style:background={color.hex}></span>
											<span>{color.name} · {color.hex}</span>
										</button>
									{/each}
								</div>
								{#if copiedColor}<p class="dossier-bio copy-status" role="status">Copied {copiedColor}</p>{/if}
								<dl class="dossier-grid">
									{#each active.details as detail, index}
										<div class="dossier-box" class:dossier-box--wide={index === active.details.length - 1}>
											<dt>{detail.label}</dt>
											<dd>{detail.value}</dd>
										</div>
									{/each}
								</dl>
							</div>
						</div>
					</section>

					<section class="dossier-refs" aria-labelledby="reference-title">
						<div class="section-head refs-head">
							<div>
								<span class="kicker">Reference Sheets &amp; Downloads</span>
								<h2 class="section-title" id="reference-title">{active.id} Reference Gallery</h2>
							</div>
							<span class="refs-hint">Click a sheet to inspect it full-size or download the original.</span>
						</div>
						<div class="refs-grid">
							{#each active.references as reference}
								<article class="ref-card">
									<a class="ref-thumb" href="/references/{reference.id}.jpg" target="_blank" rel="noopener" aria-label="View {reference.title} in a new tab">
										<img src="/art/{reference.id}-thumb.webp" alt="{active.id} · {reference.title}" loading="lazy" />
									</a>
									<div class="ref-body">
										<div>
											<strong>{reference.title}</strong>
											<small>{reference.size} · JPG</small>
										</div>
										<div class="ref-actions">
											<a class="btn btn-outline" href="/references/{reference.id}.jpg" target="_blank" rel="noopener">Inspect</a>
											<a class="btn btn-primary" href="/references/{reference.id}.jpg" download="{active.id}-{reference.id}.jpg">Download ↓</a>
										</div>
									</div>
								</article>
							{/each}
						</div>
					</section>
				</div>
			{/key}
		{:else}
			<header class="page-hero">
				<span class="kicker">✦ Original Characters · 02 Personas</span>
				<h1 class="page-title">Select a Character</h1>
				<p class="page-subtitle">Hover to preview each persona and click to slide into her full character dossier, color palette, and downloadable reference sheets.</p>
			</header>
			<div class="oc-select-grid">
				{#each characters as character, index}
					{@const day = character.id === 'l0vpreslava'}
					<a id={character.id} class="oc-gacha-card oc-gacha-card--{character.id}" href="#{character.id}">
						<div class="oc-gacha-bg" aria-hidden="true">
							<svg class="oc-gacha-pattern" viewBox="0 0 600 540" preserveAspectRatio="none">
								{#if day}
									<path d="M0 120 600 440M0 210 540 540" stroke="#4a88e4" stroke-opacity=".32" fill="none" />
									<circle cx="300" cy="240" r="185" fill="none" stroke="#4a88e4" stroke-opacity=".22" stroke-dasharray="5 9" />
								{:else}
									<path d="M0 420 600 80M40 540 600 190" stroke="#e94396" stroke-opacity=".32" fill="none" />
									<circle cx="300" cy="240" r="185" fill="none" stroke="#e94396" stroke-opacity=".24" stroke-dasharray="6 8" />
								{/if}
							</svg>
							<div class="oc-gacha-watermark">{day ? 'slava' : character.id}</div>
						</div>
						<div class="oc-ornaments" aria-hidden="true">
							<span class="oc-orn oc-orn--1">{day ? '✦' : '♡'}</span>
							<span class="oc-orn oc-orn--2">{day ? '⋆' : '✦'}</span>
							<span class="oc-orn oc-orn--3">✧</span>
						</div>
						<img class="oc-gacha-figure" src="/art/{character.references[0].id}-cutout.webp" alt="" />
						<div class="oc-gacha-info">
							<div>
								<span class="oc-gacha-num">0{index + 1} // {day ? 'Light' : 'Dark'} Persona</span>
								<h2 class="oc-gacha-name">{character.id}</h2>
								<p class="oc-gacha-role">{day ? 'Sky Porcelain · Pastel Street' : 'Velvet Dusk · Gothic Maid'}</p>
							</div>
							<span class="oc-gacha-cta">DOSSIER →</span>
						</div>
					</a>
				{/each}
			</div>
		{/if}
	</section>
</div>

<style>
.page-hero {
  padding: clamp(32px, 4.5vw, 52px) 0 8px;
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

/* Gacha Selection Cards */
.oc-select-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(24px, 3.5vw, 42px);
  margin-top: 44px;
  padding-top: 26px;
}

.oc-gacha-card {
  position: relative;
  display: block;
  height: 540px;
  border-radius: var(--radius-lg);
  cursor: pointer;
  text-align: left;
  overflow: visible;
  transition: transform 0.42s var(--ease-out-expo);
}

.oc-gacha-card:hover {
  transform: translateY(-6px);
}

.oc-gacha-bg {
  position: absolute;
  inset: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1.5px solid var(--oc-border);
  background: var(--oc-bg);
  box-shadow: var(--shadow-card);
  transition: border-color 0.35s ease, box-shadow 0.4s ease;
}

.oc-gacha-card:hover .oc-gacha-bg {
  border-color: var(--oc-accent);
  box-shadow: 0 28px 60px -18px var(--oc-glow);
}

/* Character-specific palettes inside Gacha Cards (independent of active site theme!) */
.oc-gacha-card--l0vpre {
  --oc-bg: linear-gradient(155deg, #1b1224 0%, #100b16 58%, #261224 100%);
  --oc-accent: #e94396;
  --oc-accent-2: #a864e0;
  --oc-border: rgba(233, 67, 150, 0.34);
  --oc-glow: rgba(233, 67, 150, 0.45);
  --oc-ink: #faf0f7;
  --oc-muted: #c2aac8;
}

.oc-gacha-card--l0vpreslava {
  --oc-bg: linear-gradient(155deg, #ffffff 0%, #e7f2ff 58%, #d6e9ff 100%);
  --oc-accent: #4a88e4;
  --oc-accent-2: #8ec0fa;
  --oc-border: rgba(74, 136, 228, 0.34);
  --oc-glow: rgba(74, 136, 228, 0.35);
  --oc-ink: #1a273c;
  --oc-muted: #556c8f;
}

.oc-gacha-pattern {
  position: absolute;
  inset: 0;
  opacity: 0.45;
  width: 100%;
  height: 100%;
  pointer-events: none;
  transition: transform 0.6s var(--ease-out-expo), opacity 0.4s ease;
}

.oc-gacha-card:hover .oc-gacha-pattern {
  opacity: 0.78;
  transform: scale(1.05);
}

.oc-gacha-watermark {
  position: absolute;
  top: 24px;
  left: 24px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(48px, 6vw, 76px);
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--oc-accent);
  opacity: 0.11;
  user-select: none;
  pointer-events: none;
  transition: transform 0.55s var(--ease-out-expo), opacity 0.4s ease;
}

.oc-gacha-card:hover .oc-gacha-watermark {
  opacity: 0.2;
  transform: translateX(8px);
}

/* Floating character ornaments that awaken on hover */
.oc-ornaments {
  position: absolute;
  inset: -16px;
  pointer-events: none;
  z-index: 4;
}

.oc-orn {
  position: absolute;
  color: var(--oc-accent);
  opacity: 0.35;
  transition: transform 0.55s var(--ease-spring), opacity 0.4s ease;
}

.oc-gacha-card:hover .oc-orn { opacity: 0.95; }
.oc-orn--1 { top: 24px; right: 28px; font-size: 20px; }
.oc-orn--2 { top: 44%; left: 26px; font-size: 15px; color: var(--oc-accent-2); }
.oc-orn--3 { bottom: 130px; right: 34px; font-size: 17px; }

.oc-gacha-card:hover .oc-orn--1 { transform: translate(6px, -12px) rotate(14deg); }
.oc-gacha-card:hover .oc-orn--2 { transform: translate(-8px, -10px) rotate(-12deg); }
.oc-gacha-card:hover .oc-orn--3 { transform: translate(10px, 6px) scale(1.2); }

/* Character Cutout breaking past the card boundary! */
.oc-gacha-figure {
  position: absolute;
  left: 50%;
  bottom: 0;
  height: 103%;
  width: auto;
  max-width: none;
  transform: translateX(-50%) translateY(0) scale(1);
  transform-origin: bottom center;
  z-index: 3;
  pointer-events: none;
  filter: drop-shadow(0 18px 28px rgba(0, 0, 0, 0.32));
  transition: transform 0.52s var(--ease-spring), filter 0.4s ease;
}

.oc-gacha-card:hover .oc-gacha-figure {
  transform: translateX(-50%) translateY(-28px) scale(1.065);
  filter: drop-shadow(0 28px 34px rgba(0, 0, 0, 0.38)) drop-shadow(0 0 24px var(--oc-glow));
}

.oc-gacha-info {
  position: absolute;
  inset: auto 18px 18px 18px;
  z-index: 5;
  padding: 18px 20px;
  border-radius: var(--radius-md);
  background: rgba(16, 12, 22, 0.74);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--oc-border);
  color: var(--oc-ink);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  transition: transform 0.38s var(--ease-out-expo), border-color 0.3s ease;
}

.oc-gacha-card--l0vpreslava .oc-gacha-info {
  background: rgba(255, 255, 255, 0.84);
}

.oc-gacha-card:hover .oc-gacha-info {
  border-color: var(--oc-accent);
  transform: translateY(-2px);
}

.oc-gacha-num {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--oc-accent);
  text-transform: uppercase;
}

.oc-gacha-name {
  margin: 2px 0 3px;
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 800;
  line-height: 1.05;
  color: var(--oc-ink);
}

.oc-gacha-role {
  margin: 0;
  font-size: 13px;
  color: var(--oc-muted);
}

.oc-gacha-cta {
  flex-shrink: 0;
  padding: 9px 15px;
  border-radius: var(--radius-pill);
  background: var(--oc-accent);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  transition: transform 0.25s ease;
}

.oc-gacha-card:hover .oc-gacha-cta {
  transform: translateX(3px);
}

/* ---------- OC Dossier View ---------- */
.dossier-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 22px;
}

.dossier-topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.dossier-shell {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1.5px solid var(--dos-border);
  background: var(--dos-bg);
  color: var(--dos-ink);
  box-shadow: var(--shadow-card);
}

/* Character-specific dossier decoration palettes */
.dossier-shell[data-char="l0vpre"] {
  --dos-bg: linear-gradient(150deg, #17101f 0%, #100b16 60%, #1f1120 100%);
  --dos-surface: rgba(30, 21, 39, 0.82);
  --dos-accent: #eb3e95;
  --dos-accent-2: #a864e0;
  --dos-border: rgba(235, 62, 149, 0.34);
  --dos-ink: #faf0f7;
  --dos-soft: #cbb8d2;
  --dos-muted: #937d9d;
}

.dossier-shell[data-char="l0vpreslava"] {
  --dos-bg: linear-gradient(150deg, #ffffff 0%, #edf5ff 58%, #dfeeff 100%);
  --dos-surface: rgba(255, 255, 255, 0.86);
  --dos-accent: #4787e5;
  --dos-accent-2: #8bc0fa;
  --dos-border: rgba(71, 135, 229, 0.34);
  --dos-ink: #1a273c;
  --dos-soft: #485e7f;
  --dos-muted: #768dab;
}

/* Top decorative ribbon strip tailored to each OC */
.dossier-ribbon {
  height: 12px;
  width: 100%;
}

.dossier-shell[data-char="l0vpre"] .dossier-ribbon {
  background: repeating-linear-gradient(
    -45deg,
    #eb3e95 0 12px,
    #1b1224 12px 24px,
    #a864e0 24px 36px,
    #1b1224 36px 48px
  );
  opacity: 0.78;
}

.dossier-shell[data-char="l0vpreslava"] .dossier-ribbon {
  background:
    repeating-linear-gradient(90deg, rgba(139, 192, 250, 0.55) 0 14px, transparent 14px 28px),
    repeating-linear-gradient(0deg, rgba(71, 135, 229, 0.35) 0 6px, transparent 6px 12px),
    #eef6ff;
}

.dossier-main {
  display: grid;
  grid-template-columns: 0.88fr 1.12fr;
  gap: 28px;
  padding: clamp(24px, 4vw, 42px);
  align-items: center;
}

.dossier-stage {
  position: relative;
  min-height: 560px;
  border-radius: var(--radius-md);
  border: 1px solid var(--dos-border);
  background: radial-gradient(circle at 50% 42%, rgba(255,255,255,0.06), transparent 68%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  padding-top: 20px;
}

.dossier-stage-art {
  max-height: 550px;
  max-width: 100%;
  width: auto;
  object-fit: contain;
  position: relative;
  z-index: 2;
  filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.32));
  animation: gentleFloat 7s ease-in-out infinite;
}

.dossier-stage-tag {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 3;
  padding: 5px 11px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--dos-border);
  background: var(--dos-surface);
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--dos-accent);
}

.dossier-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.dossier-header-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.dossier-name {
  margin: 4px 0 6px;
  font-family: var(--font-display);
  font-size: clamp(34px, 4.5vw, 52px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--dos-ink);
}

.dossier-subtitle {
  margin: 0;
  font-size: 15px;
  color: var(--dos-accent);
  font-weight: 600;
}

.dossier-seal {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 1.5px dashed var(--dos-accent);
  display: grid;
  place-items: center;
  color: var(--dos-accent);
  font-size: 22px;
  background: var(--dos-surface);
}

.dossier-bio {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.7;
  color: var(--dos-soft);
}

/* Color Swatches inside Dossier */
.palette-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.swatch-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 11px 6px 7px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--dos-border);
  background: var(--dos-surface);
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--dos-soft);
  transition: transform 0.2s ease;
}

.swatch-pill:hover { transform: translateY(-2px); }

.swatch-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1px solid rgba(128,128,128,0.35);
}

/* Structured Dossier Fields */
.dossier-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.dossier-box {
  padding: 15px 17px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--dos-border);
  background: var(--dos-surface);
}

.dossier-box--wide {
  grid-column: span 2;
}

.dossier-box dt {
  display: block;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--dos-accent);
  margin-bottom: 6px;
}

.dossier-box dd {
  margin: 0;
  font-size: 14px;
  color: var(--dos-ink);
  line-height: 1.55;
}

/* Reference Sheets & Downloads below Dossier */
.dossier-refs {
  margin-top: 28px;
}

.refs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 18px;
  margin-top: 16px;
}

.ref-card {
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  background: var(--bg-card);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-card);
  transition: transform 0.3s var(--ease-out-expo), border-color 0.25s ease;
}

.ref-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
}

.ref-thumb {
  height: 290px;
  background: var(--bg-card-2);
  overflow: hidden;
  cursor: pointer;
}

.ref-thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 10px;
  transition: transform 0.45s var(--ease-out-expo);
}

.ref-card:hover .ref-thumb img { transform: scale(1.04); }

.ref-body {
  padding: 15px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}

.ref-body strong {
  display: block;
  font-size: 15px;
}

.ref-body small {
  color: var(--ink-muted);
  font-size: 12.5px;
}

.ref-actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
}

.ref-actions .btn {
  flex: 1;
  padding: 9px 12px;
  font-size: 12.5px;
}

@keyframes gentleFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}
.characters { padding-bottom: 64px; scroll-margin-top: var(--nav-h); }
.dossier-screen { padding-top: clamp(32px, 4.5vw, 52px); }
.dossier-grid { margin: 0; }
.dossier-kicker { color: var(--dos-accent); }
.dossier-name:focus { outline: none; }
.refs-head { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.refs-head .section-title { margin: 6px 0 0; font-family: var(--font-display); line-height: 1.08; font-size: clamp(22px, 2.8vw, 30px); }
.refs-hint { color: var(--ink-muted); font-size: 13px; }
.copy-status { margin: -10px 0 0; font-family: var(--font-mono); font-size: 12px; }
@media (max-width: 1080px) {
  .dossier-main { grid-template-columns: 1fr; }
  .dossier-stage { min-height: 430px; }
}
@media (max-width: 820px) {
  .oc-select-grid { grid-template-columns: 1fr; gap: 46px; }
  .oc-gacha-card { height: 470px; }
  .dossier-grid { grid-template-columns: 1fr; }
  .dossier-box--wide { grid-column: span 1; }
}
@media (max-width: 480px) {
  .oc-gacha-info { padding: 12px; inset-inline: 12px; gap: 8px; }
  .oc-gacha-cta { padding-inline: 9px; }
  .oc-gacha-name { font-size: 23px; }
  .dossier-stage-art { max-height: 420px; }
  .refs-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
