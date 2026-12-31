// Construit les démos : le vrai code de rev0auth et de SongSurf, à une version figée,
// avec un faux serveur à la place du vrai. Résultat dans static/demo/<appli>, commité.
// Usage : node demos/build.mjs [rev0auth|songsurf]
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Écrits ici et pas dans demos/ : svelte-check chargerait ces fichiers, sans leurs dépendances
const SVELTE_CONFIG = `import adapter from '@sveltejs/adapter-static';
export default {
	compilerOptions: { runes: ({ filename }) => (filename.includes('node_modules') ? undefined : true) },
	kit: { adapter: adapter({ fallback: 'index.html' }), paths: { base: '/demo/rev0auth', relative: false } }
};
`;

const VITE_CONFIG = `import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit({ adapter: adapter({ fallback: 'index.html' }), paths: { base: '/demo/songsurf', relative: false } })]
});
`;

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, '../static/demo');

const APPS = {
	rev0auth: {
		repo: 'https://github.com/Rev0li/rev0auth',
		commit: '69568ea',
		folder: 'frontend',
		extra: ['@sveltejs/adapter-static@3'],
		routes: ['home/friend', 'japprends', 'japprends/login', 'japprends/dashboard', 'japprends/audit', 'japprends/songsurf-activity', 'japprends/songsurf-journal'],
		// Tout ce qui tourne sur le serveur, et les pages absentes de la démo
		drop: (f) => /(\+(page|layout|server)\.server|\+server|hooks\.server)\.ts$/.test(f) || /src\/(lib\/server|lib\/__tests__|routes\/signup)\//.test(f),
		edits: [
			['src/lib/AppNav.svelte', 'src="{avatarSrc}?v={avatarVersion}"', 'src={demoAvatar(pseudo, avatarVersion)}'],
			['src/lib/AccountDialog.svelte', 'src="/avatars/{seeds[face]}?backgroundColor={background}"', 'src={demoFace(seeds[face], background)}'],
			['src/routes/japprends/dashboard/MembersTab.svelte', '`${avatarBase}${encodeURIComponent(pseudo)}`', 'demoAvatar(pseudo)'],
			['src/routes/japprends/songsurf-activity/+page.svelte', 'src="/members/avatar/{m.pseudo}"', 'src={demoAvatar(m.pseudo)}'],
			['src/routes/home/friend/+page.svelte', "'/favicon.png'", "'/demo/rev0auth/favicon.png'"],
			// Textes neutres : la démo est publique, l'espace membre d'origine parle à des proches
			['src/routes/home/friend/+page.svelte', `<a class="rv-ulink" href={JELLYFIN_URL} target="_blank" rel="noopener">Jellyfin</a> est en ligne, pour regarder films et séries.
        Notre téléchargeur de musique aussi : {#if data.songsurfUrl}<a class="rv-ulink" href={data.songsurfUrl}>SongSurf</a>{:else}SongSurf{/if}.`, 'Ton espace membre : tes services et tes demandes, au même endroit.'],
			['src/routes/home/friend/+page.svelte', 'Envie d’un film ou d’une série ?', 'Besoin de quelque chose ?'],
			['src/routes/home/friend/+page.svelte', `Et si tu as besoin de quelque chose, n’hésite pas à l’écrire : un service, un coup de main,
            ou un petit outil que je peux te développer.`, 'Un service, un coup de main ou un petit outil à développer : écris-le ici.'],
			['src/routes/home/friend/+page.svelte', 'Un film, un coup de main…', 'Un outil, un coup de main…'],
			// Pas de lien dans les cartes de la console : SongSurf s'ouvre par l'onglet du haut
			['src/routes/japprends/+page.svelte', '{#if s.url}<a class="rv-pill sm" href={s.url} target="_blank" rel="noopener" aria-label="Ouvrir {s.name}">Ouvrir</a>{/if}', ''],
			// Les visiteurs de la démo n'ont rien à faire sur mon vrai Jellyfin
			['src/lib/links.ts', 'https://jellyfin.rev0li.duckdns.org/', 'https://jellyfin.org/']
		]
	},
	songsurf: {
		repo: 'https://github.com/Rev0li/SongSurf',
		commit: '9a82932',
		folder: 'SongSurf/frontend',
		extra: [],
		routes: ['library', 'metadata'],
		drop: (f) => /static\/(help|extension)\//.test(f),
		edits: [
			['src/lib/components/shell/TopBar.svelte', "URL.canParse($user?.home_url) && pseudo ? new URL(`/members/avatar/${encodeURIComponent(pseudo)}`, $user.home_url).href : null", 'pseudo ? demoAvatar(pseudo) : null'],
			['src/lib/components/shell/TopBar.svelte', "$user?.home_url || '/logout'", "'/demo/rev0auth/home/friend'"],
			['src/routes/+layout.svelte', 'href="/fonts/', 'href="/demo/songsurf/fonts/'],
			// Démo publique : une bibliothèque libre de droits, aucun service réel nommé
			[`src/lib/components/add/AddForm.svelte`, `copie d\\'abord le lien dans YouTube Music.`, `copie d\\'abord le lien d\\'un morceau.`],
			[`src/lib/components/add/AddForm.svelte`, `aria-label="Lien YouTube Music"`, `aria-label="Lien du morceau"`],
			[`src/lib/components/add/AddForm.svelte`, `Il doit venir de <b>music.youtube.com</b> :`, `Il doit venir de la <b>bibliothèque libre de droits</b> :`],
			[`src/lib/components/sheets/ExtensionSheet.svelte`, `puis recharge YouTube Music.`, `puis recharge la page.`],
			[`src/lib/components/sheets/ExtensionSheet.svelte`, `<b>Ouvre YouTube Music</b> :`, `<b>Ouvre la bibliothèque</b> :`],
			[`src/lib/components/sheets/ExtensionSheet.svelte`, `À chaque ajout, l'extension envoie ta connexion YouTube (cookies) au serveur de SongSurf. Il s'en sert pour télécharger tes titres.`, `À chaque ajout, l'extension prévient le serveur de SongSurf.`],
			[`src/routes/+page.svelte`, `Colle un lien YouTube Music : titre`, `Colle un lien de la bibliothèque libre de droits : titre`],
			[`src/routes/+page.svelte`, `Ouvre YouTube Music et choisis`, `Ouvre la bibliothèque libre de droits et choisis`],
			[`src/routes/+page.svelte`, `directement depuis YouTube Music.`, `directement depuis la bibliothèque.`]
		]
	}
};

