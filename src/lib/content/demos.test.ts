import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { authDemo, otherPages, pages, songDemo } from './demos';
import { projects } from './home';

const routeExists = (href: string) => existsSync(`src/routes${href}/+page.svelte`);

describe('pages projet', () => {
	it('chaque lien interne vers un projet ouvre une vraie page', () => {
		const hrefs = [projects.bonus.href, ...projects.items.flatMap((p) => [p.href, ...(p.parts ?? []).map((x) => x.href)])];
		for (const href of [...hrefs, ...pages.map((p) => p.href)]) expect(routeExists(href), href).toBe(true);
	});
	it('une page ne se propose pas elle-même', () => {
		expect(otherPages(authDemo.href).map((p) => p.name)).toEqual(['Infra self-host', 'SongSurf', 'Pipeline CI/CD', 'Atelier IA', 'Kata.io']);
	});
});

describe('démos construites', () => {
	const built = (dir: string) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile() && /\.(html|js)$/.test(f.name)).map((f) => readFileSync(`${f.parentPath}/${f.name}`, 'utf8'));

	it.each([authDemo, songDemo])('$title est là, et ne vise aucun vrai service', ({ src }) => {
		expect(existsSync(`static${src}index.html`)).toBe(true);
		const code = built(`static${src}`).join('\n');
		expect(code).not.toMatch(/(songsurf|jellyfin|admin)\.rev0li\.duckdns\.org/);
		expect(code).not.toContain('fonts.googleapis.com');
	});
});
