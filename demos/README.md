# Démos de rev0auth et SongSurf

Les pages `/projets/rev0auth` et `/projets/songsurf` montrent les vraies interfaces, avec un
faux serveur dans le navigateur. Aucun appel ne part vers les vrais services.

```bash
node demos/build.mjs            # les deux, environ 30 s
node demos/build.mjs songsurf   # une seule
```

Le script prend le code public de chaque appli à une version figée (`commit` dans
`build.mjs`), y pose les fichiers de ce dossier, et écrit le résultat dans `static/demo/`.
Ce résultat est commité : ni la CI ni le NAS n'ont à le reconstruire.

- `shared/` : adresses sous `/demo/<appli>`, avatars dessinés, polices.
- `rev0auth/src/demo/server.js` : faux serveur (compte `demo` / `demo`).
- `songsurf/src/lib/api.js` : faux serveur, file de téléchargement simulée.
- `songsurf/src/demo/music.js` : les titres, seulement des œuvres du domaine public.

**Mettre à jour** : changer `commit`, relancer le script, regarder les deux pages. Si le code
d'origine a trop bougé, le script s'arrête et dit quel remplacement ne tient plus.
