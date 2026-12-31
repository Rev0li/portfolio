/** Page projet Infra self-host. Dépôt public : aucune IP, aucun nom d'hôte, aucun port. */
export const infraPage = {
	title: 'Infra self-host',
	heading: 'Infra self-host : NAS + VPS, le serveur qui fait tourner ce site',
	line: 'Suivez une requête, du navigateur jusqu’à la maison.',
	back: 'Tous les projets',
	contact: 'Contact',
	try: 'Essayer la démo',
	faces: { label: 'Vue affichée', demo: 'Balade', sheet: 'Fiche' },
	scene: {
		label: 'Plan de l’infrastructure',
		hello: 'Suis-moi !',
		pause: 'Mettre en pause',
		play: 'Lire'
	},
	plan: {
		intro: '[ explorer le réseau ]',
		hint: 'clique sur un module pour voir ses détails',
		hintTouch: 'touche un module pour le déplier',
		detail: '[ détail ]',
		facts: [
			['rôle', 'seul, de la conception à la production'],
			['matériel', 'VPS OVH (Debian) + NAS Synology']
		],
		code: 'code',
		codeLink: 'github/Rev0li'
	},
	end: { question: 'Envie d’en parler ?', others: 'Autres projets', cta: 'Me contacter' }
} as const;

export type Step = {
	name: string;
	sub: string;
	text: string;
	/** Position de l'avion, puis de l'étiquette, dans un plan de 1200 × 500. */
	plane: readonly [number, number];
	pin: readonly [number, number];
	/** démo de cette pièce, si elle en a une */
	demo?: { label: string; href: string };
};

export const steps: readonly Step[] = [
	{ name: 'Visiteur', sub: 'toi, sur Internet', text: 'Tu tapes l’adresse du site. Ta demande part sur Internet et ne connaît qu’une adresse : celle de l’avant-poste.', plane: [225, 345], pin: [170, 408] },
	{ name: 'Pare-feu', sub: 'VPS OVH', text: 'Seul le strict nécessaire est ouvert. Tout le reste est refusé avant même d’entrer.', plane: [338, 212], pin: [338, 306] },
	{ name: 'Caddy', sub: 'reverse proxy', text: 'L’accueil chiffre la connexion, puis t’oriente vers le bon service.', plane: [455, 150], pin: [455, 230] },
	{ name: 'rev0auth', sub: 'authentification', text: 'Pour un service réservé aux membres, il faut montrer son badge : es-tu connecté, et as-tu le droit d’entrer ?', plane: [558, 222], pin: [558, 287], demo: { label: 'Essayer rev0auth', href: '#essayer' } },
	{ name: 'Tailscale', sub: 'le tunnel secret', text: 'L’avant-poste rejoint la maison par un tunnel chiffré, et n’y atteint que les services prévus.', plane: [700, 422], pin: [700, 440] },
	{ name: 'NAS', sub: 'une pièce par appli', text: 'La maison n’a aucune porte sur la rue. Chaque appli vit dans sa propre pièce, isolée des autres.', plane: [950, 180], pin: [950, 322] },
	{ name: 'Services', sub: 'musique, fichiers, films', text: 'Ta demande arrive enfin au service, qui te répond par le même chemin.', plane: [1060, 215], pin: [1062, 322], demo: { label: 'Essayer SongSurf', href: '#songsurf' } }
];

export type Zone = 'net' | 'vps' | 'link' | 'home';
export type Module = {
	zone: Zone;
	tag: string;
	name: string;
	role: string;
	/** 2 ou 3 phrases sans jargon : seul détail affiché en accordéon (≤ 1100 px). */
	plain: string;
	rows: readonly (readonly [string, string])[];
};

export const zones: readonly { id: Zone; name?: string; note?: string }[] = [
	{ id: 'net', name: 'Internet', note: 'public' },
	{ id: 'vps', name: 'VPS OVH', note: 'la seule entrée' },
	{ id: 'link' },
	{ id: 'home', name: 'Maison', note: 'privé · aucune porte' }
];

