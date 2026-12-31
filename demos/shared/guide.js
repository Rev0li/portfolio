// Montre où cliquer pour la quête en cours, affichée par la page Infra (InfraTry.svelte).
// Chaque quête est un chemin : l'étape montrée est la dernière déjà visible à l'écran.
const inSongSurf = location.pathname.startsWith('/demo/songsurf');

const css = (selector, ok = () => true) => () => [...document.querySelectorAll(selector)].find((e) => usable(e) && ok(e));
const text = (selector, words) => css(selector, (e) => e.textContent.trim().startsWith(words));
const filled = (selector, next) => () => (document.querySelector(selector)?.value.trim() ? next() : null);

const usable = (e) => !e.disabled && e.checkVisibility() && e.getBoundingClientRect().width > 0;

const YEAR = 'input[placeholder="ex. 2017"]';
const ASK = 'input[aria-label="Ta demande"]';
const signIn = text('button[type="submit"]', 'Se connecter');
const home = text('a', 'Mon espace');
const account = css('.rv-avatar');
const songsurf = text('a', 'SongSurf');
/** fenêtre « C'est rempli ! », à fermer avant de changer de page */
const done = text('button', 'Terminé');
/** un morceau ajouté par le visiteur est en route : il n'y a plus qu'à attendre */
const waiting = () => css('button[aria-label^="Arrêter "]', (e) => !e.ariaLabel.includes('Les Quatre Saisons'))();

const PATHS = {
	auth: {
		login: [account, text('button', 'Déconnexion'), signIn],
		request: [signIn, home, css(ASK), filled(ASK, text('button', 'Demander'))],
		console: [signIn, account, text('a', 'Console'), text('button', 'Utiliser ma clé')],
		songsurf: [signIn, songsurf],
		download: [signIn, songsurf],
		fill: [signIn, songsurf]
	},
	songsurf: {
		login: [home, done],
		request: [home, done],
		console: [home, done],
		download: [text('a', 'Ajouter'), text('button', 'Coller le lien'), text('button', 'Ajouter à')],
		fill: [text('a', 'Ma musique'), css('button.todo'), css(YEAR), filled(YEAR, text('button', 'Enregistrer'))]
	}
}[inSongSurf ? 'songsurf' : 'auth'];

function target() {
	const quest = window.parent.document.querySelector('[data-quest-now]')?.dataset.questNow;
	if (quest === 'download' && waiting()) return null;
	return (PATHS[quest] ?? []).map((find) => find()).findLast(Boolean) ?? null;
}

export function guide() {
	const style = document.createElement('style');
	style.textContent = `
		[data-guide] { outline: 3px solid var(--rv-violet-ink) !important; outline-offset: 3px !important; animation: demo-halo 1.4s ease-in-out infinite !important; }
		/* le menu coupe ce qui dépasse : halo à l'intérieur */
		.rv-menu [data-guide] { outline-offset: -4px !important; border-radius: 10px; animation: none !important; }
		.demo-cursor { position: fixed; inset: auto; margin: 0; padding: 0; border: 0; background: none; overflow: visible; pointer-events: none; z-index: 99; transition: left .5s ease, top .5s ease; }
		.demo-cursor svg { display: block; width: 30px; height: 30px; filter: drop-shadow(1px 2px 0 rgba(0, 0, 0, .45)); animation: demo-tap 1.4s ease-in-out infinite; }
		@keyframes demo-halo { 50% { outline-offset: 8px; outline-color: color-mix(in oklab, var(--rv-violet-ink) 35%, transparent); } }
		@keyframes demo-tap { 50% { transform: translate(-5px, -5px) scale(.88); } }
		@media (prefers-reduced-motion: reduce) { [data-guide], .demo-cursor svg { animation: none !important; } .demo-cursor { transition: none; } }`;
	document.head.append(style);

	const cursor = document.createElement('div');
	cursor.className = 'demo-cursor';
	cursor.popover = 'manual'; // au-dessus des fenêtres ouvertes par l'appli
	cursor.ariaHidden = 'true';
	cursor.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 3l14 8.5-6.2 1.3L9.6 19z" fill="#fff" stroke="#1b1a19" stroke-width="1.6" stroke-linejoin="round"/></svg>';
	document.body.append(cursor);

	let now = null;
	setInterval(() => {
		const next = target();
		if (next !== now) {
			now?.removeAttribute('data-guide');
			now = next;
			cursor.hidePopover?.();
			if (now) {
				now.setAttribute('data-guide', '');
				cursor.showPopover?.();
				// Dans la démo seulement : scrollIntoView ferait aussi défiler le portfolio
				const { top, bottom } = now.getBoundingClientRect();
				if (top < 0 || bottom > innerHeight) scrollBy({ top: top - innerHeight / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
			}
		}
		if (!now) return;
		const box = now.getBoundingClientRect();
		cursor.style.left = `${Math.min(box.right - 16, innerWidth - 32)}px`;
		cursor.style.top = `${box.bottom - 12}px`;
	}, 200);
}
