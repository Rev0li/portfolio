/**
 * Textes de la page d'accueil (FR). Aucun texte en dur dans les composants :
 * ce fichier passera dans les messages Paraglide avec PF-06.
 */

export const hero = {
	tagline: 'Samouraï des fourneaux, devenu sensei de la prod.',
	name: 'Ingénieur\nDevOps & IA',
	nameLabel: 'Ingénieur DevOps et IA',
	avatarAlt: 'Portrait d’Oliver Kientzler',
	github: 'GitHub',
	statement: ['Un site qui marche le jour J, c’est facile.', 'Qu’il marche encore dans un an, c’est mon métier.'],
	discover: 'Voir mes projets'
} as const;

/** [nom affiché, clé d'icône], par ordre d'importance */
export const peek: readonly (readonly [string, string])[] = [
	['Kubernetes', 'kubernetes'],
	['Claude Code', 'claude'],
	['HashiCorp Vault', 'vault'],
	['Docker', 'docker']
];

export type Tool = readonly [name: string, where: string, icon: string];
export type StackDomain = readonly [domain: string, tools: readonly Tool[]];

export const stack: readonly StackDomain[] = [
	['DevOps & CI/CD', [
		['Kubernetes', 'Stage — déploiement d’une appli métier sur dev, IAT, UAT et prod.', 'kubernetes'],
		['Helm', 'Stage — charts de déploiement par environnement.', 'helm'],
		['GitOps', 'Stage — l’état voulu de chaque environnement est décrit dans Git.', 'git'],
		['Jenkins', 'Stage — pipelines de build et de tests.', 'jenkins'],
		['Bitbucket', 'Stage — dépôts, pull requests et revues de code.', 'bitbucket'],
		['Docker', 'Partout — stage, mes services perso, projets 42.', 'docker'],
		['GitHub Actions', 'Perso — CI de ce portfolio.', 'githubactions']
	]],
	['Sécurité & observabilité', [
		['HashiCorp Vault', 'Stage et perso — les secrets, jamais dans le code.', 'vault'],
		['Prometheus', 'Stage — métriques des services.', 'prometheus'],
		['Grafana', 'Stage — tableaux de bord.', 'grafana'],
		['Tempo', 'Stage — traces des requêtes.', 'grafana'],
		['2FA · Argon2', 'Perso et 42 — rev0auth, Transcendence.', 'key']
	]],
	['Systèmes & réseau', [
		['Linux · Fedora', 'Perso — mon poste, installé et configuré par script.', 'fedora'],
		['SUSE SLES 15', 'Stage — serveurs de l’entreprise.', 'suse'],
		['Windows', 'Stage et perso — postes de travail.', 'windows'],
		['Tailscale', 'Perso — réseau privé entre mon NAS et mon VPS.', 'tailscale'],
		['Caddy · Nginx', 'Perso et 42 — reverse proxy et TLS.', 'caddy'],
		['NAS + VPS', 'Perso — mon infra self-host.', 'synology']
	]],
	['Backend & données', [
		['Java 25', 'Stage — refactorisation d’une appli métier.', 'java'],
		['Node.js', '42 et perso.', 'nodedotjs'],
		['Python', 'Perso — SongSurf.', 'python'],
		['PostgreSQL', 'Perso — rev0auth.', 'postgresql'],
		['SQLite · Prisma', '42 — Transcendence.', 'prisma'],
		['PHP · MySQL', 'Formation.', 'php']
	]],
	['Frontend', [
		['TypeScript', 'Partout — stage, perso, 42.', 'typescript'],
		['Angular 22', 'Stage — refactorisation et i18n.', 'angular'],
		['SvelteKit · Svelte 5', 'Perso et 42 — rev0auth, ce portfolio, Transcendence.', 'svelte'],
		['React · Next.js', 'Formation et entrepreneuriat.', 'react'],
		['HTML · CSS', 'Partout.', 'html5']
	]],
	['IA & automatisation', [
		['Claude Code', 'Au quotidien, piloté par tickets et revues.', 'claude'],
		['GitHub Copilot', 'Assistant de code dans l’éditeur.', 'githubcopilot'],
		['n8n', 'Perso — automatisation de workflows.', 'n8n']
	]],
	['Bas niveau & Web3', [
		['Scripts shell', 'Perso — sauvegardes, installation, fin des commandes répétitives.', 'gnubash'],
		['Dotfiles', 'Perso — mon environnement versionné et réinstallable.', 'term'],
		['C · C++', '42 — shell, tri, librairie standard, raytracer.', 'cplusplus'],
		['Lua', 'Perso.', 'lua'],
		['Solidity · ethers.js', 'Formation blockchain.', 'solidity']
	]]
];

