<script lang="ts">
	import { site } from '$lib/site';
	import ThemeToggle from './ThemeToggle.svelte';
</script>

<header class="rv-nav">
	<a class="rv-brand" href="#top" aria-label="{site.name}, retour en haut">{site.name}</a>
	<div class="rv-nav-end">
		<ThemeToggle />
		<a class="rv-nav-link" href="#contact">Contact</a>
		<a class="rv-nav-cta" href="/cv.pdf">CV <span aria-hidden="true">↓</span></a>
	</div>
</header>

<style>
	.rv-brand { white-space: nowrap; }
	@media (max-width: 760px) {
		.rv-nav { padding: 0 var(--rv-gutter); gap: 8px; }
		.rv-brand { font-size: 16px; }
	}
	/* Très petit écran : le bouton « M'écrire » est déjà en bas de page */
	@media (max-width: 359px) { .rv-nav-link { display: none; } }
</style>
