import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { otherPages, pages } from './demos';
import { projects } from './home';
import { demo, quests } from './quests';

const routeExists = (href: string) => existsSync(`src/routes${href.split('#')[0]}/+page.svelte`);

describe('pages projet', () => {
	it('chaque lien interne vers un projet ouvre une vraie page', () => {
		const hrefs = [projects.bonus.href, ...projects.items.flatMap((p) => [p.href, ...(p.parts ?? []).map((x) => x.href)])];
		for (const href of [...hrefs, ...pages.map((p) => p.href)].filter((h) => h.startsWith('/'))) expect(routeExists(href), href).toBe(true);
	});
	it('une page ne se propose pas elle-même', () => {
		expect(otherPages('/projets/infra').map((p) => p.name)).toEqual(['Pipeline CI/CD', 'Atelier IA', 'Kata.io']);
	});
});

describe('démos construites', () => {
	const built = (dir: string) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile() && /\.(html|js)$/.test(f.name)).map((f) => readFileSync(`${f.parentPath}/${f.name}`, 'utf8'));

	it.each(Object.values(demo.starts))('%s est là, et ne vise aucun vrai service', (src) => {
		expect(existsSync(`static${src}index.html`)).toBe(true);
		const code = built(`static${src}`).join('\n');
		expect(code).not.toMatch(/(songsurf|jellyfin|admin)\.rev0li\.duckdns\.org/);
		expect(code).not.toContain('fonts.googleapis.com');
	});

	it.each(Object.values(demo.starts))('%s ne parle ni de YouTube, ni de films, ni de téléchargeur', (src) => {
		expect(built(`static${src}`).filter((code) => /youtu|films|un film|téléchargeur/i.test(code))).toEqual([]);
	});

	it('chaque quête peut être cochée par une démo', () => {
		const code = Object.values(demo.starts).flatMap((src) => built(`static${src}`)).join('\n');
		for (const { id } of quests) expect(code, id).toMatch(new RegExp(`quest-${id}\\b`));
	});
});
