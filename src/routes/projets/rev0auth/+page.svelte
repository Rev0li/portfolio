<script lang="ts">
	import { tick } from 'svelte';
	import DemoPage from '$lib/components/DemoPage.svelte';
	import { authDemo as t, authSteps, logUntil, type AuthStep } from '$lib/content/demos';
	import { ico } from '$lib/mycss';

	let step = $state<AuthStep>('login');
	let title = $state<HTMLElement>();

	// Le bouton cliqué disparaît avec son écran : le focus passe au titre du suivant
	async function go(next: AuthStep) {
		step = next;
		await tick();
		title?.focus({ preventScroll: true });
	}
</script>

<DemoPage page={t} window={t[step].window} log={logUntil(authSteps, t.log, step)} onrestart={step === 'login' ? undefined : () => go('login')}>
	{#key step}
		<div class="view" class:center={step !== 'login' && step !== 'portal'}>
			{#if step === 'denied' || step === 'key' || step === 'open'}
				<span class="lock {step}">{#if step === 'open'}<b aria-hidden="true">✓</b>{:else}<i class="rv-ico" style:--ico={ico('ui', 'lock')} aria-hidden="true"></i>{/if}</span>
			{/if}
			<h2 bind:this={title} tabindex="-1">{t[step].title}</h2>

			{#if step === 'login'}
				<dl class="fields">
					<div><dt>{t.login.user}</dt><dd>{t.login.account}</dd></div>
					<div><dt>{t.login.pass}</dt><dd aria-label="masqué">••••••••</dd></div>
				</dl>
				<button type="button" class="rv-pill gel big block" onclick={() => go('portal')}>{t.login.submit}</button>
			{:else if step === 'portal'}
				<span class="rv-mono role">{t.portal.role}</span>
				<ul class="doors">
					<li>
						<span class="door"><b>{t.portal.services}</b><span class="rv-muted">{t.portal.servicesLine}</span></span>
						<span class="rv-mono ok">✓ {t.portal.open}</span>
					</li>
					<li>
						<span class="door"><b>{t.portal.console}</b><span class="rv-muted">{t.portal.consoleLine}</span></span>
						<button type="button" class="rv-pill gel" onclick={() => go('denied')}>{t.portal.enter}<span class="rv-sr"> : {t.portal.console}</span> <span aria-hidden="true">→</span></button>
					</li>
				</ul>
			{:else if step === 'denied'}
				<p>{t.denied.text}</p>
				<button type="button" class="rv-pill gel big" onclick={() => go('key')}>{t.denied.action}</button>
			{:else if step === 'key'}
				<p>{t.key.text}</p>
				<button type="button" class="rv-pill gel big" onclick={() => go('open')}>{t.key.action}</button>
			{:else}
				<p>{t.open.text}</p>
				<span class="rv-mono role">{t.open.role}</span>
			{/if}
		</div>
	{/key}
</DemoPage>

<style>
	.view { display: flex; flex-direction: column; gap: 20px; width: 100%; max-width: 440px; animation: show .3s ease both; }
	.center { align-items: center; text-align: center; }
	h2 { margin: 0; font-size: 30px; line-height: 1.1; font-weight: 800; letter-spacing: -.03em; outline: none; }
	p { margin: 0; font-size: 17px; line-height: 1.45; }
	.fields { display: flex; flex-direction: column; gap: 14px; margin: 0; }
	dt { margin-bottom: 6px; font-size: 15px; font-weight: 600; }
	/* Volontairement plat : ce compte est déjà rempli, il n'y a rien à taper */
	dd { margin: 0; padding: 13px 16px; border-radius: var(--rv-radius-md); background: var(--rv-panel); font-size: 16px; line-height: 22px; }
	.role { align-self: flex-start; padding: 4px 10px; border-radius: var(--rv-radius-xs); background: color-mix(in oklab, var(--rv-turq) 18%, var(--rv-surface)); font-size: 13px; }
	.center .role { align-self: center; }
	.doors { margin: 0; padding: 0; list-style: none; }
	.doors li { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 84px; border-top: var(--rv-line-w) solid var(--rv-line); }
	.door { display: flex; flex-direction: column; gap: 2px; font-size: 14px; }
	.door b { font-size: 18px; }
	.ok { font-size: 13px; color: var(--rv-success-ink); white-space: nowrap; }
	.lock { display: grid; place-items: center; width: 72px; height: 72px; border: var(--rv-line-w) solid currentColor; border-radius: 50%; --rv-ico-size: 30px; font-size: 32px; }
	.lock.denied { color: var(--rv-danger-ink); }
	.lock.open { color: var(--rv-success-ink); }
	@keyframes show { from { opacity: 0; transform: translateY(8px); } }
	@media (prefers-reduced-motion: reduce) { .view { animation: none; } }
</style>
