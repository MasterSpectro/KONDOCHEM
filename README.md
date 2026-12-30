# KONDOCHEM

**Suite scientifique multiplateforme dédiée à la chimie.**

KONDOCHEM ambitionne de réunir, dans une application de bureau modulaire et *offline-first*, les principaux outils numériques du travail chimique : dessin moléculaire, visualisation 3D, traitement des spectres, chimie analytique, chimiométrie, calcul moléculaire et documentation de laboratoire.

> **Statut :** projet en phase de spécification et de fondation. Les modules décrits ici constituent une vision cible ; ils ne doivent pas être considérés comme déjà implémentés.

## Vision

Construire un environnement scientifique cohérent, accessible aux étudiants et enseignants, mais suffisamment rigoureux et extensible pour les techniciens, chimistes, ingénieurs, chercheurs, laboratoires et entreprises.

KONDOCHEM ne vise pas à être uniquement un éditeur de structures moléculaires. Il doit accompagner un flux de travail allant de la représentation d'une molécule à l'exploitation de données expérimentales, en passant par l'analyse, la modélisation et la production de rapports.

## Modules envisagés

| Module | Fonction principale |
|---|---|
| **KONDOCHEM DRAW** | Dessin moléculaire 2D, réactions, stéréochimie et formules |
| **KONDOCHEM 3D** | Visualisation moléculaire et géométrie 3D |
| **KONDOCHEM SPECTRA** | Importation, traitement et comparaison de spectres |
| **KONDOCHEM ANALYTICS** | Calculs analytiques, statistiques et chimiométrie |
| **KONDOCHEM COMPUTE** | Préparation et orchestration de calculs moléculaires |
| **KONDOCHEM LAB** | Projets, échantillons, expériences et traçabilité |
| **KONDOCHEM EDU** | Outils pédagogiques et exercices |
| **KONDOCHEM AI** | Assistance scientifique optionnelle et contrôlée |

## Principes directeurs

- **Offline-first :** les fonctions essentielles doivent rester utilisables sans connexion.
- **Modularité :** chaque domaine scientifique possède des frontières et interfaces explicites.
- **Traçabilité :** conserver les données brutes, les transformations, les paramètres, les unités et les versions des méthodes.
- **Reproductibilité :** chaque résultat calculé doit être associé à sa méthode et à son environnement.
- **Transparence scientifique :** distinguer mesure, traitement, estimation, simulation et interprétation.
- **Interopérabilité :** privilégier les formats documentés et les échanges avec les outils scientifiques existants.
- **Sécurité des données :** stockage local maîtrisé et sauvegardes explicites.

## Architecture cible

La piste technique initiale est **Tauri 2 + React + TypeScript** pour l'application de bureau, **Rust** pour les composants natifs et les calculs adaptés, **SQLite** pour les métadonnées et projets, et des moteurs scientifiques externes via des adaptateurs lorsque cela est pertinent.

Cette architecture reste une proposition à valider par des prototypes et des tests de faisabilité. Aucun moteur DFT ne sera réécrit inutilement : KONDOCHEM cherchera d'abord à intégrer des moteurs éprouvés.

## Feuille de route indicative

1. **V0.1 — Fondations et DRAW :** socle desktop, gestion de projet, premières fonctions de dessin.
2. **V0.2 — 3D :** visualisation et manipulation de structures.
3. **V0.3 — ANALYTICS :** calculs analytiques et statistiques validés.
4. **V0.4 — SPECTRA :** import et traitement spectral.
5. **V0.5 — Projets et rapports :** format natif, traçabilité et exports.
6. **V1.0 — Suite scientifique initiale :** intégration testée des fonctions prioritaires.
7. **V2+ — COMPUTE, LAB, EDU et AI :** extensions après validation des fondations.

Les versions et échéances seront révisées en fonction des résultats techniques, des tests scientifiques et des ressources disponibles.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Spécifications fonctionnelles](docs/SPECIFICATIONS_FONCTIONNELLES.md)
- [Roadmap](docs/ROADMAP.md)
- [Stratégie de tests](docs/TEST_STRATEGY.md)
- [Contribution](CONTRIBUTING.md)

## Contribuer

Le projet est en phase de cadrage. Avant d'ajouter une fonctionnalité scientifique, documenter son objectif, les entrées et sorties, les unités, les hypothèses, les limites et une méthode de validation indépendante. Voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

La licence du projet n'est pas encore arrêtée. Les dépendances et moteurs tiers devront faire l'objet d'un audit de licence avant toute distribution.
