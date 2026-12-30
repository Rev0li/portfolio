/**
 * Mini-démos simulées de rev0auth et SongSurf : textes et déroulé.
 * Tout se passe dans le navigateur : aucun compte, aucun envoi, aucun téléchargement.
 */
export const demoLabels = {
	back: 'Tous les projets',
	contact: 'Contact',
	behind: 'Ce qui se passe derrière',
	simulated: 'Simulation : rien n’est envoyé.',
	restart: 'Recommencer',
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

export type AuthStep = 'login' | 'portal' | 'denied' | 'key' | 'open';
export const authSteps: readonly AuthStep[] = ['login', 'portal', 'denied', 'key', 'open'];

export const authDemo = {
	href: '/projets/rev0auth',
	title: 'rev0auth',
	line: 'Une seule porte pour tous mes services. Essayez de la passer.',
	code: 'https://github.com/Rev0li/rev0auth',
	/** Ce que fait le vrai portail à chaque étape */
	log: {
		login: 'Pas de session : le visiteur arrive sur la page de connexion.',
		portal: 'Mot de passe vérifié avec Argon2. Une session s’ouvre, valable pour tous les services.',
		denied: 'Le rôle est relu côté serveur : « membre » ne suffit pas pour la console.',
		key: 'Rôle « admin » accepté. Il manque encore la clé de sécurité physique.',
		open: 'Clé reconnue : la console s’ouvre, et le passage est noté dans le journal.'
	} satisfies Record<AuthStep, string>,
	login: { window: 'connexion', title: 'Connexion', user: 'Pseudo', pass: 'Mot de passe', account: 'demo', submit: 'Se connecter' },
	portal: { window: 'portail', title: 'Bienvenue, demo', role: 'rôle : membre', console: 'Console admin', consoleLine: 'Gérer les membres et les accès', services: 'Musique et films', servicesLine: 'Ouverts à tous les membres', open: 'ouvert', enter: 'Entrer' },
	denied: { window: 'accès refusé', title: 'Accès refusé', text: 'La console est réservée au rôle admin.', action: 'Réessayer en admin' },
	key: { window: 'clé de sécurité', title: 'Touchez votre clé', text: 'Le bon rôle ne suffit pas : il faut aussi la clé physique.', action: 'Toucher la clé' },
	open: { window: 'console admin', title: 'Vous êtes dans la console', text: 'Le bon rôle, la bonne clé : la porte s’ouvre.', role: 'rôle : admin' }
} as const;

export type SongStep = 'find' | 'sort' | 'saving' | 'listen';
export const songSteps: readonly SongStep[] = ['find', 'sort', 'saving', 'listen'];

export const songDemo = {
	href: '/projets/songsurf',
	title: 'SongSurf',
	line: 'D’un simple lien à une bibliothèque bien rangée.',
	code: 'https://github.com/Rev0li/SongSurf',
	log: {
		find: 'Vous collez un lien. SongSurf lit ses informations avant de télécharger quoi que ce soit.',
		sort: 'Titre, artiste et album sont remplis tout seuls. L’invité est repéré et crédité à part.',
		saving: 'Le morceau passe dans une file d’attente, qui survit à un redémarrage.',
		listen: 'Fichier rangé par artiste et album, pochette incluse : Jellyfin le reconnaît aussitôt.'
	} satisfies Record<SongStep, string>,
	find: { window: 'songsurf — ajouter', title: 'Ajouter un titre', label: 'Lien du morceau', link: 'https://exemple.test/premier-service', action: 'Analyser le lien' },
	sort: {
		window: 'songsurf — vérifier',
		title: 'Tout est déjà rempli',
		fields: [['Titre', 'Premier service feat. Onigiri'], ['Artistes', 'Rev0 ; Onigiri'], ['Album', 'Mise en place']],
		action: 'Ajouter à ma musique'
	},
	saving: { window: 'songsurf — en cours', title: 'Ajout en cours…' },
	listen: {
		window: 'songsurf — ma musique',
		title: 'Premier service',
		artist: 'Rev0, Onigiri',
		path: ['Rev0', 'Mise en place', 'Premier service feat. Onigiri.mp3'],
		pathLabel: 'Emplacement du fichier',
		play: 'Écouter',
		stop: 'Arrêter',
		note: 'Petite boucle créée pour cette démo, jouée par votre navigateur.'
	}
} as const;

/** Phrases du journal jusqu'à l'étape en cours, dans l'ordre. */
export function logUntil<S extends string>(steps: readonly S[], log: Record<S, string>, current: S): string[] {
	return steps.slice(0, steps.indexOf(current) + 1).map((s) => log[s]);
}