const files = (dir) => readdirSync(dir, { withFileTypes: true, recursive: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name));

function replaceOnce(path, from, to) {
	const text = readFileSync(path, 'utf8');
	if (text.split(from).length !== 2) throw new Error(`${path} : « ${from} » attendu une seule fois. Le code d'origine a changé ?`);
	writeFileSync(path, text.replace(from, () => to));
}

// Thème du portfolio repris avant l'affichage, dans le cookie que lisent déjà les deux applis
const HEAD = `<meta name="robots" content="noindex" />
<script>(function(){var t;try{t=parent.document.documentElement.dataset.theme||localStorage.getItem('rv-theme')}catch(e){}
if(t)document.cookie='rv_theme='+t+'; Path=/; SameSite=Lax'+(location.protocol==='https:'?'; Domain='+location.hostname+'; Secure':'')})()</script>`;

async function build(name) {
	const app = APPS[name];
	const base = `/demo/${name}`;
	const work = mkdtempSync(join(tmpdir(), `demo-${name}-`));
	const run = (cwd, cmd, ...args) => promisify(execFile)(cmd, args, { cwd, maxBuffer: 1e8 });
	try {
		await run(work, 'git', 'clone', '-q', app.repo, 'repo');
		await run(join(work, 'repo'), 'git', 'checkout', '-q', app.commit);
		const src = join(work, 'repo', app.folder);
		for (const f of files(src)) if (app.drop(f)) rmSync(f);
		await run(src, 'npm', 'ci', '--ignore-scripts', '--no-audit', '--no-fund');
		await run(src, 'npm', 'i', '--no-save', '--ignore-scripts', '--no-audit', '--no-fund', ...app.extra,
			'@fontsource/schibsted-grotesk@5', '@fontsource/pixelify-sans@5', '@fontsource/jetbrains-mono@5');

		for (const [file, from, to] of app.edits) replaceOnce(join(src, file), from, to);
		for (const f of files(join(src, 'src')).filter((f) => /\.(svelte|js|ts)$/.test(f))) {
			const text = readFileSync(f, 'utf8');
			const next = text
				.replaceAll("'$app/navigation'", "'/src/demo/navigation.js'")
				.replaceAll("'$app/state'", "'/src/demo/state.js'")
				.replaceAll("'@simplewebauthn/browser'", "'/src/demo/webauthn.js'")
				.replaceAll("location.href = '/'", `location.href = '${base}/'`);
			if (next !== text) writeFileSync(f, next);
		}
		const html = join(src, 'src/app.html');
		writeFileSync(html, readFileSync(html, 'utf8')
			.replace(/<link[^>]*(fonts\.googleapis|fonts\.gstatic|rel="manifest"|apple-touch-icon)[^>]*>\s*/g, '')
			.replace(/(<link rel="icon" href=")\//, `$1${base}/`)
			.replace(/<head>/, () => `<head>\n${HEAD}`));

		cpSync(join(here, 'shared'), join(src, 'src/demo'), { recursive: true });
		cpSync(join(here, name), src, { recursive: true });
		if (name === 'rev0auth') writeFileSync(join(src, 'svelte.config.js'), SVELTE_CONFIG);
		else writeFileSync(join(src, 'vite.config.js'), VITE_CONFIG);
		writeFileSync(join(src, 'src/demo/base.js'), `export const base = '${base}';\n`);
		await run(src, 'npx', 'vite', 'build');

		const target = join(out, name);
		rmSync(target, { recursive: true, force: true });
		mkdirSync(target, { recursive: true });
		cpSync(join(src, 'build'), target, { recursive: true });
		// Une page rechargée doit retrouver l'appli : même index pour chaque adresse
		for (const route of app.routes) {
			const page = join(target, `${route}.html`);
			mkdirSync(dirname(page), { recursive: true });
			cpSync(join(target, 'index.html'), page);
		}
		for (const extra of ['manifest.json', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'])
			if (existsSync(join(target, extra))) rmSync(join(target, extra));
		console.log(`${name} (${app.commit}) → static/demo/${name}`);
	} finally {
		rmSync(work, { recursive: true, force: true });
	}
}

const wanted = process.argv.slice(2);
await Promise.all((wanted.length ? wanted : Object.keys(APPS)).map(build));
