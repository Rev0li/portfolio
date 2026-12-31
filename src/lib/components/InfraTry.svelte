<script lang="ts">
	import { onMount } from 'svelte';
	import { demo as t, quests, type Quest } from '$lib/content/quests';
	import Window from './Window.svelte';

	const START = t.starts['#essayer'];
	let frame = $state<HTMLIFrameElement>();
	let src = $state(START);
	/** change pour repartir de zéro : la démo garde tout en mémoire */
	let run = $state(0);
	let done = $state<Quest['id'][]>([]);

	// La suite de la dernière quête faite : on peut commencer directement par SongSurf
	const current = $derived.by(() => {
		const last = quests.findIndex((q) => q.id === done.at(-1));
		return [...quests.slice(last + 1), ...quests].find((q) => !done.includes(q.id));
	});
	const learned = $derived(quests.find((q) => q.id === done.at(-1)));

	function restart() {
		for (const key of ['demo.key', 'demo.avatar']) sessionStorage.removeItem(key);
		done = [];
		src = START;
		run += 1;
	}

	/** « Essayer SongSurf », plus haut dans la page, ouvre directement SongSurf. */
	function openFromHash() {
		const wanted = t.starts[location.hash];
		if (!wanted) return;
		src = wanted;
		run += 1;
	}
	onMount(openFromHash);

	function heard(e: MessageEvent) {
		if (e.origin !== location.origin || e.source !== frame?.contentWindow) return;
		const quest = quests.find((q) => q.id === e.data?.quest);
		if (quest && !done.includes(quest.id)) done.push(quest.id);
	}
</script>

<svelte:window onmessage={heard} onhashchange={openFromHash} />

<!-- data-quest-now : lu par la démo pour montrer où cliquer (demos/shared/guide.js) -->
<section class="try" id="essayer" data-quest-now={current?.id} aria-labelledby="h-try">
	<span id="songsurf" class="anchor"></span>
	<div class="head">
		<h2 id="h-try">{t.title}</h2>
		<p>{t.line}</p>
	</div>

	<div class="grid">
		<div class="quests">
			<h3 class="rv-label rv-muted">{t.questsTitle} <span class="rv-mono">{done.length} / {quests.length}</span></h3>
			<ol>
				{#each quests as q, i (q.id)}
					{@const ok = done.includes(q.id)}
					<li class:ok class:now={q === current} aria-current={q === current ? 'step' : undefined}>
						<span class="n rv-mono" aria-hidden="true">{ok ? '✓' : i + 1}</span>
						<span class="txt">
							<b>{q.title}</b>{#if ok}<span class="rv-sr">, {t.done}</span>{/if}
							{#if q === current}<span class="hint">{q.hint}</span>{/if}
						</span>
					</li>
				{/each}
			</ol>
			<div aria-live="polite">
				{#if learned}
					{#key learned.id}
						<div class="fact">
							<span class="rv-label rv-muted">{t.learned}</span>
							<p>{learned.fact}</p>
						</div>
					{/key}
				{/if}
				{#if !current}
					<div class="end">
						<img src="/img/infra/guide.webp" alt="" />
						<p><b>{t.finished.title}</b> {t.finished.text}</p>
						<a class="rv-pill gel" href="/#contact">{t.finished.cta} <span aria-hidden="true">→</span></a>
					</div>
				{/if}
			</div>
		</div>

		<div class="app">
			<Window title={t.window} draggable={false}>
				{#key run}<iframe bind:this={frame} {src} title={t.frameTitle} loading="lazy"></iframe>{/key}
			</Window>
			<div class="under">
				<span class="rv-muted">{t.simulated}</span>
				<span class="acts">
					<button type="button" class="rv-ulink again" onclick={restart}>{t.restart}</button>
					<a class="rv-ulink" href={src} target="_blank" rel="noopener">{t.full} <span aria-hidden="true">↗</span></a>
					{#each t.code as c (c.href)}<a class="rv-ulink" href={c.href}>{c.label} <span aria-hidden="true">↗</span></a>{/each}
				</span>
			</div>
		</div>
	</div>
</section>

<style>
	.try { position: relative; padding: 40px var(--rv-gutter) 48px; scroll-margin-top: 40px; }
	.anchor { position: absolute; top: 0; scroll-margin-top: 40px; }
	.head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 20px; margin-bottom: 24px; }
	h2 { margin: 0; font-size: 44px; line-height: 1; font-weight: 800; letter-spacing: -.04em; }
	.head p { margin: 0; font-size: var(--rv-text-lg); letter-spacing: -.01em; }

	.grid { display: grid; grid-template-columns: 290px minmax(0, 1fr); gap: clamp(24px, 3vw, 48px); align-items: start; }
	.quests { position: sticky; top: 80px; }
	h3 { margin: 0 0 12px; font-weight: 400; }
	ol { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
	li { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 12px; padding: 9px 12px; border-radius: var(--rv-radius-md); color: var(--rv-muted); }
	li.now { padding-block: 14px; background: color-mix(in oklab, var(--rv-turq) 18%, var(--rv-surface)); color: var(--rv-ink); }
	li.ok { color: var(--rv-ink); }
	.n { display: grid; place-items: center; width: 28px; height: 28px; border: var(--rv-line-w) solid currentColor; border-radius: 50%; font-size: 13px; }
	li.ok .n { border-color: var(--rv-ink); background: var(--rv-turq); color: var(--rv-on-accent); animation: pop .4s ease both; }
	.txt { display: flex; flex-direction: column; gap: 4px; padding-top: 2px; }
	.txt b { font-size: 16px; font-weight: 600; }
	.hint { font-size: 15px; line-height: 1.45; }
	.fact, .end { margin-top: 16px; padding: 0 12px; animation: show .4s ease both; }
	.fact p { margin: 8px 0 0; font-size: 15px; line-height: 1.5; }
	.end { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
	.end img { width: 64px; height: auto; }
	.end p { margin: 0; font-size: 16px; line-height: 1.45; }
	@keyframes pop { from { transform: scale(.4); } 60% { transform: scale(1.15); } }
	@keyframes show { from { opacity: 0; transform: translateY(6px); } }

	iframe { display: block; width: 100%; height: clamp(520px, calc(100svh - 240px), 820px); border: 0; background: var(--rv-bg); }
	.under { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 24px; margin-top: 12px; font-size: 14px; }
	.acts { display: flex; flex-wrap: wrap; gap: 0 20px; }
	.acts > * { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; }
	.again { padding: 0; border: 0; background: none; color: var(--rv-ink); font: inherit; font-weight: 600; cursor: pointer; }

	@media (max-width: 1100px) {
		h2 { font-size: var(--rv-text-h2); }
		.grid { grid-template-columns: minmax(0, 1fr); gap: 20px; }
		.quests { position: static; }
		/* Une quête à la fois, juste au-dessus de la fenêtre */
		li:not(.now) { display: none; }
	}
	@media (max-width: 760px) {
		.try { padding-inline: 8px; }
		.head, h3, .under { padding-inline: calc(var(--rv-gutter) - 8px); }
		iframe { height: clamp(460px, 66svh, 640px); }
	}
	@media (prefers-reduced-motion: reduce) { li.ok .n, .fact, .end { animation: none; } }
</style>
