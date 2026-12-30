<script lang="ts">
	import { page } from '$app/state';
	import { pageTitle } from '$lib/site';

	const missing = $derived(page.status === 404);
	const title = $derived(missing ? 'Ce plat n’est pas à la carte' : 'La cuisine a un souci');
</script>

<svelte:head>
	<title>{pageTitle(title)}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main>
	<span class="rv-label rv-muted">[ erreur {page.status} ]</span>
	<h1>{title}</h1>
	<p>{missing ? 'Cette page n’existe pas, ou plus.' : 'Réessayez dans un instant.'}</p>
	<a class="rv-pill gel big" href="/">Retour à l’accueil <span aria-hidden="true">→</span></a>
</main>

<style>
	main { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; min-height: 100svh; box-sizing: border-box; padding: 32px var(--rv-gutter); text-align: center; }
	h1 { margin: 0; font-size: var(--rv-text-h2); line-height: 1; font-weight: 800; letter-spacing: -.04em; text-wrap: balance; }
	p { margin: 0 0 12px; font-size: var(--rv-text-lg); }
</style>
