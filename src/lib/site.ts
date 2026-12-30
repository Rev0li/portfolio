/** Données de base du site, partagées par les pages. */
export const site = {
	name: 'Oliver Kientzler',
	job: 'Ingénieur DevOps & IA',
	/** adresse publique, sans barre finale */
	url: 'https://portfolio.rev0li.duckdns.org',
	title: 'Portfolio — rev0li',
	github: 'https://github.com/Rev0li',
	githubUser: 'Rev0li'
} as const;

/** Titre d'onglet : « Page · Portfolio — rev0li », ou le titre seul. */
export function pageTitle(page?: string): string {
	return page ? `${page} · ${site.title}` : site.title;
}
