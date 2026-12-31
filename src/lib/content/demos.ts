/**
 * Démos de rev0auth et SongSurf : les vraies interfaces, avec un faux serveur dans le
 * navigateur (dossier demos/). Aucun compte, aucun envoi, aucun téléchargement.
 */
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
	{ name: 'rev0auth', href: '/projets/rev0auth' },
	{ name: 'SongSurf', href: '/projets/songsurf' },
	{ name: 'Pipeline CI/CD', href: '/projets/cicd' },
	{ name: 'Atelier IA', href: '/projets/ia' },
	{ name: 'Kata.io', href: '/projets/kata' }
] as const;

/** Les autres pages projet, sans celle qu'on regarde. */
export const otherPages = (href: string) => pages.filter((p) => p.href !== href);

export type Demo = {
	href: string;
	title: string;
	line: string;
	code: string;
	/** adresse de la démo construite par demos/build.mjs */
	src: string;
	window: string;
	frameTitle: string;
	facts: readonly string[];
};

export const authDemo: Demo = {
	href: '/projets/rev0auth',
	title: 'rev0auth',
	line: 'Une seule porte pour tous mes services. Entrez, le compte est prêt.',
	code: 'https://github.com/Rev0li/rev0auth',
	src: '/demo/rev0auth/',
	window: 'rev0auth',
	frameTitle: 'Démo de rev0auth',
	facts: [
		'Le mot de passe est vérifié avec Argon2. Une seule session ouvre ensuite tous les services.',
		'La console, dans le menu du compte, demande en plus le rôle admin et une clé de sécurité physique.',
		'Une fois entré, SongSurf s’ouvre sans se reconnecter, comme en vrai.'
	]
};

export const songDemo: Demo = {
	href: '/projets/songsurf',
	title: 'SongSurf',
	line: 'D’un simple lien à une bibliothèque bien rangée.',
	code: 'https://github.com/Rev0li/SongSurf',
	src: '/demo/songsurf/',
	window: 'songsurf',
	frameTitle: 'Démo de SongSurf',
	facts: [
		'Les titres passent dans une file d’attente, qui survit à un redémarrage du serveur.',
		'Chaque fichier est rangé par artiste et album, pochette incluse : Jellyfin le reconnaît aussitôt.',
		'Ici, le téléchargement est simulé, avec des œuvres du domaine public.'
	]
};
