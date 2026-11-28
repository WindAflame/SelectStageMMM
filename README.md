# SelectStageMMM

Site "Select Stage" façon Mega Man classique pour enchaîner des levels de [Mega Man Maker](https://megamanmaker.com/).

## Stack

React 19 + Vite + Tailwind CSS v4 + React Router.

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # tests unitaires (password, code projet)
npm run build
```

## Fonctionnement

- **Créer** : titre, fond du Select Stage (thèmes MM1 à MM11) et 9 boss (nom, ID de level MMM, image). Le 9ᵉ est le boss final, au centre.
  - Image d'un boss : un des 54 Robot Masters présents dans MMM (catalogue), l'URL d'un .png / .gif, ou un portrait généré par défaut.
- **Charger** : coller un lien/code de projet, ou lancer le projet démo.
- **Select Stage** : le projet est encodé dans l'URL (`/select?p=...`), donc un lien suffit pour le partager.
  - Un clic sur un boss ouvre une popup (ID du level, « Ouvrir dans MMM », Perdu / Réussi).
  - « Réussi » affiche la grille password (5×5, style MM2/MM3) de la progression.
  - Le bouton « Password » permet de saisir une grille ; si les 8 boss sont battus, le boss central se débloque.
  - Les passwords sont propres à chaque projet (dispositions mélangées selon les ID de levels) et incluent un point de contrôle.

## Code à brancher plus tard

| Fichier | Rôle |
|---|---|
| `src/lib/resources.js` | Portraits des boss et fond d'écran (mocks SVG pour l'instant, à remplacer par les ressources MMM) |
| `src/data/bossCatalog.json` | Catalogue des boss, généré par `node scripts/build-boss-catalog.mjs` depuis le [wiki Mega Man Maker](https://wiki.megamanmaker.com/index.php/Bosses). Les images ne sont pas copiées dans le dépôt : ce sont des liens vers les illustrations officielles hébergées par le wiki |
| `src/lib/stageThemes.js` | Fonds du Select Stage (imitations CSS, champ `image` prévu pour les vrais fonds) |
| `src/lib/mmm.js` | Ouverture de MMM : copie l'ID et ouvre le site ; mettre un deep link dans `MMM_LEVEL_URL_TEMPLATE` s'il en existe un |

## Mentions

Projet de fan non affilié à Mega Man Maker ni à Capcom. Mega Man et les ressources associées appartiennent à Capcom.
