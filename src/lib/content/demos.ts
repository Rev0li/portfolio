/** Pages projet et mots communs à leurs pieds de page. */
export const demoLabels = {
	back: 'Tous les projets',
	contact: 'Contact',
	behind: 'Ce qui se passe derrière',
	simulated: 'La vraie appli, avec un faux serveur : rien n’est envoyé.',
	restart: 'Recommencer',
	full: 'Plein écran',
	code: 'Voir le code',
	question: 'Envie d’en parler ?',
	cta: 'Me contacter',
	others: 'Autres projets'
} as const;

export const pages = [
	{ name: 'Infra self-host', href: '/projets/infra' },
	{ name: 'Pipeline CI/CD', href: '/projets/cicd' },
	{ name: 'Atelier IA', href: '/projets/ia' },
	{ name: 'Kata.io', href: '/projets/kata' }
] as const;

/** Les autres pages projet, sans celle qu'on regarde. */
export const otherPages = (href: string) => pages.filter((p) => p.href !== href);
