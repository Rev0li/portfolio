<script lang="ts">
	import { onMount } from 'svelte';
	import { stats } from '$lib/content/home';
	import { sinceText } from '$lib/relative';
	import { site } from '$lib/site';
	import type { GithubStats } from '$lib/server/github';

	let data = $state<GithubStats | null>(null);
	let loading = $state(true);
	let now = $state(new Date());

	onMount(() => {
		fetch('/api/github')
			.then((r) => (r.ok ? r.json() : null))
			.then((d: GithubStats | null) => (data = d))
			.catch(() => {}) // chiffres masqués, la section reste entière
			.finally(() => (loading = false));
		const clock = setInterval(() => (now = new Date()), 30_000);
		return () => clearInterval(clock);
	});

	// « … » garde la place pendant la lecture ; un chiffre indisponible est retiré.
	const items = $derived(
		[
			{ label: stats.prs, value: data?.prsMerged?.toLocaleString('fr') ?? (loading ? '…' : null) },
			{ label: stats.commits, value: data?.commitsMonth?.toLocaleString('fr') ?? (loading ? '…' : null) },
			{ label: stats.deployed, value: sinceText(__BUILD_TIME__, now) }
		].filter((i) => i.value !== null)
	);
</script>

<div class="stats">
	<dl aria-label={stats.region}>
		{#each items as { label, value } (label)}
			<div><dt class="rv-muted">{label}</dt><dd>{value}</dd></div>
		{/each}
	</dl>
	<a class="rv-ulink" href={site.github}>{stats.link} <span aria-hidden="true">↗</span></a>
</div>

<style>
	.stats { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 40px; }
	dl { margin: 0; display: flex; flex-wrap: wrap; gap: 20px 56px; }
	dl div { display: flex; flex-direction: column-reverse; gap: 4px; }
	dt { font-size: 14px; }
	dd { margin: 0; font-size: 32px; line-height: 1; font-weight: 800; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
	@media (max-width: 760px) {
		dl { gap: 18px 32px; }
		dt { font-size: 13px; }
		dd { font-size: 26px; }
	}
</style>
