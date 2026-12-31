/**
 * Page projet 01 « DevOps — Pipeline CI/CD » (cas d'étude, d'après la planche).
 * Dépôt public : rien qui identifie l'entreprise (ni nom, ni secteur, ni ville), aucune IP, aucun nom d'hôte.
 */
export const cicdPage = {
	title: 'DevOps — Pipeline CI/CD',
	titleLead: 'DevOps — Pipeline',
	titleAccent: 'CI/CD',
	line: 'Une appli métier critique, de Git à Kubernetes : suivez un merge jusqu’en production.',
	badge: 'En production',
	back: 'Tous les projets',
	contact: 'Contact',
	meta: [
		['Rôle', 'conception, déploiement, exploitation'],
		['Contexte', 'appli métier critique, éditeur de logiciels'],
		['Environnements', 'dev → IAT → UAT → prod']
	],
	flow: {
		n: '[ 01 ]',
		title: 'Suivre un merge jusqu’en prod',
		label: 'Étapes de la pipeline',
		play: 'Lancer le parcours',
		playing: 'En cours…',
		replay: 'Rejouer le parcours',
		prev: 'Étape précédente',
		next: 'Étape suivante',
		security: 'Sécurité'
	},
	vault: {
		n: '[ 02 ]',
		title: 'HashiCorp Vault, maîtrisé de bout en bout',
		layersLabel: 'Les couches de Vault, de l’extérieur vers le centre',
		toolKicker: '[ mon outil ] script Bash',
		toolTitle: 'Vault s’utilise comme Git.',
		toolText: 'J’ai écrit l’outil que les devs utilisent chaque jour pour gérer leurs secrets, avec les réflexes qu’ils ont déjà.',
		toolPoints: ['init · add · push · pull · status · list', 'versions et retour arrière', 'mini-menus dans le terminal'],
		termLabel: 'Démo de l’outil en ligne de commande',
		termTitle: 'terminal — app-metier',
		replay: '↻ rejouer'
	},
	end: { question: 'Envie d’en parler ?', others: 'Autres projets', cta: 'Me contacter' }
} as const;

/** Le guide public (GitBook). */
const guideUrl = 'https://rev0li-co.gitbook.io/rev0li_co-docs';
export const guide = {
	n: '[ 03 ]',
	title: 'Le guide, pour construire la vôtre',
	text: 'J’écris tout ce que j’ai appris dans un guide public, étape par étape. Il est en cours d’écriture.',
	cta: 'Lire le guide',
	href: guideUrl,
	chaptersLabel: 'Quelques chapitres',
	chapters: [
		{ label: 'Comprendre GitOps et Argo CD', href: `${guideUrl}/1.-comprendre/gitops-argocd-promotions` },
		{ label: 'Protéger les secrets', href: `${guideUrl}/1.-comprendre/identites-et-secrets` },
		{ label: 'Utiliser Helm', href: `${guideUrl}/2.-installer-et-exploiter/utiliser-helm` }
	]
} as const;

export type Step = { label: string; sub: string; title: string; text: string; sec: string };

export const steps: readonly Step[] = [
	{ label: 'Bitbucket', sub: 'code, revue, tests CI', title: 'Le code est validé avant le merge', text: 'Les tests CI tournent avant le merge ; le merge déclenche Jenkins par webhook.', sec: 'Le merge est le seul point d’entrée de la pipeline.' },
	{ label: 'Jenkins', sub: 'build automatique', title: 'Jenkins construit l’image', text: 'Jenkins récupère le code et construit une image Docker versionnée.', sec: 'Le build part uniquement du code mergé et testé.' },
	{ label: 'Registre', sub: 'images Docker', title: 'L’image est publiée', text: 'L’image est publiée dans le registre d’images interne.', sec: 'L’image ne contient aucun secret.' },
	{ label: 'Dépôt GitOps', sub: 'source de vérité', title: 'Jenkins met à jour le dépôt GitOps', text: 'Jenkins inscrit la nouvelle version dans le dépôt GitOps (Helm).', sec: 'Jenkins n’a aucun accès direct au cluster.' },
	{ label: 'Argo CD', sub: 'synchronisation', title: 'Argo CD applique le changement', text: 'Argo CD voit le changement et synchronise Kubernetes.', sec: 'Un retour en arrière, c’est revenir à un commit.' },
	{ label: 'Kubernetes', sub: 'déploiement, Vault, IaC', title: 'Kubernetes déploie, Vault injecte', text: 'Les pods démarrent et Vault y injecte les secrets. Cluster créé par Terraform, serveurs SUSE SLES 15 configurés par Ansible.', sec: 'Chaque appli ne lit que ses propres secrets (policy Vault).' },
	{ label: 'Supervision', sub: 'métriques, logs, traces', title: 'Tout est observé', text: 'Métriques Prometheus, logs et traces (Tempo), tout réuni dans Grafana.', sec: 'Un incident se diagnostique depuis un seul endroit.' }
];

/** Les 4 couches de la cible Vault, de l'extérieur vers le centre. */
export const layers: readonly (readonly [string, string])[] = [
	['Connexion', '4 portes, dont Microsoft 365 via Keycloak'],
	['Identité', 'un groupe ou un rôle'],
	['Policies', 'qui lit quoi ; le reste est refusé'],
	['Le secret', 'injecté au démarrage, jamais dans Git']
];

/** Les 4 méthodes de connexion, posées sur l'anneau extérieur (position en % de la cible). */
export const doors: readonly { name: string; x: number; y: number }[] = [
	{ name: 'OIDC', x: 75, y: 6.7 },
	{ name: 'AppRole', x: 95.3, y: 28.9 },
	{ name: 'Token', x: 95.3, y: 71.1 },
	{ name: 'Userpass', x: 75, y: 93.3 }
];

export type TermKind = 'cmd' | 'ok' | 'out' | 'sel' | 'hint';

/** Démo du terminal. Noms de commandes illustratifs. */
export const term: readonly (readonly [TermKind, string])[] = [
	['cmd', 'vault init app-metier'],
	['ok', '  ✓ chemins créés dans Vault et Jenkins'],
	['cmd', 'vault add DB_PASSWORD'],
	['cmd', 'vault add API_KEY'],
	['cmd', 'vault push'],
	['ok', '  ✓ secrets envoyés dans Vault'],
	['hint', '  ── un collègue, sur son poste ──'],
	['cmd', 'vault pull'],
	['ok', '  ✓ 2 secrets récupérés en local'],
	['cmd', 'vault push -m "rotation DB_PASSWORD"'],
	['ok', '  ✓ version 2 dans Vault · version 1 conservée'],
	['cmd', 'vault list'],
	['sel', '  ▸ app-metier/dev'],
	['out', '    app-metier/iat'],
	['out', '    app-metier/uat'],
	['hint', '  ↑↓ choisir · ⏎ ouvrir · q quitter']
];
