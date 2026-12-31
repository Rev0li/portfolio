// Commun aux deux démos : avatars, liens internes, rappel quand la démo est ouverte seule.
import './fonts.css';
import './avatar.js';
import { guide } from './guide.js';
import { add, outside } from './navigation.js';

// Les liens des applis partent de la racine (« /library ») : on les ramène sous
// /demo/<appli> juste avant que le navigateur les suive.
function fix(e) {
	const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
	const href = a?.getAttribute('href');
	if (href && outside(href)) a.setAttribute('href', add(href));
}
for (const type of ['pointerdown', 'click', 'auxclick', 'contextmenu']) window.addEventListener(type, fix, true);

// Ouverte hors du portfolio : dire que c'est une démo, et comment revenir
if (window.top === window) {
	const bar = document.createElement('p');
	bar.className = 'demo-bar';
	bar.innerHTML = 'Démo, tout est inventé. <a class="rv-ulink" href="/projets/infra#essayer" data-out>Retour au portfolio</a>';
	bar.querySelector('a').addEventListener('click', (e) => { e.preventDefault(); location.href = '/projets/infra#essayer'; });
	bar.style.cssText = 'margin:0;padding:10px 16px;text-align:center;font-size:14px;background:var(--rv-panel);color:var(--rv-ink)';
	document.body.prepend(bar);
}
// Dans le portfolio : suivre son bouton clair / sombre. Les deux applis relisent leur
// cookie de thème au retour sur l'onglet, on leur rejoue ce signal.
else {
	const root = window.parent.document.documentElement;
	new MutationObserver(() => {
		const shared = location.protocol === 'https:' ? `; Domain=${location.hostname}; Secure` : '';
		document.cookie = `rv_theme=${root.dataset.theme}; Path=/; SameSite=Lax${shared}`;
		document.dispatchEvent(new Event('visibilitychange'));
	}).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
	guide();
}

/** Prévient la page Infra qu'une quête est faite (src/lib/content/quests.ts). */
export function quest(name) {
	if (window.top !== window) window.parent.postMessage({ quest: name.replace('quest-', '') }, location.origin);
}

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
