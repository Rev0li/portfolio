// Le faux serveur de rev0auth : mêmes adresses et mêmes réponses que le vrai, tout en
// mémoire. Rien ne sort du navigateur. Membres et demandes sont inventés.
import { redirect } from '@sveltejs/kit';
import { base } from './base.js';
import { savedFilename, saveAvatar } from './avatar.js';
import { quest, wait } from './boot.js';

const now = () => Math.floor(Date.now() / 1000);
const MIN = 60, HOUR = 3600, DAY = 86400;
const start = now();
const KEY = 'demo.key';

// Compte public de la démo : le même mot sert de pseudo et de sésame
const WORD = ['demo'].join('');

let users = [
	{ pseudo: 'demo', role: 'admin', createdAt: start - 400 * DAY, lastActiveAt: start },
	{ pseudo: 'camille', role: 'mod', createdAt: start - 310 * DAY, lastActiveAt: start - 12 * MIN },
	{ pseudo: 'noor', role: 'member', createdAt: start - 190 * DAY, lastActiveAt: start - 5 * HOUR },
	{ pseudo: 'sacha', role: 'member', createdAt: start - 120 * DAY, lastActiveAt: start - 3 * DAY },
	{ pseudo: 'lou', role: 'member', createdAt: start - 20 * DAY, lastActiveAt: null }
];
let invites = [{ id: 1, code: 'demo-invitation', note: 'Alex', expiresAt: start + 5 * DAY }];
let requests = [
	{ id: 3, title: 'Un agenda partagé pour l’asso', author: 'noor', createdAt: start - 6 * HOUR, done: false },
	{ id: 2, title: 'Un coup de main pour mon imprimante', author: 'demo', createdAt: start - 2 * DAY, done: false },
	{ id: 1, title: 'Un espace pour nos photos', author: 'sacha', createdAt: start - 9 * DAY, done: true }
];
let keys = [{ id: 1, name: 'Clé de démo', createdAt: new Date((start - 300 * DAY) * 1000).toISOString(), lastUsedAt: new Date((start - DAY) * 1000).toISOString() }];
let audit = [
	{ id: 3, action: 'complete_request', actorPseudo: 'demo', target: 'Un espace pour nos photos', detail: '', createdAt: start - 8 * DAY },
	{ id: 2, action: 'update_user', actorPseudo: 'demo', target: 'camille', detail: '{"role":"mod"}', createdAt: start - 30 * DAY },
	{ id: 1, action: 'admin_passkey_registered', actorPseudo: 'demo', target: 'Clé de démo', detail: '', createdAt: start - 300 * DAY }
];
let nextId = 10;
const note = (action, target = '', detail = '') => { audit = [{ id: nextId++, action, actorPseudo: 'demo', target, detail, createdAt: now() }, ...audit]; };

// ── Données lues par les pages ──
export const keyTouched = () => sessionStorage.getItem(KEY) === '1';
export function gate() { if (!keyTouched()) redirect(303, `${base}/japprends/login`); }
export const member = () => ({ pseudo: 'demo', role: 'admin', avatarFilename: savedFilename() });
export const memberRequests = () => requests.map(({ id, title, done, author }) => ({ id, title, done, mine: author === 'demo' }));
export const shell = () => ({ pseudo: 'demo', songsurfUrl: '/demo/songsurf/', openRequests: requests.filter((r) => !r.done).length, avatarFilename: savedFilename(), avatarUrl: '' });
export const dashboard = () => ({ users: [...users], invites: [...invites], requests: [...requests], signupUrl: `${location.origin}${base}/`, avatarBase: '' });
export const auditEntries = () => audit;

export async function services() {
	await wait(700);
	return {
		at: now(),
		services: [
			{ name: 'SongSurf', url: '/demo/songsurf/', up: true, usage: { what: 'Clair de lune, Claude Debussy', who: 'camille', at: start - 12 * MIN } },
			{ name: 'Jellyfin', url: '', up: true, usage: { what: '', who: 'noor', at: start - 5 * HOUR } },
			{ name: 'Portfolio', url: 'https://portfolio.rev0li.duckdns.org/', up: true }
		],
		failures: [{ service: 'SongSurf', what: 'La Mer, Claude Debussy', why: 'Vidéo indisponible', who: 'sacha', at: start - 3 * DAY }]
	};
}

