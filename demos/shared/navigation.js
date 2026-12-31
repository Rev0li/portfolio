// Remplace `$app/navigation` dans les applis de démo : elles sont écrites pour vivre
// à la racine d'un domaine, ici elles vivent sous /demo/<appli>.
import { base } from './base.js';
import * as nav from '$app/navigation';

export const outside = (path) => path.startsWith('/') && !path.startsWith('//') && !path.startsWith('/demo/');
export const add = (href) => (typeof href === 'string' && outside(href) ? base + href : href);

/** L'adresse telle que l'appli la connaît : sans /demo/<appli>. */
export function strip(url) {
	if (!url) return url;
	const u = new URL(url);
	if (u.pathname.startsWith(base)) u.pathname = u.pathname.slice(base.length) || '/';
	return u;
}
const end = (e) => e && { ...e, url: strip(e.url) };
const seen = (fn) => (n) => fn({ from: end(n.from), to: end(n.to), willUnload: n.willUnload, type: n.type, complete: n.complete });

export const goto = (href, opts) => nav.goto(href instanceof URL ? restore(href) : add(href), opts);
export const pushState = (href, state) => nav.pushState(href instanceof URL ? restore(href) : add(href), state);
export const replaceState = (href, state) => nav.replaceState(href instanceof URL ? restore(href) : add(href), state);
export const afterNavigate = (fn) => nav.afterNavigate(seen(fn));
export const beforeNavigate = (fn) => nav.beforeNavigate(seen(fn));
export const onNavigate = (fn) => nav.onNavigate(seen(fn));
export const invalidateAll = () => nav.invalidateAll();

function restore(url) {
	const u = new URL(url);
	u.pathname = add(u.pathname);
	return u;
}
