# 02 — Architecture (de départ)

> ⚠️ **Architecture de départ, susceptible d'évoluer.** Ce document est un point
> de départ, pas un contrat. Quand l'archi change en cours de route, mettre ce
> fichier à jour et noter le changement.

## Vue d'ensemble

```
Visiteur ──HTTPS──▶ VPS (reverse proxy, TLS)
                        │ Tailscale
                        ▼
                  NAS : conteneur portfolio (SvelteKit / Node, port 3000 → 49154)
                        │
                        ├─▶ pages pré-rendues FR / EN (contenu statique)
                        ├─▶ /api/github   ──▶ chiffres publics GitHub (cache 10 min)
```

## Composants
| Composant | Rôle | Techno |
|---|---|---|
| `MenuBar` | Barre fixe : nom, langue, thème, horloge, statut live | Svelte |
| `Window` | Habillage System 7 / Aqua d'une section | Svelte + CSS MyCss |
| Hero | Nom, intitulé, phrase d'accroche, statut de disponibilité, avatar pixel | Svelte |
| Chiffres GitHub | PR fusionnées, commits sur 30 jours, dernière mise en ligne | Svelte + `/api/github` |
| Schéma pipeline | Vulgarisation du CI/CD du stage (ADR-005) | SVG inline + Svelte |
| Atelier IA (`/projets/ia`) | Un vrai échange rejoué en chat, dans une petite fenêtre au-dessus d’une bulle (PF-43 à PF-46), quatre problèmes et leurs outils, chiffres GitHub | Svelte |
| Projets | Fiches SongSurf (teaser vidéo), rev0auth, infra, Kata.io (lien vers le jeu), + petits projets | Svelte |
| Parcours | Timeline cuisine → Revoli → 42 → stage DevOps | Svelte |
| Contact | Bouton « M’écrire » (mailto) + liens | Svelte |
| Contenu | Tous les textes, FR + EN | Paraglide (messages) |

## Ordre de la page (lecture d'un non-tech)
1. **Hero** — comprendre en 5 secondes.
2. **Projets** — trois histoires « problématique → ma solution » : la plateforme, le pipeline, l'atelier IA. Kata.io en bonus.
3. **Parcours** — l'histoire humaine.
4. **Contact** — la conversion.

## Flux principaux
1. **Première visite** : requête → page pré-rendue dans la langue du navigateur
   (FR par défaut) → les chiffres GitHub se remplissent côté client via `/api/github` ;
   un chiffre indisponible est masqué, jamais d'erreur.
2. **Contact** : pas de formulaire (retiré le 2026-11-02, PF-23) : bouton
   « M'écrire » (mailto vers l'alias anonaddy) + LinkedIn, GitHub, CV.
3. **Changement de langue / thème** : depuis la barre de menu, mémorisé dans le navigateur.

## Données & secrets
- Aucune base de données en v1.
- Réglages serveur (fichier `.env`, jamais commité, modèle dans `.env.example`) :
  réglages du reverse proxy.
- Prod derrière le Caddy du VPS : `ORIGIN` posé dans `docker-compose.yml`.
- Chiffres GitHub (PF-37) : API de recherche, sans jeton, dépôts publics seulement, cache 10 min ;
  « dernière mise en ligne » = date du build. `/api/github` ne renvoie que des nombres.
- Démos rev0auth et SongSurf (PF-41) : les vraies interfaces à une version figée, avec un faux
  serveur dans le navigateur, construites par `demos/build.mjs` dans `static/demo/` (voir
  `demos/README.md`). Affichées en iframe, même origine, sous la page Infra avec six
  quêtes (PF-42) ; les anciennes pages rev0auth et SongSurf y renvoient.

## Points d'évolution anticipés
- **Fusion** dans le site unifié rev0auth (après la phase 3 de Collapse) : la
  page devient `/`, le login membre passe sur `/login`.
- Domaine pro au moment de la fusion.
