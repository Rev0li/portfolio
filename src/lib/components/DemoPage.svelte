<script lang="ts">
	import { demoLabels as t, otherPages, type Demo } from '$lib/content/demos';
	import Seo from './Seo.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import Window from './Window.svelte';

	let { page }: { page: Demo } = $props();

	/** change pour repartir de zéro : la démo garde tout en mémoire */
	let run = $state(0);

	function restart() {
		for (const key of ['demo.key', 'demo.avatar']) sessionStorage.removeItem(key);
		run += 1;
	}
</script>

<!-- Une vraie appli, avec un faux serveur (voir demos/), dans une fenêtre déjà ouverte -->
<Seo title={page.title} description={page.line} />

<header class="rv-nav">
	<a class="rv-nav-link" href="/#projets"><span aria-hidden="true">←&nbsp;</span>{t.back}</a>
	<span class="spacer"></span>
	<ThemeToggle />
	<a class="rv-nav-cta" href="/#contact">{t.contact}</a>
</header>

<main class="page">
	<div class="head">
		<h1>{page.title}</h1>
		<p>{page.line}</p>
	</div>

	<div class="demo">
		<Window title={page.window} draggable={false}>
			{#key run}<iframe src={page.src} title={page.frameTitle}></iframe>{/key}
		</Window>
		<div class="under">
			<span class="rv-muted">{t.simulated}</span>
			<span class="acts">
				<button type="button" class="rv-ulink again" onclick={restart}>{t.restart}</button>
				<a class="rv-ulink" href={page.src} target="_blank" rel="noopener">{t.full} <span aria-hidden="true">↗</span></a>
				<a class="rv-ulink" href={page.code}>{t.code} <span aria-hidden="true">↗</span></a>
			</span>
		</div>
	</div>

	<section class="behind" aria-labelledby="h-behind">
		<h2 id="h-behind" class="rv-label rv-muted">{t.behind}</h2>
		<ul>{#each page.facts as fact (fact)}<li>{fact}</li>{/each}</ul>
	</section>

	<footer class="foot">
		<p>{t.question}</p>
		<a class="rv-pill" href="/#contact">{t.cta} <span aria-hidden="true">→</span></a>
		<nav aria-label={t.others}>
			<span class="rv-label rv-muted">{t.others}</span>
			{#each otherPages(page.href) as { name, href } (href)}<a class="rv-ulink" {href}>{name}</a>{/each}
		</nav>
	</footer>
</main>

<style>
	.spacer { flex: 1; }
	.page { display: flex; flex-direction: column; min-height: calc(100svh - 57px); }
	.head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 20px; padding: 24px var(--rv-gutter) 20px; }
	h1 { margin: 0; font-size: 44px; line-height: 1; font-weight: 800; letter-spacing: -.04em; }
	.head p { margin: 0; font-size: var(--rv-text-lg); letter-spacing: -.01em; }

	.demo { padding: 0 var(--rv-gutter); }
	iframe { display: block; width: 100%; height: clamp(520px, calc(100svh - 260px), 900px); border: 0; background: var(--rv-bg); }
	.under { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 24px; margin-top: 12px; font-size: 14px; }
	.acts { display: flex; flex-wrap: wrap; gap: 0 24px; }
	.acts > * { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; }
	.again { padding: 0; border: 0; background: none; color: var(--rv-ink); font: inherit; font-weight: 600; cursor: pointer; }

	.behind { padding: 40px var(--rv-gutter) 56px; }
	.behind h2 { margin: 0 0 16px; font-weight: 400; }
	ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px clamp(24px, 4vw, 64px); margin: 0; padding: 0; list-style: none; }
	li { font-size: 17px; line-height: 1.5; }

	.foot { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: auto; padding: 18px var(--rv-gutter); border-top: var(--rv-line-w) solid var(--rv-line); }
	.foot p { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -.02em; }
	.foot nav { margin-left: auto; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 20px; }
	.foot nav a { display: inline-flex; align-items: center; min-height: 44px; }

	@media (max-width: 1023px) {
		h1 { font-size: var(--rv-text-h2); }
		ul { grid-template-columns: minmax(0, 1fr); }
	}
	@media (max-width: 760px) {
		.demo { padding: 0 8px; }
		.under { padding: 0 calc(var(--rv-gutter) - 8px); }
		/* De la page reste visible sous la fenêtre : le doigt peut toujours la faire défiler */
		iframe { height: clamp(460px, 72svh, 640px); }
		.foot nav { margin-left: 0; }
	}
</style>
