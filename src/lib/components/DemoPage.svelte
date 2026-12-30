<script lang="ts">
	import type { Snippet } from 'svelte';
	import { demoLabels as t, otherPages } from '$lib/content/demos';
	import { pageTitle } from '$lib/site';
	import ThemeToggle from './ThemeToggle.svelte';
	import Window from './Window.svelte';

	let {
		page,
		window: windowTitle,
		log,
		onrestart,
		children
	}: {
		page: { href: string; title: string; line: string; code: string };
		window: string;
		/** phrases des étapes franchies, la dernière est l'étape en cours */
		log: string[];
		/** absent : on est à la première étape */
		onrestart?: () => void;
		children: Snippet;
	} = $props();
</script>

<!-- Cadre commun des démos simulées : la fenêtre à gauche, le journal à droite (dessous en mobile) -->
<svelte:head>
	<title>{pageTitle(page.title)}</title>
	<meta name="description" content={page.line} />
</svelte:head>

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
		<div class="left">
			<Window title={windowTitle} draggable={false}>
				<div class="stage">{@render children()}</div>
			</Window>
			<div class="under">
				<span class="rv-muted">{t.simulated}</span>
				{#if onrestart}<button type="button" class="rv-ulink again" onclick={onrestart}>{t.restart}</button>{/if}
			</div>
		</div>

		<section class="behind" aria-labelledby="h-behind">
			<h2 id="h-behind" class="rv-label rv-muted">{t.behind}</h2>
			<ol aria-live="polite">
				{#each log as line, i (line)}
					<li class:now={i === log.length - 1}><span class="rv-mono n" aria-hidden="true">{i + 1}</span>{line}</li>
				{/each}
			</ol>
			<a class="rv-ulink code" href={page.code}>{t.code} <span aria-hidden="true">↗</span></a>
		</section>
	</div>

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
	.head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 20px; padding: 24px var(--rv-gutter); }
	h1 { margin: 0; font-size: 44px; line-height: 1; font-weight: 800; letter-spacing: -.04em; }
	.head p { margin: 0; font-size: var(--rv-text-lg); letter-spacing: -.01em; }

	.demo { flex: 1; display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); align-items: center; gap: 32px clamp(32px, 5vw, 88px); padding: 8px var(--rv-gutter) 32px; }
	.stage { display: grid; place-items: center; min-height: clamp(340px, 50vh, 520px); box-sizing: border-box; padding: 32px 24px; }
	.under { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 20px; min-height: 44px; margin-top: 12px; font-size: 14px; }
	.again { min-height: 44px; padding: 0; border: 0; background: none; color: var(--rv-ink); font: inherit; font-weight: 600; cursor: pointer; }

	.behind { display: flex; flex-direction: column; align-items: flex-start; gap: 20px; }
	.behind h2 { margin: 0; font-weight: 400; }
	ol { display: flex; flex-direction: column; gap: 16px; margin: 0; padding: 0; list-style: none; }
	li { display: grid; grid-template-columns: 28px minmax(0, 1fr); align-items: baseline; font-size: 16px; line-height: 1.45; color: var(--rv-muted); }
	li.now { font-size: 20px; font-weight: 600; letter-spacing: -.01em; color: var(--rv-ink); animation: show .3s ease both; }
	.n { font-size: 13px; font-weight: 400; color: var(--rv-turq-ink); }
	@keyframes show { from { opacity: 0; transform: translateY(6px); } }

	.foot { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; padding: 18px var(--rv-gutter); border-top: var(--rv-line-w) solid var(--rv-line); }
	.foot p { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -.02em; }
	.foot nav { margin-left: auto; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 20px; }
	.foot nav a, .code { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; }

	@media (max-width: 1023px) {
		h1 { font-size: var(--rv-text-h2); }
		.demo { flex: none; grid-template-columns: minmax(0, 1fr); }
		.stage { min-height: 380px; }
	}
	@media (max-width: 760px) {
		.stage { padding: 24px 18px; }
		li.now { font-size: 18px; }
		.foot nav { margin-left: 0; }
	}
	@media (prefers-reduced-motion: reduce) { li.now { animation: none; } }
</style>
