<script lang="ts">
	import CicdPipeline from '$lib/components/CicdPipeline.svelte';
	import CicdVault from '$lib/components/CicdVault.svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { cicdPage as t } from '$lib/content/cicd';
	import { pageTitle } from '$lib/site';

	const others = [
		{ n: '02', name: 'Infra self-host', href: '/projets/infra' },
		{ n: '03', name: 'rev0auth', href: '/projets/rev0auth' },
		{ n: '04', name: 'SongSurf', href: '/projets/songsurf' },
		{ n: '05', name: 'Kata.io', href: '/projets/kata' }
	];
</script>

<svelte:head>
	<title>{pageTitle(t.title)}</title>
	<meta name="description" content={t.line} />
</svelte:head>

<header class="rv-nav">
	<a class="rv-nav-link" href="/#projets"><span aria-hidden="true">←&nbsp;</span>{t.back}</a>
	<span class="spacer"></span>
	<ThemeToggle />
	<a class="rv-nav-cta" href="/#contact">{t.contact}</a>
</header>

<main class="page">
	<!-- Premier écran : titre et pipeline -->
	<div class="fold">
		<section class="hero" aria-labelledby="h-projet">
			<div class="hrow">
				<h1 id="h-projet">{t.titleLead} <span>{t.titleAccent}</span></h1>
				<span class="badge rv-mono"><span class="dot" aria-hidden="true"></span>{t.badge}</span>
			</div>
			<dl class="meta">
				{#each t.meta as [k, v] (k)}<div><dt class="rv-label rv-muted">{k}</dt><dd>{v}</dd></div>{/each}
			</dl>
		</section>

		<section class="sec" aria-labelledby="h-flow">
			<div class="sh"><span class="rv-label rv-muted">{t.flow.n}</span><h2 id="h-flow">{t.flow.title}</h2></div>
			<CicdPipeline />
		</section>
	</div>

	<section class="sec vault" aria-labelledby="h-vault">
		<div class="sh"><span class="rv-label rv-muted">{t.vault.n}</span><h2 id="h-vault">{t.vault.title}</h2></div>
		<CicdVault />
	</section>

	<footer class="foot">
		<p>{t.end.question}</p>
		<nav class="others" aria-label={t.end.others}>
			<span class="rv-label rv-muted">{t.end.others}</span>
			{#each others as o (o.href)}<a href={o.href}><span class="rv-mono">{o.n}</span>{o.name}</a>{/each}
		</nav>
		<a class="rv-pill gel" href="/#contact">{t.end.cta} <span aria-hidden="true">→</span></a>
	</footer>
</main>

<style>
	.spacer { flex: 1; }
	/* La cible Vault déborde volontairement à gauche : on coupe sans barre de défilement */
	.page { overflow-x: clip; }
	.fold { display: flex; flex-direction: column; justify-content: center; min-height: min(calc(100svh - 57px), 900px); }
	.hero { display: flex; flex-direction: column; gap: 14px; padding: 24px var(--rv-gutter) 20px; }
	.hrow { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }
	h1 { margin: 0; font-size: 44px; line-height: 1.05; font-weight: 800; letter-spacing: -.035em; }
	h1 span { color: var(--rv-turq-ink); }
	.badge { display: inline-flex; align-items: center; gap: 8px; height: 28px; padding: 0 12px; border: 1px solid var(--rv-line-strong); border-radius: var(--rv-radius-xs); font-size: 12px; letter-spacing: .04em; }
	.dot { width: 7px; height: 7px; border-radius: 50%; background: var(--rv-turq); }
	.meta { display: flex; flex-wrap: wrap; gap: 8px 0; margin: 4px 0 0; }
	.meta div { display: flex; align-items: baseline; gap: 10px; padding-right: 20px; }
	.meta div + div { padding-left: 20px; border-left: 1px solid var(--rv-line); }
	.meta dd { margin: 0; font-size: 14px; font-weight: 600; line-height: 1.35; }
	.sec { padding: 8px var(--rv-gutter) 56px; }
	.vault { padding-top: 56px; }
	.sh { display: flex; align-items: baseline; gap: 12px; margin-bottom: 20px; }
	.sh .rv-label { white-space: nowrap; }
	h2 { margin: 0; font-size: 24px; line-height: 1.05; letter-spacing: -.02em; font-weight: 800; }
	.foot { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin: 0 var(--rv-gutter); padding: 24px 0 40px; border-top: 1px solid var(--rv-line); }
	.foot p { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -.02em; }
	.others { flex: 1; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
	.others a {
		display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 14px; border: 1px solid var(--rv-line-strong); border-radius: 999px;
		background: var(--rv-surface); text-decoration: none; font-size: 14px; font-weight: 600; transition: border-color .2s ease, color .2s ease;
	}
	.others a .rv-mono { font-size: 11px; color: var(--rv-muted); }
	.others a:hover { border-color: var(--rv-turq-ink); color: var(--rv-turq-ink); }
	@media (max-width: 1100px) { .meta { gap: 8px 24px; } .meta div + div { padding-left: 0; border-left: 0; } }
	@media (max-width: 1023px) { h1 { font-size: var(--rv-text-h2); } }
	@media (max-width: 760px) {
		.fold { min-height: 0; }
		.meta div, .meta div + div { width: 100%; padding: 10px 0; border-left: 0; }
		.meta div + div { border-top: 1px solid var(--rv-line); }
		.sec { padding-bottom: 40px; }
		.vault { padding-top: 24px; }
	}
</style>
