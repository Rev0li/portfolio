/** Page Atelier IA : quatre problèmes du quotidien avec l'IA, et l'outil qui répond à chacun. */
export type Tool = { problem: string; name: string; solution: string; link?: { label: string; href: string } };

export const aiPage = {
	title: 'Atelier IA',
	line: 'Aller vite avec l’IA, sans perdre la main.',
	tools: {
		title: 'Mes outils',
		problem: 'Le problème',
		solution: 'Ma solution',
		items: [
			{ problem: 'Écrire de longues consignes prend du temps.', name: 'whisper-type', solution: 'Je parle, le texte s’écrit là où est mon curseur. La voix ne quitte pas mon ordinateur.', link: { label: 'Voir le code', href: 'https://github.com/Rev0li/Speech-to-text-whisper' } },
			{ problem: 'Lire de longues réponses aussi.', name: 'claude-voix', solution: 'L’essentiel de chaque réponse est lu à voix haute, en français et en local.', link: { label: 'Voir le code', href: 'https://github.com/Rev0li/atelier-claude' } },
			{ problem: 'L’IA oublie tout d’une session à l’autre.', name: 'Mes skills', solution: 'Des méthodes écrites une fois, rejouées à chaque projet. Chaque ticket garde ce qui est fait, décidé et testé : la session suivante reprend là.', link: { label: 'Voir les tickets', href: 'https://github.com/Rev0li/portfolio/issues?q=is%3Aissue' } },
			{ problem: 'Elle peut aussi se tromper.', name: 'Des limites claires', solution: 'Les fichiers de secrets lui sont fermés. Tout passe par des tests, et les mises en ligne sensibles attendent mon accord.' }
		] satisfies Tool[] as readonly Tool[]
	},
	method: { title: 'Une vraie demande, du début à la fin' }
} as const;
