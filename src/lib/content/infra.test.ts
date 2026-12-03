import { describe, expect, it } from 'vitest';
import { infraPage, modules, steps, zones } from './infra';

describe('contenu de la page Infra', () => {
	it('ne contient ni IP, ni port, ni nom de domaine interne', () => {
		const all = JSON.stringify([infraPage, modules, steps, zones]);
		expect(all).not.toMatch(/\d{1,3}(\.\d{1,3}){3}/);
		expect(all).not.toMatch(/:\d{2,5}\b/);
		expect(all).not.toMatch(/duckdns|\.ts\.net/i);
	});
	it('a au moins un module par zone', () => {
		for (const z of zones) expect(modules.some((m) => m.zone === z.id)).toBe(true);
	});
	it('garde les étapes dans le plan de 1200 × 500', () => {
		for (const { plane, pin } of steps)
			for (const [x, y] of [plane, pin]) {
				expect(x).toBeGreaterThan(0);
				expect(x).toBeLessThan(1200);
				expect(y).toBeGreaterThan(0);
				expect(y).toBeLessThan(500);
			}
	});
});
