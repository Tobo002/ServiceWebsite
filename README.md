# DJ Connect — ServiceWebsite

Prototype web à haute fidélité pour la réservation de DJs locaux. Le site permet aux organisateurs d'événements de découvrir des DJs, de filtrer selon leurs critères et d'envoyer des demandes de présence (simulées). Les DJs peuvent ainsi se faire connaître dans leur région.

## Description du service

Les utilisateurs peuvent :

- consulter une banque de DJs avec leurs genres musicaux, types d'événements habituels et tarifs horaires ;
- parcourir l'ensemble des DJs disponibles ou affiner leur recherche selon la date, l'heure, le lieu et les genres préférés ;
- trier les résultats par nom, localisation ou tarif ;
- envoyer une demande de réservation (prototype — non connecté à un backend).

L'interface utilisateur est en **anglais**. Ce dépôt sert de prototype fonctionnel déployé sur Netlify.

## Parcours utilisateur

```text
Connexion (simulée) → Accueil → Planifier un événement OU Parcourir les DJs
                                    ↓                        ↓
                         Résultats filtrés            Liste complète + tri
                         (/event/results)              (/djs)
```

1. **Connexion** (`/login`) — formulaire e-mail / mot de passe ; toute combinaison non vide est acceptée (authentification simulée).
2. **Accueil** (`/`) — présentation du service et appels à l'action vers la planification d'événement.
3. **Planifier un événement** (`/event`) — saisie des critères (date, heure, lieu, genres, type d'événement).
4. **Résultats filtrés** (`/event/results`) — DJs correspondant au lieu et aux genres sélectionnés.
5. **Parcourir les DJs** (`/djs`) — liste complète de tous les DJs, avec menu de tri.

Les routes protégées redirigent vers `/login` si l'utilisateur n'est pas connecté. La session est conservée dans `sessionStorage` pour la durée de la session du navigateur.

## Fonctionnalités implémentées

| Fonctionnalité | Détail |
|----------------|--------|
| Authentification simulée | `AuthContext` + `sessionStorage` |
| Critères d'événement | Date, heure, lieu, genres (multi-sélection), type d'événement (optionnel) |
| Filtrage des DJs | Correspondance par sous-chaîne sur le lieu et au moins un genre commun |
| Parcours complet | 10 DJs fictifs dans `src/data/djs.js` |
| Tri sur la page Parcourir | Nom (A–Z / Z–A), localisation (A–Z), tarif (croissant / décroissant) |
| Demande de réservation | Bouton avec message « Prototype — booking not connected » |

## Identité visuelle

- **Vert** : `#84E296`
- **Noir** : `#001514`
- Interface claire et reconnaissable ; thème défini dans `src/styles/theme.css`
- Typographie : Inter (Google Fonts)
- Composants Bootstrap 5 via `react-bootstrap`

## Technologies

| Couche | Choix |
|--------|-------|
| Framework | React 18 |
| Build | Vite 6 |
| Routage | React Router v6 |
| UI | Bootstrap 5, react-bootstrap |
| Données | Fichier statique mock (`src/data/djs.js`) — pas d'API |

Le site est construit avec **HTML**, **CSS**, **Bootstrap** et **React**, conformément au cahier des charges initial.

## Structure du projet

```text
ServiceWebsite/
├── index.html
├── netlify.toml          # Configuration Netlify (build + SPA)
├── vite.config.js        # Sortie de build : ./_site
├── package.json
└── src/
    ├── App.jsx           # Routes et providers
    ├── main.jsx
    ├── components/       # Layout, Hero, DjCard, DjGrid, etc.
    ├── constants/        # Genres et types d'événements
    ├── context/          # AuthContext, EventContext
    ├── data/             # djs.js — données mock
    ├── pages/            # Login, Landing, EventForm, BrowseDjs, DjResults
    ├── styles/           # theme.css
    └── utils/            # filterDjs.js, sortDjs.js
```

## Routes

| Chemin | Page | Accès |
|--------|------|-------|
| `/login` | Connexion | Public |
| `/` | Accueil | Protégé |
| `/event` | Formulaire d'événement | Protégé |
| `/event/results` | DJs filtrés | Protégé (critères requis) |
| `/djs` | Parcourir tous les DJs | Protégé |

## Développement local

**Prérequis :** Node.js 18+ et npm.

```bash
npm install
npm run dev
```

Ouvrir l'URL affichée par Vite (généralement `http://localhost:5173`).

**Build de production :**

```bash
npm run build
```

Les fichiers générés sont écrits dans `./_site`.

**Prévisualisation du build :**

```bash
npm run preview
```

## Hébergement (Netlify)

Le site est hébergé sur **Netlify**, connecté au dépôt GitHub. La configuration se trouve dans `netlify.toml` :

- **Commande de build :** `npm run build`
- **Dossier publié :** `./_site`
- **Redirections SPA :** toutes les routes renvoient vers `index.html` pour le routage côté client

Un push sur la branche principale déclenche le déploiement automatique.

## Limites du prototype (hors scope)

- Pas d'authentification réelle ni de comptes utilisateurs
- Pas de vérification de disponibilité par date/heure
- Pas d'API de réservation, de paiement ni de profils DJ enrichis
- Données entièrement fictives et statiques

Ces éléments pourront faire l'objet de slices ultérieures.
