# Roadmap KONDOCHEM

Cette feuille de route est indicative. Les jalons ne sont considérés comme atteints qu'après implémentation, tests, documentation et validation sur les plateformes ciblées.

## Phase 0 — Cadrage et fondations
- [ ] Valider les besoins prioritaires et cas d'usage.
- [ ] Comparer les bibliothèques de dessin moléculaire.
- [ ] Prototyper Tauri 2 + React + TypeScript + Rust.
- [ ] Définir les contrats de données et conventions d'unités.
- [ ] Établir la politique de licences et dépendances.
- [ ] Mettre en place CI, tests et formatage.
- [ ] Définir la stratégie de stockage et le format projet.

## V0.1 — Application de base et DRAW
- [ ] Fenêtre desktop multiplateforme.
- [ ] Création, édition et sauvegarde d'un projet.
- [ ] Dessin moléculaire 2D initial.
- [ ] Formule brute et masse molaire pour structures supportées.
- [ ] Import/export d'un premier ensemble de formats.
- [ ] Tests de référence sur structures connues.

## V0.2 — Visualisation 3D
- [ ] Import de coordonnées.
- [ ] Rendu 3D et interactions.
- [ ] Mesures de distances, angles et dièdres.
- [ ] Tests géométriques et jeux de structures.

## V0.3 — ANALYTICS
- [ ] Calculs de concentrations et dilutions.
- [ ] Étalonnage et régression.
- [ ] Statistiques descriptives.
- [ ] Méthodes documentées pour LOD/LOQ.
- [ ] PCA et première chaîne chimiométrique.
- [ ] Validation par jeux de référence.

## V0.4 — SPECTRA
- [ ] Import de données spectrales tabulaires.
- [ ] Visualisation des axes et métadonnées.
- [ ] Prétraitements avec paramètres enregistrés.
- [ ] Détection de pics et comparaison.
- [ ] Préservation des données brutes.

## V0.5 — Projets et rapports
- [ ] Format natif versionné.
- [ ] Liens entre structures, spectres, analyses et résultats.
- [ ] Historique des transformations.
- [ ] Exports graphiques et rapports.
- [ ] Sauvegarde et restauration testées.

## V1.0 — Suite initiale
- [ ] Intégration stable des modules prioritaires.
- [ ] Installateurs Windows, Linux et macOS.
- [ ] Tests de non-régression et tests scientifiques.
- [ ] Documentation utilisateur et technique.
- [ ] Audit des licences et notices tierces.
- [ ] Procédure de signalement des problèmes.

## V2+ — Extensions
- [ ] COMPUTE : adaptateurs vers moteurs externes.
- [ ] LAB : documentation et traçabilité étendues.
- [ ] EDU : exercices et ressources pédagogiques.
- [ ] AI : assistance optionnelle avec garde-fous.
- [ ] API et système d'extensions après stabilisation des contrats.

## Règle de passage entre jalons

Une fonctionnalité scientifique ne passe pas au jalon suivant uniquement parce que l'interface fonctionne. Elle doit disposer d'une méthode documentée, de tests sur cas de référence, d'une gestion des unités, d'une traçabilité suffisante et d'une description de ses limites.
