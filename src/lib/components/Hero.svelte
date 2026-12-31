<script lang="ts">
	import { tick } from 'svelte';
	import { hero, peek, stack, stackLabels } from '$lib/content/home';
	import { toolColors } from '$lib/content/icons';
	import { ico } from '$lib/mycss';
	import { site } from '$lib/site';
	import ScrambleName from './ScrambleName.svelte';
	import StackApp from './StackApp.svelte';
	import Window from './Window.svelte';

	const count = stack.reduce((n, [, tools]) => n + tools.length, 0);
	let open = $state(false);
	// Une fois dépliée, la stack ne coupe plus ce qui dépasse (fenêtre déplaçable).
	let settled = $state(false);
	let heroEl: HTMLElement;
	let stackEl: HTMLElement;

	// Jaune Vault : illisible sur fond clair, assombri dans ce thème
	const vault = `light-dark(#8A7400, ${toolColors.vault})`;
	const tiles = peek.map(([name, key]) => {
		const brand = key === 'vault' ? vault : (toolColors[key] ?? 'var(--rv-turq)');
		return { name, icon: ico('tools', key), brand, tile: `color-mix(in oklab, ${brand} 12%, var(--rv-surface))` };
	});

	async function toggle() {
		const willOpen = !open;
		settled = false;
		// La page glisse en même temps que la stack se déplie ou se replie, pour que le bas
		// du premier volet reste calé sur le bas de l'écran. Hauteur finale mesurée d'avance
		// (état final appliqué sans transition le temps d'une lecture, rien n'est affiché
		// entre-temps) pour que les deux mouvements partent ensemble.
		stackEl.style.transition = 'none';
		stackEl.classList.toggle('open', willOpen);
		const heroBottom = heroEl.getBoundingClientRect().bottom + scrollY;
		stackEl.classList.toggle('open', !willOpen);
		void stackEl.offsetHeight; // réapplique l'état de départ avant de relancer la transition
		stackEl.style.transition = '';

		open = willOpen;
		await tick();
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (willOpen && reduce) settled = true; // pas de transition, donc pas de fin de transition
		// Filet si la fin de transition n'arrive jamais (constaté sur iPhone)
		if (willOpen) setTimeout(() => open && (settled = true), 600);
		const target = Math.max(0, heroBottom - innerHeight);
		// à l'ouverture on ne fait que descendre, à la fermeture que remonter
		const top = willOpen ? Math.max(scrollY, target) : Math.min(scrollY, target);
		if (top !== scrollY) scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
	}
</script>

