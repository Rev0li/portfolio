<script lang="ts">
	import { onMount } from 'svelte';
	import { infraPage, steps } from '$lib/content/infra';

	const t = infraPage.scene;
	const LAST = steps.length - 1;
	const STEP_MS = 5000;
	const pctX = (v: number) => `${((v / 1200) * 100).toFixed(2)}%`;
	const pctY = (v: number) => `${((v / 500) * 100).toFixed(2)}%`;

	const paths = [
		'M200 380C230 340 260 320 290 305',
		'M380 270C395 250 410 235 425 222',
		'M490 220C520 225 535 240 540 255',
		'M585 270C600 320 620 380 650 410',
		'M760 420C850 410 900 380 935 320',
		'M1008 262C1025 260 1030 222 1040 222M1008 262L1040 260M1008 262C1025 264 1030 298 1040 298'
	];
	// étape, image, gauche, bas, largeur (% de la scène)
	const sprites = [
		[0, 'nuage', 15.42, 64.4, 6.67], [1, 'torii', 28.17, 60, 9.33], [2, 'caddy', 37.92, 45, 7.58],
		[3, 'rev0auth', 46.5, 56, 5.33], [4, 'tunnel', 58.33, 91, 9.17], [5, 'nas', 79.17, 63, 9.67],
		[6, 'musique', 88.33, 48, 3], [6, 'fichiers', 88.33, 55.6, 3], [6, 'films', 88.33, 63.2, 3]
	] as const;

	let k = $state(0);
	let returning = $state(false);
	let playing = $state(false);
	let wrap = $state<HTMLElement>();

	const angle = $derived.by(() => {
		if (k === 0 || returning) return 0;
		const [x, y] = steps[k].plane;
		const [px, py] = steps[k - 1].plane;
		return (Math.atan2(y - py, x - px) * 90) / Math.PI;
	});
	const at = $derived(steps[returning ? 0 : k].plane);

	function next() {
		if (k < LAST) k += 1;
		else if (!returning) returning = true;
		else {
			returning = false;
			k = 0;
		}
	}
	/** Choix du visiteur : la lecture s'arrête sur l'étape demandée. */
	function go(i: number) {
		playing = false;
		returning = false;
		k = i;
	}

	onMount(() => {
		playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
	$effect(() => {
		if (!playing) return;
		const id = setInterval(next, STEP_MS);
		return () => clearInterval(id);
	});
	// Petit écran : la scène est plus large que l'écran, elle suit l'avion
	$effect(() => {
		const x = at[0] / 1200;
		if (!wrap || wrap.scrollWidth <= wrap.clientWidth) return;
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		wrap.scrollTo({ left: x * wrap.scrollWidth - wrap.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
	});
</script>

<section class="demo" aria-label={infraPage.faces.demo}>
	<div class="wrap" bind:this={wrap}>
		<div class="scene" role="group" aria-label={t.label}>
			<img class="bg day" src="/img/infra/jour.webp" alt="" />
			<img class="bg night" src="/img/infra/soir.webp" alt="" />
			<svg viewBox="0 0 1200 500" aria-hidden="true">
				{#each paths as d, i (d)}<path class="sg" class:on={i + 1 <= k} {d} />{/each}
			</svg>
			<!-- Les étiquettes portent le clic au clavier ; les dessins l'ajoutent à la souris -->
			{#each sprites as [step, img, left, top, width] (img)}
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
				<img class="el" class:on={step === k && k > 0} src="/img/infra/{img}.webp" alt="" style="left:{left}%;top:{top}%;width:{width}%" onclick={() => go(step)} />
			{/each}
			{#each steps as s, i (s.name)}
				<button
					type="button" class="pin" class:ok={i < k} class:cur={i === k} class:end={i === LAST}
					style="left:{pctX(s.pin[0])};top:{pctY(s.pin[1])}"
					aria-label="{s.name}, {s.sub}" aria-current={i === k ? 'step' : undefined} onclick={() => go(i)}
				><b>{s.name}</b><span class="sub">{s.sub}</span></button>
			{/each}
			<div class="pkt" class:reset={k === 0} class:back={returning} style="left:{pctX(at[0])};top:{pctY(at[1] - 30)}" aria-hidden="true">
				<svg class="plane" viewBox="0 0 28 22" style="transform:rotate({angle.toFixed(1)}deg) rotate(25deg)">
					<path class="pl-a" d="M2 10L26 2L17 20L12 13Z" /><path class="pl-b" d="M26 2L12 13L13 19Z" />
				</svg>
			</div>
			<img class="guide" src="/img/infra/guide.webp" alt="" />
		</div>
	</div>
	<div class="cap">
		<!-- annoncé seulement quand le visiteur choisit une étape, pas pendant la lecture -->
		<div aria-live={playing ? 'off' : 'polite'}>
			{#key k}<p>{k === 0 ? `${t.hello} ` : ''}{steps[k].text}{#if steps[k].demo}{' '}<a class="rv-ulink" href={steps[k].demo?.href}>{steps[k].demo?.label} <span aria-hidden="true">→</span></a>{/if}</p>{/key}
		</div>
		<button type="button" class="toggle" onclick={() => (playing = !playing)}>
			<span aria-hidden="true">{playing ? '❚❚' : '▶'}</span> {playing ? t.pause : t.play}
		</button>
	</div>
</section>

<style>
	.demo { position: relative; overflow: hidden; }
	.wrap { overflow: hidden; }
	.scene { position: relative; aspect-ratio: 1200 / 500; width: 100%; max-height: none; margin: 0 auto; overflow: hidden; }
	.bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; user-select: none; }
	.day { transition: filter 1.4s ease-in-out; }
	.night { opacity: 0; transition: opacity 1.6s ease-in-out; }
	:global([data-theme='dark']) .night { opacity: 1; }
	.cap { --halo: rgba(255, 255, 255, .95); }
	:global([data-theme='dark']) .cap { --halo: rgba(10, 8, 20, .85); }
	@media (prefers-color-scheme: dark) {
		:global(:root:not([data-theme='light'])) .night { opacity: 1; }
		:global(:root:not([data-theme='light'])) .cap { --halo: rgba(10, 8, 20, .85); }
	}
	.scene > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
	.sg { fill: none; stroke: var(--rv-muted); stroke-width: 1.5; stroke-dasharray: 1 6; stroke-linecap: round; opacity: .6; transition: stroke .4s ease, opacity .4s ease; }
	.sg.on { stroke: var(--rv-turq-ink); stroke-width: 2; stroke-dasharray: 5 5; opacity: 1; }
	.el { position: absolute; z-index: 1; height: auto; transform: translate(-50%, -100%); transform-origin: 50% 100%; cursor: pointer; user-select: none; transition: filter .3s ease, transform .3s ease; }
	.el.on { filter: drop-shadow(0 0 10px color-mix(in oklab, var(--rv-turq) 55%, transparent)); transform: translate(-50%, -100%) scale(1.06); }
	.pin {
		position: absolute; z-index: 2; transform: translateX(-50%); display: inline-flex; flex-direction: column; align-items: center; justify-content: center;
		min-height: 32px; padding: 3px 11px; border: var(--rv-line-w) solid var(--rv-glass-line); border-radius: 999px;
		background: var(--rv-glass-strong); backdrop-filter: blur(8px); color: var(--rv-ink); font: inherit; line-height: 1.2; white-space: nowrap; cursor: pointer;
		transition: background-color .25s ease, border-color .25s ease;
	}
	.pin b { font-size: 12.5px; font-weight: 600; }
	.sub { display: none; font-size: 11.5px; }
	.pin:hover .sub, .pin.cur .sub { display: block; }
	.pin:hover { z-index: 4; }
	.pin.ok { border-color: var(--rv-turq-ink); }
	.pin.cur { z-index: 3; min-height: 44px; padding: 4px 14px; border-color: var(--rv-ink); background: var(--rv-turq); color: var(--rv-on-accent); box-shadow: 2px 2px 0 var(--rv-hard); }
	.pin.cur b { font-size: 14px; font-weight: 700; }
	.pkt { position: absolute; z-index: 3; width: 56px; height: 44px; transform: translate(-50%, -50%); pointer-events: none; transition: left 1.5s cubic-bezier(.45, 0, .35, 1), top 1.5s cubic-bezier(.45, 0, .35, 1); animation: bob 1.6s ease-in-out infinite; }
	.plane { display: block; width: 100%; height: 100%; overflow: visible; transition: transform .9s ease-in-out; filter: drop-shadow(1px 2px 0 var(--rv-hard)); }
	.pkt.reset, .pkt.reset .plane, .pkt.back, .pkt.back .plane { transition: none; }
	.pl-a { fill: var(--rv-surface); stroke: var(--rv-ink); stroke-width: 1.25; stroke-linejoin: round; }
	.pl-b { fill: var(--rv-turq); stroke: var(--rv-ink); stroke-width: 1.25; stroke-linejoin: round; }
	.pkt.back { animation: flyback 3.6s linear forwards; }
	.pkt.back .plane { animation: loopback 3.6s linear forwards; }
	.guide { position: absolute; z-index: 3; left: 14.17%; top: 80%; width: clamp(42px, 5%, 72px); height: auto; transform: translate(-50%, -100%); pointer-events: none; filter: drop-shadow(1px 2px 0 var(--rv-hard)); }
	.cap { position: absolute; z-index: 4; left: 46.8%; top: 9%; width: 25%; text-align: center; text-shadow: 0 0 14px var(--halo), 0 0 4px var(--halo), 0 0 1px var(--halo); }
	.cap p { margin: 0 0 10px; min-height: 4.2em; font-size: 17px; line-height: 1.4; font-weight: 600; text-wrap: pretty; animation: capin .7s ease; }
	.toggle { min-height: 36px; padding: 0 14px; border: var(--rv-line-w) solid var(--rv-glass-line); border-radius: 999px; background: var(--rv-glass-strong); color: var(--rv-ink); font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; }
	.toggle:hover { border-color: var(--rv-turq-ink); }
	@keyframes capin { from { opacity: 0; transform: translateY(6px); } }
	@keyframes bob { 50% { transform: translate(-50%, calc(-50% - 4px)); } }
	/* Retour de l’avion : trajectoire de la planche */
	@keyframes flyback{0.00%{left:88.33%;top:37.00%}2.78%{left:88.55%;top:37.21%}5.56%{left:89.16%;top:37.93%}8.33%{left:90.06%;top:39.43%}11.11%{left:91.09%;top:42.01%}13.89%{left:92.06%;top:45.82%}16.67%{left:92.75%;top:50.83%}19.44%{left:92.96%;top:56.84%}22.22%{left:92.51%;top:63.47%}25.00%{left:91.20%;top:70.10%}27.78%{left:88.96%;top:75.92%}30.56%{left:85.94%;top:80.20%}33.33%{left:82.40%;top:82.71%}36.11%{left:78.58%;top:83.94%}38.89%{left:74.60%;top:84.84%}41.67%{left:70.52%;top:85.52%}44.44%{left:66.35%;top:86.05%}47.22%{left:62.12%;top:86.43%}50.00%{left:57.87%;top:86.69%}52.78%{left:53.62%;top:86.84%}55.56%{left:49.39%;top:86.88%}58.33%{left:45.22%;top:86.82%}61.11%{left:41.12%;top:86.64%}63.89%{left:37.13%;top:86.34%}66.67%{left:33.28%;top:85.90%}69.44%{left:29.58%;top:85.28%}72.22%{left:26.09%;top:84.39%}75.00%{left:22.84%;top:82.89%}77.78%{left:19.94%;top:80.48%}80.56%{left:17.48%;top:77.28%}83.33%{left:15.58%;top:73.33%}86.11%{left:14.61%;top:68.66%}88.89%{left:15.38%;top:64.83%}91.67%{left:16.75%;top:63.47%}94.44%{left:17.84%;top:63.08%}97.22%{left:18.52%;top:63.01%}100.00%{left:18.75%;top:63.00%}}
	@keyframes loopback{0.00%{transform:rotate(21.1deg) scaleY(1.00) rotate(25deg)}2.78%{transform:rotate(23.2deg) scaleY(1.00) rotate(25deg)}5.56%{transform:rotate(29.5deg) scaleY(1.00) rotate(25deg)}8.33%{transform:rotate(39.4deg) scaleY(1.00) rotate(25deg)}11.11%{transform:rotate(51.9deg) scaleY(1.00) rotate(25deg)}13.89%{transform:rotate(65.2deg) scaleY(1.00) rotate(25deg)}16.67%{transform:rotate(77.9deg) scaleY(0.52) rotate(25deg)}19.44%{transform:rotate(92.0deg) scaleY(-0.09) rotate(25deg)}22.22%{transform:rotate(107.2deg) scaleY(-0.74) rotate(25deg)}25.00%{transform:rotate(124.1deg) scaleY(-1.00) rotate(25deg)}27.78%{transform:rotate(141.0deg) scaleY(-1.00) rotate(25deg)}30.56%{transform:rotate(157.2deg) scaleY(-1.00) rotate(25deg)}33.33%{transform:rotate(169.6deg) scaleY(-1.00) rotate(25deg)}36.11%{transform:rotate(173.7deg) scaleY(-1.00) rotate(25deg)}38.89%{transform:rotate(175.4deg) scaleY(-1.00) rotate(25deg)}41.67%{transform:rotate(176.5deg) scaleY(-1.00) rotate(25deg)}44.44%{transform:rotate(177.5deg) scaleY(-1.00) rotate(25deg)}47.22%{transform:rotate(178.2deg) scaleY(-1.00) rotate(25deg)}50.00%{transform:rotate(178.8deg) scaleY(-1.00) rotate(25deg)}52.78%{transform:rotate(179.5deg) scaleY(-1.00) rotate(25deg)}55.56%{transform:rotate(180.1deg) scaleY(-1.00) rotate(25deg)}58.33%{transform:rotate(180.7deg) scaleY(-1.00) rotate(25deg)}61.11%{transform:rotate(181.4deg) scaleY(-1.00) rotate(25deg)}63.89%{transform:rotate(182.2deg) scaleY(-1.00) rotate(25deg)}66.67%{transform:rotate(183.3deg) scaleY(-1.00) rotate(25deg)}69.44%{transform:rotate(184.8deg) scaleY(-1.00) rotate(25deg)}72.22%{transform:rotate(187.8deg) scaleY(-1.00) rotate(25deg)}75.00%{transform:rotate(195.0deg) scaleY(-1.00) rotate(25deg)}77.78%{transform:rotate(203.6deg) scaleY(-1.00) rotate(25deg)}80.56%{transform:rotate(214.2deg) scaleY(-1.00) rotate(25deg)}83.33%{transform:rotate(229.4deg) scaleY(-1.00) rotate(25deg)}86.11%{transform:rotate(264.9deg) scaleY(-0.22) rotate(25deg)}88.89%{transform:rotate(324.3deg) scaleY(1.00) rotate(25deg)}91.67%{transform:rotate(347.3deg) scaleY(1.00) rotate(25deg)}94.44%{transform:rotate(355.2deg) scaleY(1.00) rotate(25deg)}97.22%{transform:rotate(359.2deg) scaleY(1.00) rotate(25deg)}100.00%{transform:rotate(359.7deg) scaleY(1.00) rotate(25deg)}}
	@media (max-width: 1100px) {
		.wrap { overflow-x: auto; scrollbar-width: none; }
		.scene { width: max(100%, 1000px); }
		.cap { position: static; width: auto; padding: 20px var(--rv-gutter) 0; text-shadow: none; }
		.cap p { max-width: 34em; margin-inline: auto; }
		.toggle { min-height: 44px; border-color: var(--rv-line); }
		.pin { min-height: 44px; }
	}
	@media (prefers-reduced-motion: reduce) {
		.pkt, .pkt.back, .pkt.back .plane, .cap p { animation: none; }
		.pkt, .plane, .bg, .el, .pin { transition: none; }
	}
</style>
