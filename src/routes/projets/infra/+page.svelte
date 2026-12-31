<script lang="ts">
	import InfraPlan from '$lib/components/InfraPlan.svelte';
	import InfraScene from '$lib/components/InfraScene.svelte';
	import InfraTry from '$lib/components/InfraTry.svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { otherPages } from '$lib/content/demos';
	import { infraPage as t } from '$lib/content/infra';
	import Seo from '$lib/components/Seo.svelte';

	let face = $state<'demo' | 'sheet'>('demo');
</script>

<Seo title={t.title} description={t.line} />

<header class="rv-nav">
	<a class="rv-nav-link" href="/#projets"><span aria-hidden="true">←&nbsp;</span>{t.back}</a>
	<span class="spacer"></span>
	<ThemeToggle />
	<a class="rv-nav-cta" href="/#contact">{t.contact}</a>
</header>

<main class="page">
	<div class="head">
		<div>
			<h1>{t.title}<span class="rv-sr"> — {t.heading}</span></h1>
			<p>{t.line}</p>
		</div>
		<div class="acts">
			<a class="rv-pill gel" href="#essayer">{t.try} <span class="rv-bob" aria-hidden="true">↓</span></a>
			<div class="seg" role="group" aria-label={t.faces.label}>
				<button type="button" aria-pressed={face === 'demo'} onclick={() => (face = 'demo')}>{t.faces.demo}</button>
				<button type="button" aria-pressed={face === 'sheet'} onclick={() => (face = 'sheet')}>{t.faces.sheet}</button>
			</div>
		</div>
	</div>

	{#if face === 'demo'}<InfraScene />{:else}<InfraPlan />{/if}

	<InfraTry />

	<footer class="foot">
		<p>{t.end.question}</p>
		<a class="rv-pill gel" href="/#contact">{t.end.cta} <span aria-hidden="true">→</span></a>
		<span class="spacer"></span>
		<span class="rv-label rv-muted">{t.end.others}</span>
		{#each otherPages('/projets/infra') as { name, href } (href)}<a class="rv-ulink" {href}>{name}</a>{/each}
	</footer>
</main>

<style>
	.spacer { flex: 1; }
	.page { display: flex; flex-direction: column; min-height: calc(100svh - 57px); }
	.head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px; padding: 16px var(--rv-gutter); }
	.head > div:first-child { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 20px; }
	h1 { margin: 0; font-size: 44px; line-height: 1; font-weight: 800; letter-spacing: -.04em; }
	.head p { margin: 0; font-size: var(--rv-text-lg); letter-spacing: -.01em; }
	.acts { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; }
	.seg { display: inline-flex; padding: 3px; border: var(--rv-line-w) solid var(--rv-ink); border-radius: 999px; background: var(--rv-surface); box-shadow: 2px 2px 0 var(--rv-hard); }
	.seg button { min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: transparent; color: var(--rv-ink); font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; }
	.seg button:hover { background: color-mix(in oklab, var(--rv-turq) 18%, transparent); }
	.seg button[aria-pressed='true'] { background: var(--rv-ink); color: var(--rv-bg); }
	.foot { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: auto; padding: 18px var(--rv-gutter); }
	.foot p { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -.02em; }
	@media (max-width: 1023px) { h1 { font-size: var(--rv-text-h2); } }
</style>
