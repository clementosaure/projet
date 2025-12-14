# SpaceX Explorer

Une application React pour explorer les lancements, fusées et missions de SpaceX. Construite avec Vite, Tailwind CSS et Recharts.

## Fonctionnalités

- **Liste des Lancements** : Consulter tous les lancements de SpaceX avec des options de filtrage (Succès, Échec, À venir) et une barre de recherche.
- **Détails du Lancement** : Vue détaillée de chaque mission, incluant les informations sur la fusée, le site de lancement, les charges utiles et les liens vidéo.
- **Flotte de Fusées** : Explorer la flotte complète des fusées SpaceX (Falcon 9, Starship, etc.) avec leurs caractéristiques techniques.
- **Vaisseaux Dragon** : Découvrir les capsules Dragon 1 et 2 avec leurs spécificités.
- **Équipage** : Liste de tous les astronautes ayant volé avec SpaceX.
- **À Propos** : Informations sur l'entreprise et suivi en temps réel de la Tesla Roadster d'Elon Musk dans l'espace.
- **Tableau de Bord Analytique** : Visualisations de l'historique des lancements et des taux de réussite à l'aide de graphiques interactifs.

## Architecture

Le projet suit une structure d'application React standard :

- **Framework Frontend** : React avec Vite.
- **Style** : Tailwind CSS v4.
- **Routage** : React Router v7.
- **Récupération de Données** : Axios (interaction avec l'API SpaceX v4).
- **Visualisation** : Recharts.
- **Animations** : Framer Motion.

### Structure du Répertoire

```
src/
├── api/            # Configuration du client API
├── components/     # Composants UI réutilisables (LaunchCard, Layout, etc.)
├── pages/          # Composants de pages (LaunchesPage, RocketsPage, CrewPage, etc.)
├── App.jsx         # Composant principal de l'application avec le routage
└── index.css       # Styles globaux et imports Tailwind
```



## Points de blocages
- **Configuration de Tailwind v4** : L'intégration de la version alpha/beta de Tailwind v4 avec Vite a posé quelques soucis de compatibilité initiale, notamment avec la directive `@theme` qui n'était pas reconnue par le linter par défaut.
- **Limites de l'API SpaceX** : Certaines données, comme les images des lancements récents, sont parfois manquantes ou de qualité variable dans l'API, nécessitant la mise en place de placeholders (images par défaut) pour garder une interface propre.
- **Performance des animations 3D** : L'effet de "tilt" sur les cartes (LaunchCard, CrewCard) a initialement causé des ralentissements sur mobile. Il a fallu optimiser l'utilisation de `framer-motion` et désactiver certains effets sur les petits écrans.

## Utilisation de l'IA
J'ai utilisé l'IA gemini 3 Pro dans ce projet. Je l'ai utilisée pourl'autocomplétion du code, pour m'aider à corriger les erreurs et également pour refactoriser le code.
L'ia a donc été utilisée dans toutes les pages en mode auto-complétion, et pour les pages "crew" et "rockets" pour la refactorisation.

## Démarrage Rapide

1.  **Installer les dépendances** :
    ```bash
    npm install
    ```

2.  **Lancer le serveur de développement** :
    ```bash
    npm run dev
    ```
