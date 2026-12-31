<script lang="ts">
	import Chat from '$lib/components/Chat.svelte';
	import GithubStats from '$lib/components/GithubStats.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { aiPage as t, chat } from '$lib/content/ai';
	import { demoLabels as l, otherPages } from '$lib/content/demos';
</script>

<Seo title={t.title} description={t.line} />

<header class="rv-nav">
	<a class="rv-nav-link" href="/#projets"><span aria-hidden="true">←&nbsp;</span>{l.back}</a>
	<span class="spacer"></span>
	<ThemeToggle />
	<a class="rv-nav-cta" href="/#contact">{l.contact}</a>
</header>

<main>
	<div class="head">
		<h1>{t.title}</h1>
		<p>{t.line}</p>
	</div>

	<section class="talk" aria-labelledby="h-echange">
		<div>
			<h2 id="h-echange">{chat.title}</h2>
			<p>{chat.line}</p>
		</div>
		<div class="side">
			<Chat />
			<a class="rv-pill gel" href="#outils">{chat.next} <span class="rv-bob" aria-hidden="true">↓</span></a>
		</div>
	</section>

	<section id="outils" aria-labelledby="h-outils">
		<h2 id="h-outils">{t.tools.title}</h2>
		<ul>
			{#each t.tools.items as { problem, name, solution, link } (name)}
				<li>
					<p class="problem"><span class="rv-label rv-muted">{t.tools.problem}</span>{problem}</p>
					<div class="solution">
						<span class="rv-label rv-muted">{t.tools.solution}</span>
						<h3>{name}</h3>
						<p>{solution}</p>
						{#if link}<a class="rv-ulink" href={link.href}>{link.label}<span class="rv-sr"> : {name}</span> <span aria-hidden="true">↗</span></a>{/if}
					</div>
				</li>
			{/each}
		</ul>
	</section>

	<section><GithubStats /></section>

	<footer>
		<p>{l.question}</p>
		<a class="rv-pill gel" href="/#contact">{l.cta} <span aria-hidden="true">→</span></a>
		<nav aria-label={l.others}>
			<span class="rv-label rv-muted">{l.others}</span>
			{#each otherPages('/projets/ia') as { name, href } (href)}<a class="rv-ulink" {href}>{name}</a>{/each}
		</nav>
	</footer>
</main>

<style>
	.spacer { flex: 1; }
	p { margin: 0; }
	.head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 20px; padding: 24px var(--rv-gutter); }
	h1 { margin: 0; font-size: 44px; line-height: 1; font-weight: 800; letter-spacing: -.04em; }
	.head p { font-size: var(--rv-text-lg); letter-spacing: -.01em; }
	section { padding: 24px var(--rv-gutter) 64px; }
	h2 { margin: 0 0 20px; font-size: 24px; line-height: 1.1; font-weight: 800; letter-spacing: -.02em; }
	.talk { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr); gap: 20px clamp(24px, 4vw, 64px); align-items: start; }
	.side { display: flex; flex-direction: column; align-items: center; gap: 20px; min-width: 0; }
	.side > :global(.chat) { width: 100%; }
	#outils { scroll-margin-top: 57px; }
	.talk h2 { margin-bottom: 10px; font-size: 32px; text-wrap: balance; }
	.talk p { font-size: 17px; }
	ul { margin: 0; padding: 0; list-style: none; border-bottom: var(--rv-line-w) solid var(--rv-line); }
	li { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 16px 56px; padding: 32px 0; border-top: var(--rv-line-w) solid var(--rv-line); }
	.problem, .solution { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
	.problem { font-size: 26px; line-height: 1.25; letter-spacing: -.02em; text-wrap: balance; }
	h3 { margin: 0; font-size: 26px; line-height: 1.25; font-weight: 800; letter-spacing: -.02em; color: var(--rv-violet-ink); }
	.solution p { max-width: 34em; font-size: 17px; line-height: 1.5; text-wrap: pretty; }
	.solution a, nav a { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; }
	footer { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; padding: 18px var(--rv-gutter); border-top: var(--rv-line-w) solid var(--rv-line); }
	footer p { font-size: 22px; font-weight: 800; letter-spacing: -.02em; }
	nav { margin-left: auto; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 20px; }
	@media (max-width: 1023px) { .talk { grid-template-columns: minmax(0, 1fr); } h1 { font-size: var(--rv-text-h2); } nav { margin-left: 0; } }
	@media (max-width: 760px) {
		section { padding: 16px var(--rv-gutter) 40px; }
		.head { padding-block: 16px 8px; }
		.talk { gap: 14px; }
		.talk h2 { margin-bottom: 4px; font-size: 24px; }
		.side { gap: 16px; }
		li { grid-template-columns: minmax(0, 1fr); gap: 20px; padding: 24px 0; }
		.problem, h3 { font-size: 22px; }
	}
</style>
