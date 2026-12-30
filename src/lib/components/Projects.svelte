<script lang="ts">
	import { onDestroy } from 'svelte';
	import { isAiming, type Point } from '$lib/aim';
	import { projects, type Project } from '$lib/content/home';
	import DemoPreview from './DemoPreview.svelte';
	import NextQuestion from './NextQuestion.svelte';
	import Window from './Window.svelte';

	let current = $state(0);
	const p = $derived(projects.items[current]);

	// Cône de visée : voir $lib/aim
	const PAUSE_MS = 300; // la souris n'avance plus vers la fenêtre : elle choisit la ligne
	let from: Point = { x: 0, y: 0 }; // dernier point sur la ligne choisie
	let furthest = 0;
	let pending: number | null = null;
	let timer: ReturnType<typeof setTimeout> | undefined;
	let demoEl: HTMLElement;
	let listEl: HTMLElement;

	function pick(i: number) {
		clearTimeout(timer);
		pending = null;
		current = i;
	}
	function wait(i: number) {
		clearTimeout(timer);
		timer = setTimeout(() => pick(i), PAUSE_MS);
	}
	function onMove(e: MouseEvent) {
		const now = { x: e.clientX, y: e.clientY };
		if (pending === null) from = now;
		else if (!isAiming(from, now, demoEl.getBoundingClientRect())) {
			pick(pending);
			from = now;
		} else if (now.x > furthest) {
			furthest = now.x;
			wait(pending);
		}
	}
	function onLeave() {
		clearTimeout(timer);
		pending = null;
	}
	function onEnter(i: number, e: MouseEvent) {
		if (i === current) return onLeave();
		// Arrivée depuis l'extérieur de la liste : aucune ligne à protéger
		const inside = e.relatedTarget instanceof Node && listEl.contains(e.relatedTarget);
		if (!inside || !isAiming(from, { x: e.clientX, y: e.clientY }, demoEl.getBoundingClientRect())) return pick(i);
		pending = i;
		furthest = e.clientX;
		wait(i);
	}
	onDestroy(() => clearTimeout(timer));
</script>

