<script lang="ts">
	import { infraPage, modules, zones } from '$lib/content/infra';
	import { site } from '$lib/site';

	const t = infraPage.plan;
	let picked = $state(2);
	const current = $derived(modules[picked]);
</script>

<section class="bp" aria-label={infraPage.faces.sheet}>
	<p class="intro"><span class="rv-label rv-muted">{t.intro}</span> <span class="rv-muted">{t.hint}</span></p>
	<div class="grid">
		{#each zones as z (z.id)}
			<div class="zone {z.id}" role="group" aria-label={z.name}>
				{#if z.name}<span class="zh"><b>{z.name}</b>{z.note}</span>{/if}
				{#each modules as m, i (m.name)}
					{#if m.zone === z.id}
						<button type="button" class="m" aria-pressed={i === picked} onclick={() => (picked = i)}>
							<span class="tag rv-mono">{m.tag}</span><b>{m.name}</b><span class="role rv-muted">{m.role}</span>
						</button>
					{/if}
				{/each}
			</div>
		{/each}
		<aside class="det" aria-live="polite">
			<span class="rv-label rv-muted">{t.detail} {current.tag}</span>
			<h2>{current.name}</h2>
			<p class="rv-muted">{current.role}</p>
			<dl>
				{#each current.rows as [k, v] (k)}
					<div><dt class="rv-label rv-muted">{k}</dt><dd>{v}</dd></div>
				{/each}
			</dl>
		</aside>
	</div>
	<div class="facts">
		{#each t.facts as [k, v] (k)}<div><span class="rv-label rv-muted">{k}</span><span>{v}</span></div>{/each}
		<div><span class="rv-label rv-muted">{t.code}</span><a class="rv-ulink" href={site.github}>{t.codeLink} <span aria-hidden="true">↗</span></a></div>
	</div>
</section>

<style>
	.bp {
		--grid: color-mix(in oklab, var(--rv-ink) 7%, transparent);
		flex: 1; display: flex; flex-direction: column; padding: 24px var(--rv-gutter) 28px;
		background: linear-gradient(var(--grid) 1px, transparent 1px) 0 0 / 32px 32px,
			linear-gradient(90deg, var(--grid) 1px, transparent 1px) 0 0 / 32px 32px,
			color-mix(in oklab, var(--rv-turq) 4%, var(--rv-bg));
		border-bottom: var(--rv-line-w) solid var(--rv-line);
	}
	.intro { margin: 0 0 16px; font-size: 14px; }
	.grid {
		flex: 1; display: grid; gap: 28px; align-items: center; align-content: center;
		grid-template-columns: minmax(0, .9fr) minmax(0, 1.25fr) 130px minmax(0, 1.25fr) minmax(0, 1.35fr);
	}
	.zone { display: flex; flex-direction: column; gap: 18px; padding: 18px; border: 1px dashed var(--rv-muted); border-radius: var(--rv-radius-md); }
	.zone.link { position: relative; padding: 0; border: 0; }
	.zone.link::before { content: ''; position: absolute; left: -28px; right: -28px; top: 50%; border-top: 2px dashed var(--rv-turq-ink); }
	.zh { display: flex; flex-direction: column; gap: 2px; font: 11px var(--rv-font-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--rv-muted); }
	.zh b { font-size: 13px; color: var(--rv-ink); }
	.m {
		position: relative; z-index: 1; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 14px 16px;
		border: var(--rv-line-w) solid var(--rv-ink); border-radius: var(--rv-radius-sm); background: var(--rv-surface); color: var(--rv-ink);
		font: inherit; text-align: left; cursor: pointer; transition: background-color .2s ease, box-shadow .2s ease;
	}
	.zone.link .m { align-items: center; padding: 10px; text-align: center; }
	.m:hover { background: color-mix(in oklab, var(--rv-turq) 8%, var(--rv-surface)); }
	.m[aria-pressed='true'] {
		border-color: var(--rv-turq-ink); background: color-mix(in oklab, var(--rv-turq) 12%, var(--rv-surface));
		box-shadow: 0 0 0 3px color-mix(in oklab, var(--rv-turq) 28%, transparent);
	}
	.zone.vps .m:not(:last-child)::after { content: ''; position: absolute; left: 24px; bottom: -19px; width: 1px; height: 18px; background: var(--rv-ink); }
	.m b { font-size: 15px; }
	.tag { font-size: 10.5px; letter-spacing: .04em; text-transform: uppercase; color: var(--rv-turq-ink); }
	.role { font-size: 12.5px; line-height: 1.35; }
	.det { display: flex; flex-direction: column; gap: 6px; padding: 16px 18px; border: var(--rv-line-w) solid var(--rv-ink); border-radius: var(--rv-radius-md); background: var(--rv-surface); box-shadow: 2px 2px 0 var(--rv-hard); }
	h2 { margin: 0; font-size: 22px; letter-spacing: -.02em; }
	.det p { margin: 0; font-size: 14px; }
	dl { margin: 6px 0 0; }
	dl div { display: flex; flex-direction: column; gap: 2px; padding: 8px 0; border-top: var(--rv-line-w) solid var(--rv-line); }
	dd { margin: 0; font-size: 14px; line-height: 1.4; }
	.facts { display: flex; flex-wrap: wrap; gap: 8px 32px; margin-top: 18px; font-size: 14px; }
	.facts div { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; }
	@media (max-width: 1100px) {
		.grid { grid-template-columns: 1fr; gap: 20px; }
		.zone.link { align-self: stretch; align-items: center; }
		.zone.link::before { left: 50%; right: auto; top: -20px; bottom: -20px; border-top: 0; border-left: 2px dashed var(--rv-turq-ink); }
		/* Le détail reste visible pendant qu'on touche les modules */
		.det { position: sticky; bottom: 12px; z-index: 2; }
	}
	@media (max-width: 760px) { dl div { padding: 5px 0; } .det { gap: 2px; padding: 12px 14px; } .det p { display: none; } }
</style>
