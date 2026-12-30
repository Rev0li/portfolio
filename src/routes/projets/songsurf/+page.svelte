<script lang="ts">
	import { onDestroy, tick } from 'svelte';
	import DemoPage from '$lib/components/DemoPage.svelte';
	import { logUntil, songDemo as t, songSteps, type SongStep } from '$lib/content/demos';
	import { playTune } from '$lib/tune';

	const SAVING_MS = 1800;

	let step = $state<SongStep>('find');
	let title = $state<HTMLElement>();
	let playing = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;
	let stopTune: (() => void) | undefined;
	/** change à chaque lecture ou arrêt : un son prêt trop tard est coupé aussitôt */
	let turn = 0;

	async function go(next: SongStep) {
		clearTimeout(timer);
		stop();
		step = next;
		if (next === 'saving') timer = setTimeout(() => go('listen'), SAVING_MS);
		await tick();
		title?.focus({ preventScroll: true });
	}
	function stop() {
		turn += 1;
		stopTune?.();
		stopTune = undefined;
		playing = false;
	}
	async function play() {
		const mine = ++turn;
		playing = true;
		try {
			const end = await playTune();
			if (mine === turn) stopTune = end;
			else end();
		} catch {
			if (mine === turn) playing = false;
		}
	}
	onDestroy(() => {
		clearTimeout(timer);
		stop();
	});
</script>

{#snippet cover(big = false)}
	<!-- Pochette dessinée : un bol fumant, au coucher du soleil -->
	<svg class="cover" class:big viewBox="0 0 100 100" aria-hidden="true">
		<rect width="100" height="100" fill="var(--rv-rose)" />
		<circle cx="50" cy="46" r="26" fill="var(--rv-ocre)" />
		<path d="M20 56h60a30 26 0 0 1-60 0Z" fill="var(--rv-turq)" stroke="#1C1A1B" stroke-width="2.5" />
		<path d="M40 48q-5-7 0-13t0-13M58 48q-5-7 0-13t0-13" fill="none" stroke="#1C1A1B" stroke-width="2.5" stroke-linecap="round" />
	</svg>
{/snippet}

<DemoPage page={t} window={t[step].window} log={logUntil(songSteps, t.log, step)} onrestart={step === 'find' ? undefined : () => go('find')}>
	{#key step}
		<div class="view" class:center={step === 'saving' || step === 'listen'}>
			{#if step === 'saving' || step === 'listen'}{@render cover(true)}{/if}
			<h2 bind:this={title} tabindex="-1">{t[step].title}</h2>

			{#if step === 'find'}
				<div>
					<span class="lab">{t.find.label}</span>
					<span class="link rv-mono">{t.find.link}</span>
				</div>
				<button type="button" class="rv-pill gel big block" onclick={() => go('sort')}>{t.find.action}</button>
			{:else if step === 'sort'}
				<div class="card">
					{@render cover()}
					<dl>{#each t.sort.fields as [k, v] (k)}<div><dt class="rv-muted">{k}</dt><dd>{v}</dd></div>{/each}</dl>
				</div>
				<button type="button" class="rv-pill gel big block" onclick={() => go('saving')}>{t.sort.action}</button>
			{:else if step === 'saving'}
				<span class="bar" aria-hidden="true"><i style:animation-duration="{SAVING_MS}ms"></i></span>
			{:else}
				<p class="artist">{t.listen.artist}</p>
				<button type="button" class="rv-pill gel big" onclick={() => (playing ? stop() : play())}>
					<span class="eq" class:playing aria-hidden="true"><i></i><i></i><i></i></span>{playing ? t.listen.stop : t.listen.play}
				</button>
				<p class="path rv-mono"><span class="rv-sr">{t.listen.pathLabel} : </span>{t.listen.path.join(' / ')}</p>
				<p class="rv-muted note">{t.listen.note}</p>
			{/if}
		</div>
	{/key}
</DemoPage>

<style>
	.view { display: flex; flex-direction: column; gap: 20px; width: 100%; max-width: 460px; animation: show .3s ease both; }
	.center { align-items: center; gap: 14px; text-align: center; }
	h2 { margin: 0; font-size: 30px; line-height: 1.1; font-weight: 800; letter-spacing: -.03em; outline: none; }
	p { margin: 0; }
	.lab { display: block; margin-bottom: 6px; font-size: 15px; font-weight: 600; }
	/* Volontairement plat : le lien est déjà collé, il n'y a rien à taper */
	.link { display: block; padding: 14px 16px; border-radius: var(--rv-radius-md); background: var(--rv-panel); font-size: 14px; overflow-wrap: anywhere; }
	.card { display: flex; align-items: center; gap: 20px; }
	.cover { flex: none; width: 104px; border: var(--rv-line-w) solid var(--rv-ink); border-radius: var(--rv-radius-md); }
	.cover.big { width: 132px; }
	dl { display: flex; flex-direction: column; gap: 10px; min-width: 0; margin: 0; }
	dt { font-size: 13px; }
	dd { margin: 0; font-size: 16px; font-weight: 600; line-height: 1.3; }
	.bar { width: 100%; height: 10px; overflow: hidden; border-radius: 999px; background: var(--rv-panel); }
	.bar i { display: block; height: 100%; border-radius: inherit; background: var(--rv-turq); transform-origin: left; animation: fill linear both; }
	@keyframes fill { from { transform: scaleX(0); } }
	.artist { font-size: 17px; }
	.path { max-width: 100%; font-size: 13px; line-height: 1.5; overflow-wrap: anywhere; }
	.note { font-size: 14px; }
	.eq { display: inline-flex; align-items: flex-end; gap: 3px; height: 16px; }
	.eq i { width: 4px; height: 100%; border-radius: 1px; background: currentColor; transform: scaleY(.35); transform-origin: bottom; }
	.eq.playing i { animation: eq .8s ease-in-out infinite alternate; }
	.eq.playing i:nth-child(2) { animation-delay: -.5s; }
	.eq.playing i:nth-child(3) { animation-delay: -.25s; }
	@keyframes eq { to { transform: scaleY(1); } }
	@keyframes show { from { opacity: 0; transform: translateY(8px); } }
	@media (prefers-reduced-motion: reduce) { .view, .bar i, .eq.playing i { animation: none; } }
</style>
