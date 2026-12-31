<script lang="ts">
	import { onMount } from 'svelte';
	import { chat as t } from '$lib/content/ai';
	import Chat from './Chat.svelte';

	const KEY = 'rv-chat-reduced';
	let bubble = $state<HTMLButtonElement>();
	let shown = $state<number>(t.messages.length);
	/** messages déjà vus au moment de fermer */
	let seen = $state(0);
	// Rendue ouverte par le serveur : la discussion se lit aussi sans JavaScript
	let open = $state(true);
	const unread = $derived(open ? 0 : Math.max(0, shown - seen));
	const news = $derived(unread ? `, ${unread} ${unread > 1 ? t.unread[1] : t.unread[0]}` : '');

	function toggle() {
		seen = shown;
		open = !open;
		if (open) sessionStorage.removeItem(KEY);
		else sessionStorage.setItem(KEY, '1');
	}
	/** Depuis la fenêtre : le clavier repart de la bulle. */
	function close() {
		toggle();
		bubble?.focus({ preventScroll: true });
	}

	onMount(() => {
		if (!sessionStorage.getItem(KEY)) return;
		seen = shown;
		open = false;
	});
</script>

<button type="button" class="bubble" bind:this={bubble} aria-expanded={open} aria-controls="echange" aria-label="{t.label}{news}" onclick={toggle}>
	{#if !open}<span class="label">{t.reopen}</span>{/if}
	<span class="face"><img src="/img/infra/guide.webp" alt="" /></span>
	{#if unread}<span class="badge">{unread}</span>{/if}
</button>

<!-- Pas modale : la page derrière reste visible et utilisable -->
<dialog
	id="echange" class="popup" {open} aria-labelledby="h-echange"
	onkeydown={(e) => {
		if (e.key === 'Escape') close();
	}}
>
	<header>
		<div>
			<h2 id="h-echange">{t.title}</h2>
			<p class="rv-muted">{t.line} <a class="rv-ulink" href={t.result.href}>{t.result.label} <span aria-hidden="true">→</span></a></p>
		</div>
		<button type="button" class="x" aria-label={t.close} onclick={close}>
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
		</button>
	</header>
	<Chat bind:shown />
</dialog>

<style>
	.popup {
		position: fixed; inset: auto 20px 104px auto; z-index: 6; box-sizing: border-box; flex-direction: column;
		width: 440px; max-width: none; height: min(600px, calc(100dvh - 184px)); max-height: none; margin: 0; padding: 0; overflow: hidden;
		border: var(--rv-line-w) solid var(--rv-ink); border-radius: var(--rv-radius-md); box-shadow: 4px 4px 0 var(--rv-hard);
		background: var(--rv-surface); color: var(--rv-ink); transform-origin: calc(100% - 32px) calc(100% + 40px); animation: grow .24s ease-out both;
	}
	.popup[open] { display: flex; }
	header { display: flex; align-items: center; gap: 12px; padding: 8px 8px 8px 16px; border-bottom: var(--rv-line-w) solid var(--rv-line); }
	header div { flex: 1; min-width: 0; }
	h2 { margin: 0; font-size: 18px; line-height: 1.15; font-weight: 800; letter-spacing: -.02em; }
	header p { display: flex; flex-wrap: wrap; align-items: center; gap: 0 10px; margin: 0; font-size: 14px; }
	header a { padding: 5px 0 3px; color: var(--rv-ink); }
	.x { flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: var(--rv-line-w) solid var(--rv-line); border-radius: 50%; background: transparent; color: var(--rv-ink); cursor: pointer; }
	.x:hover { border-color: var(--rv-ink); background: color-mix(in oklab, var(--rv-turq) 18%, transparent); }
	.x svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }

	.bubble { position: fixed; right: 20px; bottom: 20px; z-index: 6; display: flex; align-items: center; gap: 10px; padding: 0; border: 0; border-radius: 999px; background: none; color: var(--rv-ink); font: inherit; cursor: pointer; }
	.face { box-sizing: border-box; display: block; width: 64px; height: 64px; overflow: hidden; border: var(--rv-line-w) solid var(--rv-ink); border-radius: 50%; background: var(--rv-turq); box-shadow: 3px 3px 0 var(--rv-hard); transition: transform .2s ease; }
	.face img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }
	.bubble:hover .face { transform: translateY(-3px); }
	.label { padding: 8px 14px; border: var(--rv-line-w) solid var(--rv-ink); border-radius: 999px; background: var(--rv-surface); font-size: 15px; font-weight: 600; }
	.badge { position: absolute; top: -4px; right: -4px; display: grid; place-items: center; min-width: 24px; height: 24px; box-sizing: border-box; padding: 0 6px; border-radius: 999px; background: var(--rv-ink); color: var(--rv-bg); font-size: 13px; font-weight: 700; }
	@keyframes grow { from { transform: scale(.2); opacity: 0; } }

	@media (max-width: 760px) {
		/* le titre de la page reste visible au-dessus */
		.popup { inset: auto 12px 92px; width: auto; height: min(520px, calc(100dvh - 270px)); }
		.bubble { right: 12px; bottom: 14px; }
		.label { display: none; }
	}
	@media (prefers-reduced-motion: reduce) { .popup { animation: none; } .face { transition: none; } }
	/* Sans JavaScript : la discussion s'affiche dans la page, au-dessus des outils */
	@media (scripting: none) {
		.popup { position: static; width: auto; height: auto; margin: 16px var(--rv-gutter); }
		.x, .bubble { display: none; }
	}
</style>
