<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { chat as t } from '$lib/content/ai';
	import Window from './Window.svelte';

	const ALL = t.messages.length;
	// Tout est affiché sans JavaScript ou en animations réduites
	let shown = $state<number>(ALL);
	let typed = $state('');
	let working = $state('');
	let playing = $state(false);
	let log = $state<HTMLElement>();
	let field = $state<HTMLElement>();
	/** la discussion suit le dernier message, sauf si le visiteur remonte lire */
	let follow = true;
	let timer: ReturnType<typeof setTimeout> | undefined;
	let wake: (() => void) | undefined;
	let run = 0;

	const sleep = (ms: number) =>
		new Promise<void>((done) => {
			wake = done;
			timer = setTimeout(done, ms);
		});

	async function down(smooth = true) {
		await tick();
		if (follow) log?.scrollTo({ top: log.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
	}

	async function play() {
		const me = ++run;
		// le premier message est déjà là : la fenêtre ne s'ouvre jamais vide
		shown = 1;
		follow = true;
		playing = true;
		for (const m of t.messages.slice(1)) {
			if (m.by === 'moi') {
				await sleep(700);
				for (let i = 2; i < m.text.length + 2 && me === run; i += 2) {
					typed = m.text.slice(0, i);
					await sleep(34);
					if (field) field.scrollLeft = field.scrollWidth;
				}
				await sleep(350);
			} else {
				working = m.work;
				down();
				await sleep(1500);
			}
			if (me !== run) return;
			typed = working = '';
			if (field) field.scrollLeft = 0;
			shown += 1;
			down();
			await sleep(m.by === 'moi' ? 500 : 700 + m.text.length * 22);
			if (me !== run) return;
		}
		playing = false;
	}

	function stop() {
		run += 1;
		clearTimeout(timer);
		wake?.();
		playing = false;
		typed = working = '';
		shown = ALL;
	}

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		shown = 1;
		const seen = new IntersectionObserver(
			([e]) => {
				if (!e.isIntersecting) return;
				seen.disconnect();
				play();
			},
			{ threshold: 0.4 }
		);
		if (log) seen.observe(log);
		return () => {
			seen.disconnect();
			run += 1;
			clearTimeout(timer);
		};
	});

	const free = () => (follow = false);
</script>

<div class="chat">
	<Window title={t.window}>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
		<div class="log" bind:this={log} role="group" aria-label={t.label} tabindex="0" onwheel={free} ontouchmove={free} onkeydown={free}>
			<ol>
				{#each t.messages.slice(0, shown) as m, i (i)}
					<li class={m.by === 'moi' ? 'me' : 'ai'}>
						{#if m.by === 'moi'}<span class="move">{m.move}</span>{/if}
						<p><span class="rv-sr">{m.by === 'moi' ? t.me : t.ai} : </span>{m.text}</p>
						{#if m.by === 'IA' && m.proof}<span class="proof"><span aria-hidden="true">✓</span> {m.proof}</span>{/if}
						{#if m.by === 'IA' && m.link}<a class="rv-pill" href={m.link.href}>{m.link.label} <span aria-hidden="true">→</span></a>{/if}
					</li>
				{/each}
			</ol>
			{#if working}<p class="work" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span>{working}</p>{/if}
		</div>
		<div class="bar">
			<p class="field" class:on={typed} bind:this={field} aria-hidden="true">{#if typed}{typed}<span class="caret"></span>{:else}{t.placeholder}{/if}</p>
			<button type="button" class="rv-pill" onclick={() => (playing ? stop() : play())}>{playing ? t.all : t.replay}</button>
		</div>
	</Window>
</div>

<style>
	p { margin: 0; }
	/* le bouton sous le chat doit rester visible dès l'arrivée */
	.log { box-sizing: border-box; height: clamp(320px, calc(100svh - 352px), 608px); overflow-y: auto; padding: 24px clamp(14px, 2.4vw, 32px); }
	.log:focus-visible { outline: 2px solid var(--rv-turq-ink); outline-offset: -4px; }
	ol { display: flex; flex-direction: column; gap: 18px; margin: 0; padding: 0; list-style: none; }
	li { display: flex; flex-direction: column; gap: 8px; max-width: min(85%, 34em); animation: show .35s ease both; }
	li p { padding: 12px 16px; border: var(--rv-line-w) solid var(--rv-line); border-radius: 18px; font-size: 17px; line-height: 1.45; text-wrap: pretty; }
	.me { align-self: flex-end; align-items: flex-end; }
	.me p { border-color: var(--rv-ink); border-bottom-right-radius: 4px; background: var(--rv-turq); color: var(--rv-on-accent); }
	.ai { align-self: flex-start; align-items: flex-start; }
	.ai p { border-bottom-left-radius: 4px; background: color-mix(in oklab, var(--rv-violet) 12%, var(--rv-surface)); }
	.move { font-size: 14px; font-weight: 700; color: var(--rv-turq-ink); }
	.proof { font-size: 14px; color: var(--rv-muted); }
	.work { display: flex; align-items: center; gap: 10px; margin-top: 18px; font-size: 15px; color: var(--rv-muted); }
	.dots { display: inline-flex; gap: 4px; }
	.dots i { width: 7px; height: 7px; border-radius: 50%; background: var(--rv-violet-ink); animation: beat 1s ease-in-out infinite; }
	.dots i:nth-child(2) { animation-delay: .15s; }
	.dots i:nth-child(3) { animation-delay: .3s; }

	.bar { display: flex; align-items: center; gap: 12px; padding: 12px; border-top: var(--rv-line-w) solid var(--rv-line); }
	.field { flex: 1; min-width: 0; box-sizing: border-box; height: 44px; padding: 10px 14px; overflow: hidden; white-space: nowrap; border-radius: var(--rv-radius-md); background: var(--rv-bg); color: var(--rv-muted); font-size: 16px; line-height: 1.5; }
	.field.on { color: var(--rv-ink); }
	.caret { display: inline-block; width: 2px; height: 1.1em; margin-left: 2px; vertical-align: -.2em; background: var(--rv-ink); }
	.bar button { flex: none; }

	@keyframes show { from { opacity: 0; transform: translateY(8px); } }
	@keyframes beat { 50% { opacity: .25; } }
	@media (max-width: 1023px) { .log { height: clamp(300px, calc(100svh - 520px), 608px); } }
	@media (max-width: 760px) {
		.log { height: clamp(210px, calc(100svh - 440px), 528px); padding-block: 14px; }
		li { max-width: 92%; }
		li p { font-size: 16px; }
	}
	@media (prefers-reduced-motion: reduce) { li, .dots i { animation: none; } }
</style>
