<script lang="ts">
	import { page } from '$app/state';
	import { pageTitle, site } from '$lib/site';

	let { title, description }: { title?: string; description: string } = $props();
	const url = $derived(site.url + page.url.pathname);
	const shareTitle = $derived(title ? `${title} · ${site.name}` : `${site.name} · ${site.job}`);
</script>

<!-- Onglet, moteurs de recherche et aperçu quand le lien est partagé (LinkedIn, messageries) -->
<svelte:head>
	<title>{pageTitle(title)}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="fr_FR" />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={shareTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="{site.url}/img/partage.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="{site.name}, {site.job}" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