export const stackLabels = {
	open: (more: number) => `+ ${more} · toute ma stack`,
	close: 'Fermer ma stack',
	title: (count: number) => `stack.app — ${count} outils`,
	domains: '[ domaine ]',
	tools: '[ outils · où je les utilise ]',
	peek: 'Outils principaux',
	domainHint: 'touchez un domaine',
	domainPos: (pos: number, total: number) => `[ ${pos} / ${total} ]`
} as const;

export type Level = { tag: string; years: string; title: string; text: string; color: string; current?: boolean };

export const history = {
	number: '[ 02 ]',
	title: ['Du coup de feu', 'au déploiement'],
	levels: [
		{ tag: 'LV.1', years: '2010 — 2020', title: 'Cuisinier', text: ' pendant dix ans, j’ai appris en plein coup de feu : la mise en place fait tout, un plat raté ne sort pas.', color: 'var(--rv-ocre)' },
		{ tag: 'LV.2', years: '2020 — 2024', title: 'Entrepreneur', text: ', j’ai lancé seul vidéo, e-commerce et sites web. Lancer, c’est facile. Faire tenir, beaucoup moins.', color: 'var(--rv-rose)' },
		{ tag: 'LV.3', years: '2024 — 2026', title: '42 Lyon', text: ', sans profs : apprendre des autres, se gérer seul, et relire le code d’un pair avec un œil critique mais constructif.', color: 'var(--rv-violet)' },
		{ tag: 'LV.MAX', years: '2026 — maintenant', title: 'Aujourd’hui', text: ', les commandes sont devenues des déploiements, la mise en place un pipeline, et le plat une idée servie en production, sécurisée.', color: 'var(--rv-turq)', current: true }
	] satisfies Level[],
	next: { question: 'Un projet en tête ?', label: '[ 03 ] Contact' }
} as const;

export type ProjectPreview = 'infra' | 'cicd' | 'ai' | 'kata';
export type Project = {
	n: string;
	preview: ProjectPreview;
	name: string;
	app: string;
	kind: string;
	/** ce qui posait problème, en une phrase */
	problem: string;
	/** ce que j'ai construit pour y répondre */
	solution: string;
	href: string;
	cta: string;
	/** pièces du projet qui ont leur propre démo */
	parts?: readonly { label: string; href: string }[];
};

const kataUrl = 'https://kata-io.vercel.app';

export const projects = {
	number: '[ 01 ]',
	title: 'Projets',
	sub: 'Trois problèmes concrets, et ce que j’ai construit pour les résoudre.',
	listLabel: 'Projets, par ordre d’importance',
	problemLabel: 'Le problème',
	solutionLabel: 'Ma solution',
	partsLabel: 'À essayer aussi',
	items: [
		{ n: '01', preview: 'infra', name: 'Ma plateforme', app: 'plateforme.app', kind: 'Projet perso · en service', problem: 'Ouvrir mes services au monde, sans ouvrir ma maison.', solution: 'Une seule entrée publique, une seule connexion, et un tunnel chiffré jusqu’à la maison. Ce site passe par là.', href: '/projets/infra', cta: 'Suivre une demande', parts: [{ label: 'La porte : rev0auth', href: '/projets/infra#essayer' }, { label: 'La musique : SongSurf', href: '/projets/infra#songsurf' }] },
		{ n: '02', preview: 'cicd', name: 'Pipeline CI/CD', app: 'pipeline.app', kind: 'Projet pro · en entreprise', problem: 'Livrer une appli métier critique, sans mise en prod à la main.', solution: 'Un pipeline de sept étapes, de Git à Kubernetes. Les secrets restent dans Vault, jamais dans le code.', href: '/projets/cicd', cta: 'Voir le cas d’étude' },
		{ n: '03', preview: 'ai', name: 'Atelier IA', app: 'atelier.app', kind: 'Au quotidien', problem: 'Aller vite avec l’IA, sans perdre la main.', solution: 'Je parle, elle propose, je tranche. Mes outils gardent la mémoire et posent les limites.', href: '/projets/ia', cta: 'Visiter l’atelier' }
	] satisfies Project[] as readonly Project[],
	bonus: { text: 'Et pour le plaisir, un jeu de kung-fu :', label: 'Kata.io', href: '/projets/kata' },
	previews: {
		cicdTop: 'git push · commit a3f9c1',
		cicdSteps: ['Code', 'Revue', 'Build & tests', 'Image', 'GitOps', 'dev · IAT · UAT', 'prod'],
		cicdBottom: '7 étapes · 0 mise en prod à la main',
		infraZones: ['[ internet ]', '[ vps · public ]', '[ tunnel ]', '[ maison ]'],
		infraNodes: ['Visiteur', 'Pare-feu', 'Caddy', 'rev0auth', 'Tailscale', 'NAS'],
		infraServices: ['SongSurf', 'Seafile', 'Jellyfin', 'CouchDB', 'portfolio'],
		aiSteps: ['Je parle', 'L’IA propose', 'Je tranche'],
		kata: 'premier à 3 éjections'
	},
	next: { question: 'Et d’où je viens ?', label: '[ 02 ] Mon parcours' }
} as const;

