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
	}
} as const;

export type Message =
	| { by: 'moi'; /** ce que je fais à ce moment-là */ move: string; text: string }
	| { by: 'IA'; /** affiché pendant qu'elle travaille */ work: string; text: string; proof?: string; link?: { label: string; href: string } };

const result = { label: 'Essayer le résultat', href: '/projets/infra#essayer' };

/** Un vrai échange, raccourci : les démos de la page Infra (PF-41 et PF-42). */
export const chat = {
	title: 'Comment j’avance avec l’IA',
	line: 'Un vrai échange, raccourci.',
	/** visible sans attendre la fin de la discussion */
	result,
	label: 'Échange entre Oliver et l’IA',
	me: 'Oliver',
	ai: 'L’IA',
	placeholder: 'Je dicte…',
	all: 'Tout afficher',
	replay: 'Rejouer',
	close: 'Fermer la discussion',
	reopen: 'Revoir l’échange',
	unread: ['nouveau message', 'nouveaux messages'],
	messages: [
		{ by: 'moi', move: 'Je dis ce qui ne va pas', text: 'La démo de SongSurf est à refaire. Personne ne va cliquer jusque-là.' },
		{ by: 'IA', work: 'Relit la page', text: 'Je propose la vraie interface, avec un faux serveur dans le navigateur. Elle est vivante dès l’ouverture.' },
		{ by: 'moi', move: 'Je valide, et je précise', text: 'Oui. D’abord ma connexion, puis SongSurf. Et montre le téléchargement, avec de la musique libre de droits.' },
		{ by: 'IA', work: 'Construit les deux démos', text: 'C’est prêt. On passe de l’une à l’autre sans se reconnecter.', proof: 'Testé sur Chromium et Firefox' },
		{ by: 'moi', move: 'J’apporte l’idée', text: 'J’aimerais tout réunir sous la page Infra, avec des quêtes pour donner envie d’explorer.' },
		{ by: 'IA', work: 'Joue les six quêtes', text: 'Six quêtes, cochées quand l’action est vraiment faite. Mais une alerte de sécurité est rouge : j’attends ton accord pour publier.', proof: '47 tests verts' },
		{ by: 'moi', move: 'Je doute, je fais vérifier', text: 'J’ai reçu un message de GitGuardian sur le portfolio. Vérifie.' },
		{ by: 'IA', work: 'Analyse tout l’historique du code', text: 'Fausse alerte : il prend « Mot de passe réinitialisé », un texte de l’interface, pour un vrai mot de passe.', proof: 'Aucun secret trouvé' },
		{ by: 'moi', move: 'Je tranche', text: 'Oui, vas-y.' },
		{ by: 'IA', work: 'Met en ligne', text: 'C’est en ligne. À vous de jouer.', link: result }
	] satisfies Message[] as readonly Message[]
} as const;
