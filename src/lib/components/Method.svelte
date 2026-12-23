<script lang="ts">
	import { method } from '$lib/content/home';
	import GithubStats from './GithubStats.svelte';
	import NextQuestion from './NextQuestion.svelte';
	import Window from './Window.svelte';

	let current = $state(0);
</script>

<section id="methode" class="rv-sec rv-hair screen compact" aria-labelledby="h-methode">
	<div class="head">
		<span class="rv-label rv-muted">{method.number}</span>
		<h2 id="h-methode" class="rv-h2">{method.title}</h2>
		<p class="sub">{method.sub}</p>
	</div>

	<div class="proof">
		<Window title={method.window}>
			<!-- PC : étapes à gauche, contenu à droite. Mobile : le contenu s'ouvre sous l'étape. -->
			<ol class="steps">
				{#each method.steps as step, i (step.name)}
					<li class={step.by === 'moi' ? 'me' : 'ai'}>
						<button type="button" class="step" class:on={i === current} aria-expanded={i === current} aria-controls="step-{i}" onclick={() => (current = i)}>
							<span class="rv-mono n">{i + 1}</span>
							<span class="name">{step.name}</span>
							<span class="rv-label by">{step.by}</span>
						</button>
						<div class="panel" id="step-{i}" hidden={i !== current}>
							<p class="text">{step.text}</p>
							<p class="note rv-muted">{step.note}</p>
							{#if step.links}
								<p class="links">
									{#each step.links as { label, href } (href)}<a class="rv-ulink" {href}>{label} <span aria-hidden="true">↗</span></a>{/each}
								</p>
							{/if}
						</div>
					</li>
				{/each}
			</ol>
		</Window>
		<GithubStats />
	</div>

	<NextQuestion href="#histoire" question={method.next.question} label={method.next.label} />
</section>

<style>
	.head { display: flex; flex-direction: column; gap: 12px; }
	.sub { margin: 0; font-size: 19px; letter-spacing: -.01em; }
	.proof { display: flex; flex-direction: column; gap: clamp(20px, 2.6vh, 40px); }

	.me { --who: var(--rv-turq); --who-ink: var(--rv-turq-ink); }
	.ai { --who: var(--rv-violet); --who-ink: var(--rv-violet-ink); }
	.steps {
		margin: 0; padding: 12px; list-style: none;
		display: grid; grid-template-columns: minmax(260px, 1fr) minmax(0, 2.2fr); grid-template-rows: repeat(5, auto);
		gap: 4px 12px; align-content: start;
	}
	.steps li { display: contents; }
	.step {
		grid-column: 1; display: flex; align-items: center; gap: 14px;
		min-height: clamp(44px, 5.7vh, 52px); padding: 0 14px;
		border: 0; border-radius: var(--rv-radius-sm); background: transparent; color: var(--rv-ink);
		font: inherit; font-size: 16px; font-weight: 600; text-align: left; cursor: pointer;
	}
	.step:hover { background: color-mix(in oklab, var(--who) 18%, transparent); }
	.step.on { background: var(--rv-ink); color: var(--rv-bg); }
	.n { font-size: 13px; font-weight: 400; opacity: .6; }
	.name { flex: 1; }
	.by { color: var(--who-ink); }
	.step.on .by { color: inherit; opacity: .7; }

	.panel {
		grid-column: 2; grid-row: 1 / -1;
		display: flex; flex-direction: column; justify-content: center; gap: 16px;
		padding: 24px clamp(24px, 4vw, 56px); border-radius: var(--rv-radius-md);
		background: color-mix(in oklab, var(--who) 10%, var(--rv-surface));
		animation: show .25s ease both;
	}
	.panel[hidden] { display: none; }
	.panel p { margin: 0; }
	.text { font-size: 28px; line-height: 1.25; letter-spacing: -.02em; font-weight: 600; text-wrap: balance; }
	.note { font-size: 16px; line-height: 1.5; }
	.links { display: flex; flex-wrap: wrap; gap: 8px 24px; }
	@keyframes show { from { opacity: 0; transform: translateY(6px); } }

	@media (max-width: 760px) {
		.head { gap: 10px; }
		.sub { font-size: 17px; line-height: 1.4; }
		.steps { display: flex; flex-direction: column; padding: 8px; }
		.step { gap: 12px; min-height: 52px; padding: 0 12px; }
		.panel { gap: 10px; padding: 16px 14px; }
		.text { font-size: 20px; }
		.note { font-size: 15px; }
	}
	@media (prefers-reduced-motion: reduce) { .panel { animation: none; } }
</style>
