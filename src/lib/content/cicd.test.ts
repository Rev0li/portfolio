import { describe, expect, it } from 'vitest';
import { cicdPage, doors, guide, layers, steps, term } from './cicd';

// Les positions des portes (nombres) sont exclues : en JSON, « "x":75 » ressemblerait à un port.
const all = JSON.stringify([cicdPage, steps, layers, doors.map((d) => d.name), term]);

describe('contenu de la page CI/CD', () => {
	it('ne contient ni IP, ni port, ni nom de domaine', () => {
		expect(all).not.toMatch(/\d{1,3}(\.\d{1,3}){3}/);
		expect(all).not.toMatch(/:\d{2,5}\b/);
		expect(all).not.toMatch(/https?:|\.(com|fr|net|io|org)\b/i);
	});
	it('ne dit rien qui permette de recouper l’entreprise', () => {
		expect(all).not.toMatch(/vote|scrutin|élect|banc|banque|lyon|part-dieu|binôme/i);
	});
	it('le guide mène au GitBook public, jamais au dépôt', () => {
		for (const { href } of [guide, ...guide.chapters]) expect(href).toMatch(/^https:\/\/rev0li-co\.gitbook\.io\//);
		expect(JSON.stringify(guide)).not.toMatch(/github/i);
	});
	it('a 7 étapes, chacune avec un point sécurité', () => {
		expect(steps).toHaveLength(7);
		for (const s of steps) expect(s.sec.length, s.label).toBeGreaterThan(10);
	});
	it('a 4 couches et 4 portes, posées dans la cible', () => {
		expect(layers).toHaveLength(4);
		expect(doors).toHaveLength(4);
		for (const d of doors) for (const v of [d.x, d.y]) expect(v).toBeGreaterThan(0), expect(v).toBeLessThan(100);
	});
});
