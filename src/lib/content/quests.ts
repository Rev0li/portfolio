/**
 * Le module à essayer, sous la page Infra : la vraie connexion et le vrai SongSurf,
 * avec un faux serveur (dossier demos/). Chaque quête est cochée par la démo elle-même,
 * qui envoie son `id` quand l'action est vraiment faite.
 */
export type Quest = {
	id: 'login' | 'request' | 'console' | 'songsurf' | 'download' | 'fill';
	title: string;
	/** où cliquer */
	hint: string;
	/** ce qui vient de se passer dans la vraie plateforme */
	fact: string;
};

export const quests: readonly Quest[] = [
	{ id: 'login', title: 'Passe la porte', hint: 'Le compte est déjà rempli : clique sur « Se connecter ».', fact: 'rev0auth vérifie le mot de passe avec Argon2. Une seule session ouvre ensuite tous les services.' },
	{ id: 'request', title: 'Fais une demande', hint: 'Dans « Mon espace », écris ce qu’il te faut, puis « Demander ».', fact: 'La demande arrive chez l’admin. Les autres membres la voient, sans ton nom.' },
	{ id: 'console', title: 'Entre dans la console', hint: 'Clique sur ton avatar, puis « Console ».', fact: 'Le rôle admin ne suffit pas : en vrai, il faut aussi le réseau privé et une clé physique.' },
	{ id: 'songsurf', title: 'Ouvre SongSurf', hint: 'Dans la barre du haut, juste à côté de « Mon espace ».', fact: 'Aucun mot de passe à retaper : Caddy a demandé à rev0auth si tu pouvais entrer.' },
	{ id: 'download', title: 'Télécharge un morceau', hint: '« Coller le lien copié », puis « Ajouter ». Attends la fin de la barre.', fact: 'En vrai, le NAS range le fichier par artiste et album, et Jellyfin le reconnaît aussitôt.' },
	{ id: 'fill', title: 'Complète un album', hint: 'Dans « Ma musique », ouvre « À remplir ». L’année qui manque : 1893.', fact: 'L’info est écrite dans chaque fichier : elle suit la musique partout.' }
];

export const demo = {
	title: 'À toi d’essayer',
	line: 'La vraie plateforme, avec un faux serveur. Tu ne peux rien casser.',
	window: 'plateforme',
	frameTitle: 'Démo de la plateforme : connexion et SongSurf',
	/** ancre de la page → démo ouverte */
	starts: { '#essayer': '/demo/rev0auth/', '#songsurf': '/demo/songsurf/' } as Record<string, string>,
	questsTitle: 'Quêtes',
	done: 'fait',
	learned: 'Ce qui vient de se passer',
	finished: { title: 'Tour complet !', text: 'Tu connais la plateforme aussi bien que moi, ou presque.', cta: 'En parler avec moi' },
	simulated: 'Tout est inventé, rien n’est envoyé. Musique du domaine public.',
	restart: 'Recommencer',
	full: 'Plein écran',
	code: [{ label: 'Code de rev0auth', href: 'https://github.com/Rev0li/rev0auth' }, { label: 'Code de SongSurf', href: 'https://github.com/Rev0li/SongSurf' }]
} as const;