<section class="rv-sec hero" aria-labelledby="h-hero" bind:this={heroEl}>
	<div class="middle">
		<div class="name-col">
			<ScrambleName id="h-hero" text={hero.name} label={hero.nameLabel} />
			<p class="seeking">{hero.seeking}</p>
			<p class="tagline rv-mono rv-muted">{hero.tagline}</p>
			<div class="cta">
				<a class="rv-pill big gel" href={hero.demo.href}>{hero.demo.label} <span aria-hidden="true">→</span></a>
				<a class="rv-pill big" href="#projets">{hero.discover} <span class="rv-bob" aria-hidden="true">↓</span></a>
			</div>
		</div>
		<Window title="moi.jpg" class="moi">
			<div class="pic">
				<img src="/img/oliver-600.webp" alt={hero.avatarAlt} width="600" height="600" />
			</div>
			<div class="gh"><a class="rv-pill sm block" href={site.github}>{hero.github} <span aria-hidden="true">↗</span></a></div>
		</Window>
	</div>

	<div class="bottom rv-hair">
		<p class="statement">{hero.statement[0]}<br /><span class="rv-muted">{hero.statement[1]}</span></p>
		<div class="tools-row">
			<ul class="peek" aria-label={stackLabels.peek}>
				{#each tiles as t (t.name)}
					<li class="tile" style:--b={t.brand} style:--t={t.tile} title={t.name}>
						<i class="rv-ico" style:--ico={t.icon} aria-hidden="true"></i>
						<span class="rv-sr">{t.name}</span>
					</li>
				{/each}
			</ul>
			<button class="rv-pill big stack-btn" type="button" onclick={toggle} aria-expanded={open} aria-controls="stack-win">
				{open ? stackLabels.close : stackLabels.open(count - peek.length)}
				<span class="chev" class:up={open} aria-hidden="true">▾</span>
			</button>
		</div>
	</div>

	<div
		id="stack-win"
		bind:this={stackEl}
		class="stack"
		class:open
		class:settled
		inert={!open}
		ontransitionend={(e) => {
			if (open && e.target === e.currentTarget && e.propertyName === 'grid-template-rows') settled = true;
		}}
	>
		<div class="stack-in" class:settled><StackApp {count} /></div>
	</div>
</section>

<style>
	.hero {
		justify-content: space-between; gap: clamp(18px, 4vh, 40px); box-sizing: border-box;
		min-height: calc(100svh - var(--rv-top)); padding-top: clamp(24px, 4.5vh, 48px); padding-bottom: clamp(16px, 2.5vh, 28px);
		background-image: radial-gradient(var(--rv-dots) 1px, transparent 1.4px);
		background-size: 18px 18px;
	}
	.middle { flex: 1; display: flex; flex-wrap: wrap; align-items: center; align-content: center; gap: 32px; }
	.name-col { flex: 1 1 520px; display: flex; flex-direction: column; gap: 26px; }
	.seeking { margin: 0; font-size: 22px; font-weight: 600; line-height: 1.3; letter-spacing: -.01em; }
	.tagline { margin: 0; font-size: 16px; line-height: 1.5; letter-spacing: .02em; }
	.cta { display: flex; flex-wrap: wrap; gap: 12px 16px; margin-top: 8px; }
	.middle :global(.moi) { flex: 0 0 clamp(210px, 42vh, 420px); }
	/* Infobulle plus large que la fenêtre : décalée pour ne pas élargir la page */
	.middle :global(.moi .rv-win-tip) { left: calc(50% - 40px); }
	.pic { border-bottom: var(--rv-line-w) solid var(--rv-ink); }
	.pic img { display: block; width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; }
	.gh { padding: 12px; }
	.bottom { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 28px 40px; padding-top: 32px; }
	.statement { margin: 0; max-width: 26em; font-size: 32px; line-height: 1.2; letter-spacing: -.025em; font-weight: 500; text-wrap: pretty; }
	.tools-row { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 24px; }
	.peek { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(4, 44px); gap: 8px; }
	.tile {
		box-sizing: border-box; width: 44px; height: 44px; display: grid; place-items: center;
		border: var(--rv-line-w) solid var(--rv-line); border-radius: var(--rv-radius-md);
		background: var(--t); color: var(--b);
		transition: transform var(--rv-dur) var(--rv-ease), border-color var(--rv-dur) var(--rv-ease);
	}
	.tile .rv-ico { --rv-ico-size: 22px; }
	.tile:hover { border-color: var(--b); transform: translateY(-2px); }
	.stack-btn { min-width: 228px; justify-content: center; }
	.chev { display: inline-block; transition: transform var(--rv-dur) var(--rv-ease); }
	.chev.up { transform: rotate(180deg); }
	.stack {
		display: grid; grid-template-rows: 0fr; margin-top: calc(-1 * clamp(18px, 4vh, 40px)); opacity: 0; visibility: hidden; scroll-margin: 96px;
		transition: grid-template-rows .42s cubic-bezier(.2, .7, .2, 1), margin-top .42s cubic-bezier(.2, .7, .2, 1), opacity .25s ease, visibility 0s linear .42s;
	}
	.stack.open {
		grid-template-rows: 1fr; margin-top: 0; opacity: 1; visibility: visible;
		transition: grid-template-rows .42s cubic-bezier(.2, .7, .2, 1), margin-top .42s cubic-bezier(.2, .7, .2, 1), opacity .3s ease .08s, visibility 0s;
	}
	.stack-in { min-height: 0; overflow: hidden; padding: 0 6px 6px 0; }
	.stack-in.settled { overflow: visible; }
	/* Une fois ouverte, la hauteur suit le contenu sans animation : changer de domaine
	   (liste plus longue ou plus courte) ne doit pas rejouer le dépliage en coupant le bas */
	.stack.open.settled { transition: none; }
	/* PC : le titre grandit avec l'écran, en largeur comme en hauteur, pour remplir la place */
	@media (min-width: 1100px) {
		.hero { --rv-text-hero: clamp(88px, min(9vw, 16vh), 144px); }
	}
	/* Mobile : tout en colonne, moi.png à droite sous le nom, logos puis stack pleine largeur */
	@media (max-width: 760px) {
		.hero { justify-content: flex-start; gap: 22px; padding-top: 24px; padding-bottom: 16px; }
		.middle { flex: none; flex-direction: column; align-items: stretch; gap: 14px; }
		.name-col { flex: none; gap: 14px; }
		.seeking { font-size: 18px; }
		.tagline { font-size: 14px; letter-spacing: 0; }
		.cta { flex-direction: column; margin-top: 0; }
		.cta a { justify-content: center; }
		.middle :global(.moi) { flex: none; width: 228px; align-self: flex-end; margin-top: 8px; }
		.bottom { flex-direction: column; flex-wrap: nowrap; align-items: stretch; gap: 22px; padding-top: 20px; }
		.statement { font-size: 22px; letter-spacing: -.02em; }
		.tools-row { flex-direction: column; flex-wrap: nowrap; align-items: stretch; gap: 22px; }
		.peek { grid-template-columns: repeat(4, 52px); gap: 10px; }
		.tile { width: 52px; height: 52px; }
		.stack-btn { width: 100%; min-width: 0; }
		.stack { margin-top: -22px; }
	}
	@media (prefers-reduced-motion: reduce) {
		.stack, .stack.open, .chev, .tile { transition: none; }
	}
</style>