const LISTENED = [
	['camille', 'Claude Debussy', 'Suite bergamasque', ['Prélude', 'Menuet', 'Clair de lune', 'Passepied'], 0],
	['camille', 'Erik Satie', 'Gymnopédies', ['Gymnopédie n° 1', 'Gymnopédie n° 2', 'Gymnopédie n° 3'], 4],
	['noor', 'Scott Joplin', 'Ragtimes', ['Maple Leaf Rag', 'The Entertainer', 'Solace'], 1],
	['noor', 'Erik Satie', 'Gymnopédies', ['Gymnopédie n° 1'], 9],
	['sacha', 'Antonio Vivaldi', 'Les Quatre Saisons', ['Le Printemps', 'L’Été', 'L’Automne', 'L’Hiver'], 3],
	['demo', 'Frédéric Chopin', 'Nocturnes, op. 9', ['Nocturne n° 1', 'Nocturne n° 2', 'Nocturne n° 3'], 2]
];
export const downloads = () => LISTENED.flatMap(([pseudo, artist, album, titles, days]) =>
	titles.map((title, i) => ({ pseudo, artist, album, title, ts: start - days * DAY - 12 * MIN - i * 20 })));

export const journal = () => ({
	now: now(),
	presence: [
		{ pseudo: 'demo', online: true, last: now(), places: [{ place: 'console', online: true }] },
		{ pseudo: 'camille', online: true, last: now() - 40, places: [{ place: 'songsurf', online: true }] },
		{ pseudo: 'noor', online: false, last: start - 5 * HOUR, places: [{ place: 'jellyfin', online: false }] }
	],
	events: [
		{ id: 2, eventType: 'zip_export', pseudo: 'noor', artist: '', title: '', detail: '{"count":14,"size_mb":96}', receivedAt: start - DAY },
		{ id: 1, eventType: 'download_failed', pseudo: 'sacha', artist: 'Claude Debussy', title: 'La Mer', detail: '{"error":"Vidéo indisponible"}', receivedAt: start - 3 * DAY }
	]
});

// ── Réponses aux appels des pages ──
const ok = (more = {}) => [200, { ok: true, ...more }];
const no = (message, status = 400) => [status, { ok: false, message }];

