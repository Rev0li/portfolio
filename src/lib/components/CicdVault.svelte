<script lang="ts">
	import { onMount } from 'svelte';
	import { cicdPage, doors, layers, term } from '$lib/content/cicd';

	const t = cicdPage.vault;
	const LINE_MS = 900;

	let layer = $state(0);
	let shown = $state(0);
	let box: HTMLElement;
	let timer: ReturnType<typeof setInterval> | undefined;

	const done = $derived(shown >= term.length);

	/* Le terminal tape une ligne à la fois ; tout d'un coup si le visiteur préfère moins d'animations */
	function play() {
		clearInterval(timer);
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			shown = term.length;
			return;
		}
		shown = 1;
		timer = setInterval(() => {
			if (shown >= term.length) clearInterval(timer);
			else shown += 1;
		}, LINE_MS);
	}

	onMount(() => {
		const io = new IntersectionObserver(
			(es) => {
				if (es.some((e) => e.isIntersecting)) {
					io.disconnect();
					play();
				}
			},
			{ threshold: 0.4 }
		);
		io.observe(box);
		return () => {
			io.disconnect();
			clearInterval(timer);
		};
	});
</script>

<div class="vcard">
	<div class="vbg">
		<div class="target" aria-hidden="true">
			<div class="ring r0" class:on={layer === 0}>
				<span class="rl">connexion</span>
				<div class="ring r1" class:on={layer === 1}>
					<span class="rl">identité</span>
					<div class="ring r2" class:on={layer === 2}>
						<span class="rl">policies</span>
						<div class="ring r3" class:on={layer === 3}>
							<svg width="30" height="34" viewBox="0 0 30 34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
								><rect x="3" y="14" width="24" height="18" rx="4"></rect><path d="M8 14V9a7 7 0 0 1 14 0v5"></path><path d="M15 21v4"></path></svg
							>
						</div>
					</div>
				</div>
			</div>
			{#each doors as d (d.name)}<span class="door" style:left="{d.x}%" style:top="{d.y}%">{d.name}</span>{/each}
		</div>
		<ol class="layers" aria-label={t.layersLabel}>
			{#each layers as [title, text], i (title)}
				<li>
					<button type="button" class="layer" class:on={i === layer} aria-pressed={i === layer} onclick={() => (layer = i)} onmouseenter={() => (layer = i)} onfocus={() => (layer = i)}>
						<span class="lnum rv-mono">0{i + 1}</span><span class="ltxt"><b>{title}</b><span>{text}</span></span>
					</button>
				</li>
			{/each}
		</ol>
	</div>

	<div class="vside">
		<div class="tool">
			<span class="rv-label rv-muted">{t.toolKicker}</span>
			<h3>{t.toolTitle}</h3>
			<p class="rv-muted">{t.toolText}</p>
			<ul>
				{#each t.toolPoints as p, i (p)}<li class:rv-mono={i === 0}>{p}</li>{/each}
			</ul>
		</div>
		<div class="term" bind:this={box} role="img" aria-label={t.termLabel}>
			<div class="bar">
				<i></i><i></i><i></i><span>{t.termTitle}</span>
				{#if done}<button type="button" class="replay" onclick={play}>{t.replay}</button>{/if}
			</div>
			<div class="body" aria-hidden="true">
				{#each term.slice(0, shown) as [kind, line], i (i)}<div class="tl {kind}">{line}</div>{/each}
				<span class="caret"></span>
			</div>
		</div>
	</div>
</div>

<style>
	/* PC large : la cible déborde à gauche de l'écran, les couches s'y raccrochent par des pointillés */
	.vcard {
		display: grid; grid-template-columns: minmax(860px, 1fr) minmax(0, 520px); gap: 32px; align-items: start;
		margin-left: calc(0px - var(--rv-gutter));
	}
	.vbg { position: relative; height: 560px; margin-top: -12px; }
	.target { position: absolute; left: -140px; top: 0; width: 560px; aspect-ratio: 1; color: var(--rv-ink); }
	.ring { position: relative; display: flex; align-items: center; justify-content: center; border: 1px solid var(--rv-line-strong); border-radius: 50%; transition: border-color .3s ease, box-shadow .3s ease; }
	.r0 { width: 100%; height: 100%; }
	.r0::before {
		content: ''; position: absolute; inset: 5px; border-radius: 50%; pointer-events: none;
		background: repeating-conic-gradient(var(--rv-line-strong) 0 .5deg, transparent .5deg 5deg);
		mask: radial-gradient(circle, transparent 0 93%, #000 93.5%);
	}
	.r1 { width: 74%; height: 74%; border-style: dashed; }
	.r2 { width: 66%; height: 66%; }
	.r3 { width: 52%; height: 52%; }
	.ring.on { border-color: var(--rv-turq); border-width: 2px; box-shadow: 0 0 0 6px var(--rv-turq-soft); }
	.r3.on { color: var(--rv-turq-ink); }
	.rl {
		position: absolute; top: 8px; left: 50%; z-index: 1; translate: -50% 0; padding: 0 6px; background: var(--rv-bg);
		font-family: var(--rv-font-mono); font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: var(--rv-muted); white-space: nowrap;
	}
	.r0 > .rl { top: 10px; }
	.door { position: absolute; translate: -50% -50%; padding: 3px 10px; border: 1px solid var(--rv-line-strong); border-radius: var(--rv-radius-xs); background: var(--rv-bg); font-family: var(--rv-font-mono); font-size: 11px; }

	.layers { margin: 0; padding: 0; list-style: none; }
	.layers li { position: absolute; }
	.layers li:nth-child(1) { left: 460px; top: 40px; --len: 138px; }
	.layers li:nth-child(2) { left: 500px; top: 130px; --len: 190px; }
	.layers li:nth-child(3) { left: 500px; top: 230px; --len: 218px; }
	.layers li:nth-child(4) { left: 460px; top: 310px; --len: 261px; }
	.layer { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: baseline; gap: 10px; padding: 8px 12px 8px 0; border: 0; background: transparent; color: var(--rv-ink); font: inherit; text-align: left; cursor: pointer; }
	.layer::before { content: ''; position: absolute; right: 100%; top: 20px; width: var(--len); margin-right: 8px; border-top: 1px dashed var(--rv-line-strong); }
	.layer::after { content: ''; position: absolute; right: calc(100% + 5px + var(--len)); top: 17px; width: 7px; height: 7px; border-radius: 50%; background: var(--rv-line-strong); }
	.layer.on::before { border-top: 1px solid var(--rv-turq); }
	.layer.on::after { background: var(--rv-turq); }
	.lnum { font-size: 12px; color: var(--rv-muted); padding-top: 3px; }
	.ltxt { display: flex; flex-direction: column; gap: 3px; white-space: nowrap; }
	.ltxt b { font-size: 18px; transition: color .2s ease; }
	.ltxt span { font-size: 15px; line-height: 1.4; color: var(--rv-muted); }
	.layer:hover b, .layer.on b, .layer.on .lnum { color: var(--rv-turq-ink); }

	.vside { display: flex; flex-direction: column; gap: 22px; }
	.tool { display: flex; flex-direction: column; gap: 12px; max-width: 30em; }
	h3 { margin: 0; font-size: 26px; line-height: 1.05; letter-spacing: -.035em; font-weight: 800; }
	.tool p { margin: 0; font-size: 16px; line-height: 1.55; text-wrap: pretty; }
	.tool ul { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
	.tool li { display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 600; }
	.tool li::before { content: ''; flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--rv-turq); }

	.term { display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--rv-band-line); border-radius: var(--rv-radius-lg); background: var(--rv-band); color: var(--rv-band-ink); }
	.bar { display: flex; align-items: center; gap: 6px; height: 40px; padding: 0 14px; border-bottom: 1px solid var(--rv-band-line); }
	.bar i { width: 10px; height: 10px; border-radius: 50%; background: var(--rv-rose); }
	.bar i:nth-child(2) { background: var(--rv-ocre); }
	.bar i:nth-child(3) { background: var(--rv-turq); }
	.bar span { margin-left: 8px; font-family: var(--rv-font-mono); font-size: 11px; color: var(--rv-band-muted); }
	.replay { margin-left: auto; min-height: 28px; padding: 0 12px; border: 1px solid var(--rv-band-line); border-radius: var(--rv-radius-xs); background: transparent; color: var(--rv-band-muted); font: inherit; font-size: 12px; cursor: pointer; }
	.replay:hover { color: var(--rv-band-ink); border-color: var(--rv-turq); }
	.body { min-height: 282px; padding: 12px 16px; overflow-x: auto; font-family: var(--rv-font-mono); font-size: 12px; line-height: 1.55; white-space: pre; }
	.tl.cmd::before { content: '❯ '; color: var(--rv-rose); }
	.tl.out, .tl.hint { color: var(--rv-band-muted); }
	.tl.hint { opacity: .7; font-size: 11.5px; }
	.tl.sel, .tl.ok { color: var(--rv-turq); }
	.caret { display: inline-block; width: 8px; height: 15px; vertical-align: middle; background: var(--rv-turq); animation: blink 1s steps(1) infinite; }
	@keyframes blink { 50% { opacity: 0; } }

	/* En dessous de 1280 px, la mise en page à pointillés n'a plus la place : cible centrée, couches en liste, outil dessous */
	@media (max-width: 1279px) {
		.vcard { display: flex; flex-direction: column; align-items: stretch; gap: 40px; margin-left: 0; }
		.vbg { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 24px 48px; height: auto; margin: 0; }
		.target { position: relative; left: 0; width: min(100%, 340px); }
		.layers { flex: 0 1 380px; display: flex; flex-direction: column; gap: 4px; }
		.layers li { position: static; }
		.layer::before, .layer::after { display: none; }
		.ltxt { white-space: normal; }
		.vside { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); gap: 32px; align-items: start; }
	}
	@media (max-width: 760px) {
		.vside { display: flex; }
		h3 { font-size: 30px; }
		.body { min-height: 0; font-size: 11px; }
		.door { font-size: 10px; padding: 2px 6px; }
	}
	@media (prefers-reduced-motion: reduce) { .ring, .ltxt b { transition: none; } .caret { animation: none; } }
</style>
