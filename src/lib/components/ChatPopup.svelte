<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { chat as t } from '$lib/content/ai';
	import Chat from './Chat.svelte';

	const KEY = 'rv-chat-reduced';
	let popup = $state<HTMLDialogElement>();
	let bubble = $state<HTMLButtonElement>();
	let reduced = $state(false);
	let shown = $state<number>(t.messages.length);
	/** messages déjà vus au moment de réduire */
	let seen = $state(0);
	const unread = $derived(reduced ? Math.max(0, shown - seen) : 0);

	const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
	const small = { transform: 'scale(.08)', opacity: 0 };
	const full = { transform: 'none', opacity: 1 };

	function open(animate = true) {
		if (!popup) return;
		reduced = false;
		popup.removeAttribute('open'); // ouverte par le serveur : on la rouvre en vraie fenêtre modale
		popup.showModal();
		popup.focus();
		if (animate && !calm()) popup.animate([small, full], { duration: 260, easing: 'ease-out' });
	}

	async function reduce() {
		if (!popup?.open || reduced) return;
		seen = shown;
		reduced = true;
		sessionStorage.setItem(KEY, '1');
		if (!calm()) await popup.animate([full, small], { duration: 220, easing: 'ease-in' }).finished;
		popup.close();
		await tick();
		bubble?.focus({ preventScroll: true });
	}

	onMount(() => {
		if (sessionStorage.getItem(KEY)) {
			popup?.removeAttribute('open');
			seen = shown;
			reduced = true;
		} else open(false);
	});
</script>

<!-- Rendue ouverte : la discussion se lit aussi sans JavaScript, dans la page -->
<dialog
	open class="popup" bind:this={popup} tabindex="-1" aria-labelledby="h-echange"
	oncancel={(e) => {
		e.preventDefault();
		reduce();
	}}
>
	<header>
		<img src="/img/infra/guide.webp" alt="" />
		<div>
			<h2 id="h-echange">{t.title}</h2>
			<p class="rv-muted">{t.line}</p>
		</div>
		<button type="button" class="rv-pill" onclick={reduce}>{t.reduce}</button>
	</header>
	<Chat bind:shown />
	<footer><button type="button" class="rv-pill gel" onclick={reduce}>{t.next}</button></footer>
</dialog>

{#if reduced}
	<button type="button" class="bubble" bind:this={bubble} onclick={() => open()}>
		<span class="label">{t.reopen}</span>
		<span class="face"><img src="/img/infra/guide.webp" alt="" /></span>
		{#if unread}<span class="badge">{unread}<span class="rv-sr"> {unread > 1 ? t.unread[1] : t.unread[0]}</span></span>{/if}
	</button>
{/if}

<style>
	.popup {
		position: fixed; inset: 0; z-index: 20; box-sizing: border-box; flex-direction: column;
		width: 100%; max-width: none; height: 100dvh; max-height: none; margin: 0; padding: 0; border: 0;
		background: var(--rv-surface); color: var(--rv-ink); transform-origin: calc(100% - 52px) calc(100% - 52px);
	}
	.popup[open] { display: flex; }
	.popup:focus { outline: none; }
	:global(html:has(.popup[open])) { overflow: hidden; }

	header { display: flex; align-items: center; gap: 14px; padding: 12px var(--rv-gutter); border-bottom: var(--rv-line-w) solid var(--rv-line); }
	header div { flex: 1; min-width: 0; }
	header img, .face { width: 48px; height: 48px; border: var(--rv-line-w) solid var(--rv-ink); border-radius: 50%; background: var(--rv-turq); object-fit: cover; object-position: 50% 0; }
	header img { flex: none; box-sizing: border-box; }
	header button { flex: none; }
	h2 { margin: 0; font-size: 22px; line-height: 1.15; font-weight: 800; letter-spacing: -.02em; text-wrap: balance; }
	header p { margin: 2px 0 0; font-size: 15px; }
	footer { display: flex; justify-content: center; padding: 4px var(--rv-gutter) max(16px, env(safe-area-inset-bottom)); }

	.bubble { position: fixed; right: 20px; bottom: max(20px, env(safe-area-inset-bottom)); z-index: 6; display: flex; align-items: center; gap: 10px; padding: 0; border: 0; background: none; color: var(--rv-ink); font: inherit; cursor: pointer; animation: pop .3s ease both; }
	.face { box-sizing: border-box; display: block; width: 64px; height: 64px; overflow: hidden; box-shadow: 3px 3px 0 var(--rv-hard); transition: transform .2s ease; }
	.face img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }
	.bubble:hover .face { transform: translateY(-3px); }
	.label { padding: 8px 14px; border: var(--rv-line-w) solid var(--rv-ink); border-radius: 999px; background: var(--rv-surface); font-size: 15px; font-weight: 600; }
	.badge { position: absolute; top: -4px; right: -4px; display: grid; place-items: center; min-width: 24px; height: 24px; box-sizing: border-box; padding: 0 6px; border-radius: 999px; background: var(--rv-ink); color: var(--rv-bg); font-size: 13px; font-weight: 700; }
	@keyframes pop { from { transform: scale(.3); opacity: 0; } }

	@media (max-width: 760px) {
		header { gap: 10px; padding: 10px 14px; }
		header img { width: 40px; height: 40px; }
		h2 { font-size: 17px; }
		header p { font-size: 14px; }
		.bubble { right: 14px; }
		.label { display: none; }
	}
	@media (prefers-reduced-motion: reduce) { .bubble { animation: none; } .face { transition: none; } }
	/* Sans JavaScript : la discussion s'affiche dans la page, au-dessus des outils */
	@media (scripting: none) {
		.popup { position: static; height: auto; }
		:global(html:has(.popup[open])) { overflow: visible; }
		header button, footer { display: none; }
	}
</style>
