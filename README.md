# KONDOCHEM

**Suite scientifique multiplateforme dédiée à la chimie.**

KONDOCHEM ambitionne de réunir, dans une application de bureau modulaire et *offline-first*, les principaux outils numériques du travail chimique : dessin moléculaire, visualisation 3D, traitement des spectres, chimie analytique, chimiométrie, calcul moléculaire et documentation de laboratoire.

> **Statut :** V0.1 — fondation applicative en cours. Le dépôt contient désormais un premier socle Tauri 2 + React + TypeScript + Rust. Les modules scientifiques restent à développer et à valider.

## Démarrage du frontend

Prérequis : Node.js 22+ et npm.

```bash
npm install
npm run dev
```

## Application de bureau

Prérequis : environnement Rust stable et dépendances système Tauri 2 correspondant à votre OS.

```bash
npm install
npm run icons
npm run tauri dev
```

Pour générer les icônes multiplateformes, le frontend et exécuter les tests :

```bash
npm run icons
npm test
npm run build
```

## Application mobile Android (préversion)

L'interface dispose d'une première adaptation responsive pour les petits écrans. Un workflow GitHub Actions prépare l'environnement Android, initialise la cible Tauri et tente de produire un APK arm64 de prévisualisation. Le paquet n'est considéré comme livrable qu'après réussite du workflow et test sur appareil réel.

```bash
npm run tauri -- android init
npm run tauri -- android build --apk --target aarch64
```

Prérequis : Android Studio, Android SDK, NDK, Java 17+ et cible Rust `aarch64-linux-android`. iOS reste conditionné à un environnement macOS/Xcode.

## Vision produit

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

## Architecture et documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Spécifications fonctionnelles](docs/SPECIFICATIONS_FONCTIONNELLES.md)
- [Roadmap](docs/ROADMAP.md)
- [Stratégie de tests](docs/TEST_STRATEGY.md)
- [Audit de sécurité des dépendances](docs/SECURITY_AUDIT_2026-12-30.md)
- [Contribution](CONTRIBUTING.md)

## Statut technique

- Application Tauri 2 : socle créé ; CI Linux/Rust validée. Les installeurs desktop multi-OS restent à produire et tester.
- Mobile : interface responsive initiale ; workflow Android arm64 en cours de validation. Aucun APK n'est encore déclaré stable.
- Interface React : shell de navigation et catalogue des modules.
- Tests : tests unitaires initiaux du catalogue de modules.
- DRAW : prototype de dessin 2D avec placement explicite d'atomes, liaisons simples/doubles/triples, sauvegarde locale et import/export JSON. La formule et la masse comptent uniquement les atomes placés ; aucune validation de valence ou inférence d'hydrogènes n'est encore fournie.
- SPECTRA, ANALYTICS, COMPUTE, LAB, EDU et AI : planifiés, non implémentés.

## Licence

La licence du projet n'est pas encore arrêtée. Les dépendances et moteurs tiers devront faire l'objet d'un audit de licence avant toute distribution.
