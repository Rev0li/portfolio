<script lang="ts">
	import { onDestroy } from 'svelte';
	import { cicdPage, steps } from '$lib/content/cicd';

	const t = cicdPage.flow;
	const STEP_MS = 4000;
	const TICK = 100;
	const last = steps.length - 1;

	/* k : étape atteinte par le parcours ; el : temps passé dessus ; hover : pause quand on lit le détail */
	let k = $state(0);
	let el = $state(0);
	let playing = $state(false);
	let hover = $state(false);
	let timer: ReturnType<typeof setInterval> | undefined;

	const d = $derived(steps[k]);
	const playLabel = $derived(playing ? t.playing : k === last ? t.replay : t.play);

	function stop() {
		clearInterval(timer);
		timer = undefined;
		playing = false;
	}

	function run() {
		stop();
		el = 0;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			k = last;
			return;
		}
		k = 0;
		playing = true;
		timer = setInterval(() => {
			if (hover) return;
			el += TICK;
			if (el < STEP_MS) return;
			el = 0;
			if (k + 1 >= last) {
				k = last;
				stop();
			} else k += 1;
		}, TICK);
	}

	function go(i: number) {
		stop();
		el = 0;
		k = Math.max(0, Math.min(last, i));
	}

	onDestroy(stop);
</script>

