# PokéRadar

Site autonome de suivi des restocks Pokémon (Valence, Dijon).

- `index.html` : l'application (installable sur iPhone : Partager, puis « Sur l'écran d'accueil »).
- `.github/workflows/update.yml` : GitHub relit les sources toutes les 30 minutes, gratuitement.
- `scripts/fetch.mjs` : le script qui relit les sources et écrit `data/`.
