// Avatars dessinés ici (les vrais viennent d'un serveur) : un visage simple, stable
// pour un même nom. Le choix du visiteur vaut pour les deux démos.
const COLORS = ['ffa3b5', 'ffb382', 'ffe08a', 'e2f299', 'a8f0b0', '86eadf', '7fd4f5', '9cbeff', 'cfbeff'];
const KEY = 'demo.avatar';

function hash(s) {
	let h = 7;
	for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) >>> 0;
	return h;
}

export function face(seed, color) {
	const h = hash(seed);
	const eyes = [
		'<circle cx="37" cy="46" r="5"/><circle cx="63" cy="46" r="5"/>',
		'<path d="M30 48q7-9 14 0M56 48q7-9 14 0" fill="none"/>',
		'<path d="M30 45h13M57 45h13" fill="none"/>',
		'<circle cx="37" cy="46" r="8" fill="#fff"/><circle cx="63" cy="46" r="8" fill="#fff"/><circle cx="39" cy="47" r="3"/><circle cx="65" cy="47" r="3"/>'
	][h % 4];
	const mouth = ['M38 65q12 11 24 0', 'M41 67h18', 'M38 63q12 18 24 0z', 'M44 66q6 6 12 0'][(h >> 3) % 4];
	const hair = ['M18 38Q24 8 50 10T82 38Q66 22 50 25T18 38Z', 'M20 34 28 12l10 12 12-15 12 15 10-12 8 22Q50 18 20 34Z', 'M16 46Q12 8 52 8q36 2 32 38-6-20-30-20-24 2-38 20Z'][(h >> 6) % 3];
	const bg = color ?? COLORS[h % COLORS.length];
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#${bg}"/><circle cx="50" cy="52" r="33" fill="#fff6ea" stroke="#1C1A1B" stroke-width="3"/><g fill="#1C1A1B" stroke="#1C1A1B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${eyes}<path d="${mouth}" ${mouth.endsWith('z') ? '' : 'fill="none"'}/><path d="${hair}"/></g></svg>`;
	return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

const saved = () => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } };
export const savedFilename = () => { const s = saved(); return s ? `${s.seed}--${s.color}.svg` : null; };
export function saveAvatar(seed, color) { try { sessionStorage.setItem(KEY, JSON.stringify({ seed, color })); } catch { /* navigation privée */ } }

// Appelés directement par les composants des applis (voir les remplacements de build.mjs)
globalThis.demoFace = face;
globalThis.demoAvatar = (pseudo) => {
	const s = pseudo === 'demo' ? saved() : null;
	return s ? face(s.seed, s.color) : face(pseudo);
};