<div class="band">
	<div class="ctrls">
		<button type="button" class="ctl pri" onclick={run}><span aria-hidden="true">▶</span> {playLabel}</button>
		<button type="button" class="ctl" onclick={() => go(k - 1)} disabled={k <= 0} aria-label={t.prev}>‹</button>
		<button type="button" class="ctl" onclick={() => go(k + 1)} disabled={k >= last} aria-label={t.next}>›</button>
	</div>

	<ol class="flow" aria-label={t.label}>
		{#each steps as s, i (s.label)}
			<li>
				<button type="button" class="st" class:done={i < k} class:cur={i === k} aria-pressed={i === k} onclick={() => go(i)}>
					<span class="sn">0{i + 1}</span><b>{s.label}</b><span class="ss">{s.sub}</span>
					<span class="pbar" style:width={playing && i === k ? `${(el / STEP_MS) * 100}%` : '0%'} aria-hidden="true"></span>
				</button>
				<!-- Mobile : le détail s'ouvre sous l'étape choisie -->
				{#if i === k}
					<div class="inline">
						<p>{s.text}</p>
						<p><span class="rv-label">{t.security}</span> {s.sec}</p>
					</div>
				{/if}
				{#if i < last}<span class="ar" class:on={i < k} aria-hidden="true"></span>{/if}
			</li>
		{/each}
	</ol>

	<div class="detail" aria-live="polite" role="region" aria-label={d.title} onmouseenter={() => (hover = true)} onmouseleave={() => (hover = false)}>
		<div>
			<span class="rv-label">[ 0{k + 1} ] {d.label}</span>
			<h3>{d.title}</h3>
			<p>{d.text}</p>
		</div>
		<div class="dl">
			<span class="rv-label">{t.security}</span>
			<span>{d.sec}</span>
		</div>
	</div>
</div>

<style>
	.band {
		display: flex; flex-direction: column; gap: 24px; padding: 28px 32px 32px;
		border-radius: var(--rv-radius-lg); background: var(--rv-band); color: var(--rv-band-ink);
	}
	.band :global(.rv-label) { color: var(--rv-band-muted); }
	.ctrls { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
	.ctl {
		display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px;
		border: 1px solid var(--rv-band-line); border-radius: var(--rv-radius-sm); background: var(--rv-band-2);
		color: var(--rv-band-ink); font: inherit; font-size: 14px; font-weight: 600; cursor: pointer;
	}
	.ctl:hover { border-color: var(--rv-turq); }
	.ctl.pri { background: var(--rv-turq); border-color: var(--rv-turq); color: var(--rv-on-accent); }
	.ctl.pri:hover { filter: brightness(1.08); }
	.ctl:disabled { opacity: .35; cursor: default; }

	.flow { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; }
	.flow li { position: relative; display: flex; align-items: stretch; }
	.st {
		position: relative; flex: 1; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; min-height: 96px; padding: 14px 14px 16px;
		border: 1px solid var(--rv-band-line); border-radius: var(--rv-radius-sm); background: var(--rv-band-2); color: var(--rv-band-ink);
		font: inherit; text-align: left; cursor: pointer; transition: border-color .25s ease, background-color .25s ease;
	}
	.st:hover { border-color: var(--rv-band-muted); }
	.sn { font-family: var(--rv-font-mono); font-size: 11px; color: var(--rv-band-muted); }
	.st b { font-size: 17px; font-weight: 700; letter-spacing: -.01em; overflow-wrap: anywhere; }
	.ss { font-size: 12.5px; line-height: 1.35; color: var(--rv-band-muted); }
	.st.done { border-color: color-mix(in oklab, var(--rv-turq) 45%, transparent); }
	.st.cur { border-color: var(--rv-turq); background: color-mix(in oklab, var(--rv-turq) 14%, var(--rv-band-2)); box-shadow: 0 0 0 3px color-mix(in oklab, var(--rv-turq) 25%, transparent); }
	.pbar { position: absolute; left: 12px; bottom: 7px; height: 2px; max-width: calc(100% - 24px); border-radius: 2px; background: var(--rv-turq); transition: width .1s linear; }
	/* Flèche entre deux étapes, qui se remplit quand le parcours passe */
	.ar {
		flex: none; align-self: center; width: 18px; height: 1px;
		background: linear-gradient(var(--rv-turq), var(--rv-turq)) 0 0 / 0 100% no-repeat, var(--rv-band-line);
		transition: background-size .5s ease;
	}
	.ar.on { background-size: 100% 100%, auto; }
	.inline { display: none; }

	.detail {
		display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 32px; padding: 22px 26px;
		border: 1px solid var(--rv-band-line); border-radius: var(--rv-radius-md); background: var(--rv-band-2);
	}
	h3 { margin: 4px 0 8px; font-size: 22px; line-height: 1.15; letter-spacing: -.02em; }
	.detail p { margin: 0; min-height: 3.1em; font-size: 16px; line-height: 1.55; color: color-mix(in oklab, var(--rv-band-ink) 86%, transparent); text-wrap: pretty; }
	.dl { display: flex; flex-direction: column; justify-content: center; gap: 4px; padding-left: 28px; border-left: 1px solid var(--rv-band-line); font-size: 15px; line-height: 1.5; }

	/* Tablette : 4 étapes par ligne, sans flèches */
	@media (max-width: 1100px) {
		.flow { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
		.ar { display: none; }
	}
	/* Mobile : une colonne, le détail s'ouvre sous l'étape */
	@media (max-width: 760px) {
		.band { padding: 18px; gap: 18px; border-radius: var(--rv-radius-md); }
		.ctrls { justify-content: flex-start; }
		.ctl.pri { flex: 1; justify-content: center; }
		.flow { grid-template-columns: 1fr; gap: 0; }
		.flow li { flex-direction: column; }
		.st { min-height: 0; }
		.st.cur { border-radius: var(--rv-radius-sm) var(--rv-radius-sm) 0 0; box-shadow: none; }
		.ar { display: block; align-self: flex-start; width: 1px; height: 14px; margin-left: 22px; background: linear-gradient(var(--rv-turq), var(--rv-turq)) 0 0 / 100% 0 no-repeat, var(--rv-band-line); }
		.ar.on { background-size: 100% 100%, auto; }
		.inline {
			display: flex; flex-direction: column; gap: 10px; padding: 14px 16px; font-size: 15px; line-height: 1.5;
			border: 1px solid var(--rv-turq); border-top: 0; border-radius: 0 0 var(--rv-radius-sm) var(--rv-radius-sm);
			background: color-mix(in oklab, var(--rv-turq) 6%, var(--rv-band-2));
		}
		.inline p { margin: 0; }
		.inline .rv-label { display: block; margin-bottom: 2px; }
		.detail { display: none; }
	}
	@media (prefers-reduced-motion: reduce) { .st, .ar, .pbar { transition: none; } }
</style>
