import { describe, expect, it, vi } from 'vitest';
import { cached, count, githubStats, keepLast } from './github';

const total = (n: unknown) => new Response(JSON.stringify({ total_count: n }));

describe('count', () => {
	it('lit total_count', async () => {
		expect(await count('issues', 'x', vi.fn().mockResolvedValue(total(221)))).toBe(221);
	});
	it('null si GitHub refuse, ne répond pas ou répond autre chose', async () => {
		expect(await count('issues', 'x', vi.fn().mockResolvedValue(new Response(null, { status: 403 })))).toBeNull();
		expect(await count('issues', 'x', vi.fn().mockRejectedValue(new Error()))).toBeNull();
		expect(await count('issues', 'x', vi.fn().mockResolvedValue(total('beaucoup')))).toBeNull();
	});
});

describe('githubStats', () => {
	it('dépôts publics seulement, commits sur 30 jours', async () => {
		const f = vi.fn(async (url: string) => total(url.includes('/issues') ? 221 : 124));
		expect(await githubStats('Rev0li', new Date('2026-12-23T12:00:00Z'), f as unknown as typeof fetch)).toEqual({ prsMerged: 221, commitsMonth: 124 });
		const urls = f.mock.calls.map(([url]) => url);
		expect(urls.every((u) => u.includes('is:public'))).toBe(true);
		expect(urls.find((u) => u.includes('/commits'))).toContain('committer-date:>=2026-11-23');
	});
});

describe('keepLast', () => {
	it('garde la dernière valeur connue, chiffre par chiffre', () => {
		expect(keepLast({ prsMerged: 10, commitsMonth: 5 }, { prsMerged: null, commitsMonth: 6 })).toEqual({ prsMerged: 10, commitsMonth: 6 });
		expect(keepLast(null, { prsMerged: null, commitsMonth: null })).toEqual({ prsMerged: null, commitsMonth: null });
	});
});

describe('cached', () => {
	it('une seule mesure pendant la durée de vie, même en rafale', async () => {
		let t = 0;
		const load = vi.fn().mockResolvedValue(1);
		const get = cached(1000, load, () => t);
		await Promise.all([get(), get(), get()]);
		await get();
		expect(load).toHaveBeenCalledTimes(1);
		t = 1001;
		await get();
		expect(load).toHaveBeenCalledTimes(2);
	});
});