<section id="projets" class="rv-sec rv-hair screen compact" aria-labelledby="h-projets">
	<div class="head">
		<div class="title">
			<span class="rv-label rv-muted">{projects.number}</span>
			<h2 id="h-projets" class="rv-h2">{projects.title}</h2>
		</div>
		<p class="sub rv-muted">{projects.sub}</p>
	</div>

	{#snippet answer(q: Project)}
		<div class="who">
			<span class="rv-label rv-muted">{projects.solutionLabel}</span>
			<p class="pitch">{q.solution}</p>
		</div>
		<div class="cta">
			<a class="rv-pill" class:gel={q.n === p.n} href={q.href}>{q.cta} <span aria-hidden="true">→</span></a>
			{#if q.parts}
				<span class="parts" role="group" aria-label={projects.partsLabel}>
					{#each q.parts as { label, href } (href)}<a class="rv-ulink" {href}>{label}</a>{/each}
				</span>
			{/if}
		</div>
	{/snippet}

	<!-- Mobile et tablette : une fenêtre par projet, tout est visible sans survol -->
	<div class="mob cards">
		{#each projects.items as item (item.n)}
			<article class="rv-win">
				<div class="rv-win-bar" aria-hidden="true">
					<span class="rv-gels"><span class="rv-gel rose"></span><span class="rv-gel ocre"></span><span class="rv-gel"></span></span>
					<span class="rv-win-title"><span>{item.app}</span></span>
				</div>
				<div class="card">
					<span class="rv-label rv-muted">{item.n} · {item.kind}</span>
					<h3 class="name">{item.name}</h3>
					<p class="problem"><span class="rv-sr">{projects.problemLabel} : </span>{item.problem}</p>
					{@render answer(item)}
				</div>
			</article>
		{/each}
	</div>

	<div class="proj desk">
		<ol class="list" bind:this={listEl} aria-label={projects.listLabel} onmousemove={onMove} onmouseleave={onLeave}>
			{#each projects.items as item, i (item.n)}
				<li>
					<button
						type="button"
						class="row"
						class:on={i === current}
						aria-pressed={i === current}
						aria-controls="demo-app"
						onclick={() => pick(i)}
						onfocus={() => pick(i)}
						onmouseenter={(e) => onEnter(i, e)}
					>
						<span class="rv-px n">{item.n}</span>
						<span class="txt"><span class="name">{item.name}</span><span class="line"><span class="rv-sr">{projects.problemLabel} : </span>{item.problem}</span></span>
						<span class="arrow" aria-hidden="true">→</span>
					</button>
				</li>
			{/each}
		</ol>

		<div class="demo-col" bind:this={demoEl}>
			<Window title="demo.app — {p.app}">
				<div id="demo-app" aria-live="polite">
					<DemoPreview kind={p.preview} />
					<div class="foot">
						<span class="rv-label rv-muted">[ {p.n} / 0{projects.items.length} ] {p.kind}</span>
						{@render answer(p)}
					</div>
				</div>
			</Window>
		</div>
	</div>

	<p class="bonus">{projects.bonus.text} <a class="rv-ulink" href={projects.bonus.href}>{projects.bonus.label} <span aria-hidden="true">→</span></a></p>

	<NextQuestion href="#histoire" question={projects.next.question} label={projects.next.label} />
</section>

<style>
	.head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; }
	.title { display: flex; flex-direction: column; gap: 12px; }
	.sub { margin: 0; max-width: 24em; font-size: 19px; letter-spacing: -.01em; }
	.proj { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 56px; align-items: start; }
	.list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; border-bottom: var(--rv-line-w) solid var(--rv-line); }
	.row {
		width: 100%; display: grid; grid-template-columns: 52px minmax(0, 1fr) 28px; gap: 16px; align-items: center;
		padding: clamp(18px, 3.4vh, 38px) 16px; border: 0; border-top: var(--rv-line-w) solid var(--rv-line);
		background: transparent; color: var(--rv-ink); font: inherit; text-align: left; cursor: pointer;
		transition: background-color var(--rv-dur) var(--rv-ease), color var(--rv-dur) var(--rv-ease);
	}
	.n { font-size: 20px; color: var(--rv-turq-ink); }
	.txt { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
	.name { margin: 0; font-size: clamp(28px, 4vh, 38px); font-weight: 800; letter-spacing: -.035em; line-height: 1.05; }
	.line { font-size: 18px; line-height: 1.4; color: var(--rv-muted); text-wrap: balance; }
	.arrow { font-size: 22px; opacity: 0; transform: translateX(-6px); transition: opacity var(--rv-dur) var(--rv-ease), transform var(--rv-dur) var(--rv-ease); }
	.row:hover { background: color-mix(in oklab, var(--rv-turq) 14%, transparent); }
	.row.on { background: var(--rv-turq); color: var(--rv-on-accent); }
	.row.on .n, .row.on .line { color: inherit; }
	.row.on .arrow { opacity: 1; transform: none; }
	.demo-col { position: sticky; top: 120px; }
	.foot { display: flex; flex-direction: column; gap: clamp(12px, 2vh, 20px); padding: clamp(14px, 2.2vh, 22px) 24px clamp(16px, 2.4vh, 24px); }
	.parts { display: inline-flex; flex-wrap: wrap; gap: 4px 20px; font-size: 15px; }
	.parts a { display: inline-flex; align-items: center; min-height: 44px; }
	.bonus { margin: 0; font-size: 16px; }
	.bonus a { display: inline-block; padding: 10px 0; }
	.who { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
	.pitch { margin: 0; font-size: 19px; line-height: 1.4; letter-spacing: -.01em; text-wrap: pretty; }
	.cta { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }

	/* Mobile et tablette */
	.mob { display: none; }
	.cards { flex-direction: column; gap: 20px; }
	.card { display: flex; flex-direction: column; gap: 14px; padding: 20px 18px; }
	.problem { margin: 0; font-size: 18px; line-height: 1.4; color: var(--rv-muted); }
	.card .who { padding-top: 14px; border-top: var(--rv-line-w) solid var(--rv-line); }
	.card .pitch { font-size: 17px; }
	@media (max-width: 1023px) {
		.desk { display: none; }
		.mob { display: flex; }
	}
	@media (min-width: 761px) and (max-width: 1023px) { .card { padding: 28px; } }
	@media (max-width: 760px) {
		.head { flex-direction: column; align-items: stretch; gap: 10px; }
		.title { gap: 10px; }
		.sub { font-size: 16px; line-height: 1.4; max-width: none; }
		.card .cta .rv-pill { width: 100%; box-sizing: border-box; }
	}
	@media (prefers-reduced-motion: reduce) { .row, .arrow { transition: none; } }
</style>