/** Une vraie demande, du début à la fin : l'espacement de l'accueil (PF-35 et PF-36). */
export type Step = { name: string; by: 'moi' | 'IA'; text: string; note: string; links?: { label: string; href: string }[] };

export const method = {
	window: 'demande.app',
	steps: [
		{ name: 'Je demande', by: 'moi', text: '« Sur PC, l’espacement n’est pas tout à fait bien fait. »', note: 'Dictée à voix haute, avec une capture d’écran.' },
		{ name: 'L’IA propose', by: 'IA', text: 'Titre et photo à l’échelle de l’écran, quatre logos au lieu de huit.', note: 'Elle explique la cause avant de corriger : des tailles bloquées, quel que soit l’écran.' },
		{ name: 'Je tranche', by: 'moi', text: '« Dans l’ordre : Kubernetes, Claude, Vault, Docker. »', note: 'Et le fond noir de Vault disparaît.' },
		{ name: 'On vérifie', by: 'IA', text: '45 tests et huit tailles d’écran.', note: 'Si un contrôle échoue, rien ne part en ligne.' },
		{ name: 'En ligne', by: 'moi', text: 'C’est l’accueil que vous venez de voir.', note: 'Le code est public, chaque changement aussi.', links: [
			{ label: 'L’espacement', href: 'https://github.com/Rev0li/portfolio/pull/67' },
			{ label: 'Les logos', href: 'https://github.com/Rev0li/portfolio/pull/69' }
		] }
	] satisfies Step[] as readonly Step[],
	next: { question: 'Et d’où je viens ?', label: '[ 03 ] Mon parcours' }
} as const;

export const contact = {
	number: '[ 03 ]',
	title: 'On en parle ?',
	links: [
		{ label: 'LinkedIn', icon: '↗', href: 'https://www.linkedin.com/in/oliver-kientzler-48088020a/' },
		{ label: 'GitHub', icon: '↗', href: 'https://github.com/Rev0li' },
		{ label: 'Télécharger le CV', icon: '↓', href: '/cv.pdf', cv: true }
	],
	email: 'chester.snyder143@anonaddy.me',
	window: 'message.txt',
	pitch: ['Un mot suffit.', 'Je réponds sous 48 h.'],
	write: 'M’écrire',
	footer: { built: '[ construit en SvelteKit, servi depuis mon NAS ]', copyright: '© 2026 Oliver Kientzler' }
} as const;

export const stats = {
	region: 'Mon activité publique sur GitHub',
	prs: 'PR fusionnées',
	commits: 'commits en 30 jours',
	deployed: 'dernière mise en ligne',
	link: 'Voir sur GitHub'
} as const;

/** Page projet Kata.io : le jeu dans une fenêtre, sur ordinateur. */
export const kataPage = {
	url: kataUrl,
	title: 'Kata.io',
	back: 'Tous les projets',
	line: 'Kung-fu dans le navigateur, contre les gardiens du temple.',
	stack: 'Phaser 4 · TypeScript · Vite · Vercel',
	window: 'kata.io',
	frameTitle: 'Jeu Kata.io',
	launch: 'Lancer le jeu',
	launchHint: 'Se joue ici, sans quitter le site.',
	openTab: 'Ouvrir dans un onglet',
	small: 'Le jeu s’ouvre à part sur ce format d’écran.',
	play: 'Jouer à Kata.io'
} as const;