export const modules: readonly Module[] = [
	{ zone: 'net', tag: 'client', name: 'Visiteur', role: 'navigateur, HTTPS vers le VPS', plain: 'C’est toi. Ton navigateur ne connaît qu’une seule adresse : celle du VPS. Il n’a aucun accès direct à la maison.', rows: [['protocole', 'HTTPS'], ['connaît', 'une seule adresse : celle du VPS'], ['accès direct à la maison', 'aucun']] },
	{ zone: 'vps', tag: 'debian', name: 'Pare-feu', role: 'filtrage réseau du VPS', plain: 'Le gardien du VPS. Il ne laisse passer que le strict minimum et refuse tout le reste. Le système installe tout seul ses mises à jour de sécurité.', rows: [['système', 'Debian, mises à jour de sécurité automatiques'], ['ouvert', 'le strict minimum'], ['par défaut', 'tout le reste est refusé']] },
	{ zone: 'vps', tag: 'reverse proxy', name: 'Caddy', role: 'point d’entrée web, TLS automatique', plain: 'Il reçoit toutes les visites et envoie chacune vers la bonne appli. Il pose tout seul le cadenas HTTPS. Pour un service réservé, il demande d’abord l’accord de rev0auth.', rows: [['rôle', 'aiguille chaque requête vers le bon service'], ['TLS', 'certificats HTTPS automatiques'], ['service réservé', 'demande d’abord l’accord de rev0auth']] },
	{ zone: 'vps', tag: 'portail', name: 'rev0auth', role: 'la porte des membres', plain: 'Le videur des membres. Il vérifie que tu es connecté et que tu as le droit d’entrer, sinon il te renvoie vers la connexion. La console admin demande en plus le réseau privé et une clé physique.', rows: [['vérifie', 'la session et les droits'], ['sans session', 'renvoi vers la page de connexion'], ['console admin', 'réseau privé + clé physique']] },
	{ zone: 'link', tag: 'wireguard', name: 'Tailscale', role: 'tunnel chiffré', plain: 'Un tunnel chiffré entre le VPS et la maison. Le VPS n’y atteint que les services prévus. Côté maison, aucune porte n’est ouverte sur Internet.', rows: [['protocole', 'WireGuard, chiffré de bout en bout'], ['le VPS', 'n’atteint que les services prévus'], ['côté maison', 'aucun port ouvert sur Internet']] },
	{ zone: 'home', tag: 'synology', name: 'NAS', role: 'Docker, une pièce par appli', plain: 'Le serveur de la maison, un NAS Synology. Chaque appli vit dans son propre conteneur Docker, isolée des autres. Personne ne l’atteint directement depuis Internet.', rows: [['matériel', 'NAS Synology'], ['isolation', 'conteneurs Docker séparés par appli'], ['accès direct depuis Internet', 'aucun']] },
	{ zone: 'home', tag: 'docker', name: 'Services', role: 'musique, fichiers, films', plain: 'Les applis elles-mêmes : SongSurf, Seafile, Jellyfin, CouchDB et ce portfolio. On y arrive toujours par le VPS et le tunnel. SongSurf est réservé aux membres.', rows: [['applis', 'SongSurf, Seafile, Jellyfin, CouchDB, ce portfolio'], ['depuis Internet', 'toujours par le VPS et le tunnel'], ['SongSurf', 'réservé aux membres de rev0auth']] },
	{ zone: 'home', tag: 'script', name: 'Sauvegardes', role: 'scripts maison, planifiés', plain: 'Des scripts maison qui tournent tout seuls. Les secrets sont copiés chaque nuit à deux endroits, les notes chaque jour. La restauration des secrets a été testée.', rows: [['secrets', 'chaque nuit, copiés à deux endroits'], ['notes', 'chaque jour'], ['restauration', 'testée pour les secrets']] }
];
