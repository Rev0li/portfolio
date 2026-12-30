import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { frequency, LOOP_SECONDS, notes } from '../tune';
import { authDemo, authSteps, logUntil, otherPages, pages, songDemo, songSteps } from './demos';
import { projects } from './home';

const routeExists = (href: string) => existsSync(`src/routes${href}/+page.svelte`);

describe('pages projet', () => {
	it('chaque lien interne vers un projet ouvre une vraie page', () => {
		const hrefs = projects.items.flatMap((p) => ('embed' in p ? [p.href, p.embed] : [p.href])).filter((h) => h?.startsWith('/')) as string[];
		for (const href of [...hrefs, ...pages.map((p) => p.href)]) expect(routeExists(href), href).toBe(true);
	});
	it('une page ne se propose pas elle-même', () => {
		expect(otherPages(authDemo.href).map((p) => p.name)).toEqual(['Pipeline CI/CD', 'Infra self-host', 'SongSurf', 'Kata.io']);
	});
});

describe('journal des démos', () => {
	it('ne montre que les étapes déjà franchies', () => {
		expect(logUntil(authSteps, authDemo.log, 'login')).toEqual([authDemo.log.login]);
		expect(logUntil(authSteps, authDemo.log, 'denied')).toHaveLength(3);
		expect(logUntil(songSteps, songDemo.log, 'listen')).toHaveLength(songSteps.length);
	});
});

describe('boucle musicale', () => {
	it('accorde le la à 440 Hz', () => expect(frequency(69)).toBe(440));
	it('commence chaque note dans la boucle', () => {
		for (const n of notes()) {
			expect(n.at).toBeGreaterThanOrEqual(0);
			expect(n.at).toBeLessThan(LOOP_SECONDS - 0.05);
		}
	});
});