const ROUTES = [
	['POST', /^\/auth\/password-check$/, (_, b) => [b.pseudo, b.password].every((v) => v === WORD)
		? (quest('quest-login'), ok({ pseudo: WORD }))
		: no('Mot de passe incorrect. Dans la démo : demo / demo.', 200)],
	['POST', /^\/auth\/logout$/, () => { sessionStorage.removeItem(KEY); return ok(); }],
	['POST', /^\/auth\/ping$/, () => ok()],

	['POST', /^\/members\/requests$/, (_, b) => {
		const title = String(b.title ?? '').trim();
		if (title.length < 2) return no('Écris au moins 2 caractères.');
		if (requests.some((r) => !r.done && r.title.toLowerCase() === title.toLowerCase())) return no('Déjà demandé.', 409);
		requests = [{ id: nextId++, title, author: 'demo', createdAt: now(), done: false }, ...requests];
		quest('quest-request');
		return ok();
	}],
	['DELETE', /^\/members\/requests\/(\d+)$/, ([id]) => { requests = requests.filter((r) => r.id !== Number(id)); return ok(); }],
	['PUT', /^\/members\/password$/, (_, b) => {
		if (b.currentPassword !== WORD) return no('Mot de passe actuel incorrect (démo : demo).');
		return ok({ message: 'Mot de passe modifié… pour de faux : la démo garde demo / demo.' });
	}],
	['POST', /^\/members\/avatar$/, (_, b) => { saveAvatar(b.seed, b.options.backgroundColor); return ok(); }],

	['POST', /^\/japprends\/passkey\/(auth|signin)-options$/, () => ok({ options: {} })],
	['POST', /^\/japprends\/passkey\/(auth|signin)-verify$/, () => { sessionStorage.setItem(KEY, '1'); note('admin_login'); return ok(); }],
	['POST', /^\/japprends\/passkey\/register-options$/, () => ok({ options: {} })],
	['POST', /^\/japprends\/passkey\/register-verify$/, (_, b) => {
		const name = b.name?.trim() || 'Clé de sécurité';
		keys = [...keys, { id: nextId++, name, createdAt: new Date().toISOString(), lastUsedAt: null }];
		sessionStorage.setItem(KEY, '1');
		note('admin_passkey_registered', name);
		return ok();
	}],
	['GET', /^\/japprends\/passkey$/, () => [200, keys]],
	['DELETE', /^\/japprends\/passkey\/(\d+)$/, ([id]) => { keys = keys.filter((k) => k.id !== Number(id)); note('admin_passkey_deleted'); return ok(); }],

	['POST', /^\/japprends\/invites$/, (_, b) => {
		const invite = { id: nextId++, code: `demo-${nextId}`, note: b.note ?? '', expiresAt: now() + 7 * DAY };
		invites = [invite, ...invites];
		note('create_invite', invite.note);
		return ok({ id: invite.id, code: invite.code });
	}],
	['DELETE', /^\/japprends\/invites\/(\d+)$/, ([id]) => { invites = invites.filter((i) => i.id !== Number(id)); note('delete_invite'); return ok(); }],
	['PUT', /^\/japprends\/requests\/(\d+)$/, ([id]) => {
		requests = requests.map((r) => (r.id === Number(id) ? { ...r, done: true } : r));
		note('complete_request', requests.find((r) => r.id === Number(id))?.title);
		return ok();
	}],
	['DELETE', /^\/japprends\/requests\/(\d+)$/, ([id]) => { requests = requests.filter((r) => r.id !== Number(id)); note('delete_request'); return ok(); }],
	['PUT', /^\/japprends\/users\/([^/]+)$/, ([pseudo], b) => {
		users = users.map((u) => (u.pseudo === pseudo ? { ...u, role: b.role } : u));
		note('update_user', pseudo, JSON.stringify({ role: b.role }));
		return ok();
	}],
	['POST', /^\/japprends\/users\/([^/]+)\/password$/, ([pseudo], b) => {
		if (b.password.length < 8) return no('Minimum 8 caractères.');
		note('set_password', pseudo);
		return ok();
	}],
	['DELETE', /^\/japprends\/users\/([^/]+)$/, ([pseudo]) => { users = users.filter((u) => u.pseudo !== pseudo); note('delete_user', pseudo); return ok(); }]
];

const realFetch = window.fetch;
window.fetch = async (input, init = {}) => {
	const url = new URL(input instanceof Request ? input.url : input, location.href);
	if (url.origin === location.origin && url.pathname.startsWith('/demo/')) return realFetch(input, init);
	const method = (init.method ?? 'GET').toUpperCase();
	for (const [m, path, answer] of ROUTES) {
		const hit = m === method && url.pathname.match(path);
		if (!hit) continue;
		await wait(250);
		const [status, body] = answer(hit.slice(1).map(decodeURIComponent), init.body ? JSON.parse(init.body) : {});
		return Response.json(body, { status });
	}
	// Rien ne part vers un vrai serveur, même par oubli
	return Response.json({ ok: false, message: 'Pas dans la démo.' }, { status: 404 });
};

// Connexion déjà remplie : un seul clic pour entrer
function fill() {
	const pseudo = document.querySelector('#pseudo:not([data-demo])');
	if (!pseudo) return;
	pseudo.dataset.demo = '';
	requestAnimationFrame(() => {
		for (const id of ['pseudo', 'password']) {
			const input = document.getElementById(id);
			if (!input) return;
			input.autocomplete = 'off';
			input.value = WORD;
			input.dispatchEvent(new Event('input', { bubbles: true }));
		}
	});
}
new MutationObserver(fill).observe(document.documentElement, { childList: true, subtree: true });
