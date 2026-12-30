# Spécifications fonctionnelles — KONDOCHEM

**Statut :** cadrage initial. Les fonctions ci-dessous sont des objectifs, pas une déclaration de disponibilité.

## Publics visés

Étudiants, enseignants, techniciens, chimistes, ingénieurs, chercheurs, laboratoires et entreprises. L'application devra proposer une prise en main progressive et des fonctions avancées sans confondre simplicité d'interface et simplification scientifique.

## 1. KONDOCHEM DRAW

**Objectif :** créer, modifier, annoter et exporter des représentations moléculaires et des schémas réactionnels.

Fonctions candidates :
- Atomes, liaisons, cycles et fragments usuels.
- Charges formelles, isotopes et stéréochimie.
- Formules brutes, masse molaire et informations calculables.
- Schémas de réactions, réactifs, produits et conditions.
- Import/export de formats chimiques ouverts (à sélectionner et tester).
- Contrôles de cohérence structurale, avec avertissements explicites.

Critères initiaux :
- Une structure créée peut être sauvegardée puis rouverte sans perte des informations prises en charge.
- Les formules et masses molaires sont vérifiées sur un jeu de référence.
- Les limites d'import/export sont documentées.

## 2. KONDOCHEM 3D

**Objectif :** visualiser des structures moléculaires tridimensionnelles.

Fonctions candidates :
- Import de coordonnées et structures.
- Rotation, translation, zoom et styles de représentation.
- Distances, angles et dièdres.
- Affichage des conformations et complexes de coordination.
- Affichage d'orbitales ou propriétés uniquement lorsque des données de calcul compatibles sont disponibles.

Critères : coordonnées importées préservées ; mesures géométriques testées sur des cas connus ; données absentes distinguées des propriétés calculées.

## 3. KONDOCHEM SPECTRA

**Objectif :** importer, explorer, traiter et comparer des données spectrales.

Domaines envisagés : IR/FTIR, UV-Visible, Raman, RMN et fluorescence, selon la disponibilité des formats et jeux de test.

Fonctions candidates :
- Import de fichiers tabulaires et formats instrumentaux sélectionnés.
- Visualisation et métadonnées d'acquisition.
- Correction de ligne de base, lissage, normalisation et détection de pics.
- Comparaison de spectres et export des résultats.
- Conservation systématique du signal brut.

Critères : prétraitements reproductibles avec paramètres enregistrés ; signal source intact ; unités, axes et conventions affichés.

## 4. KONDOCHEM ANALYTICS

**Objectif :** fournir des outils de calcul et d'analyse pour la chimie analytique.

Fonctions candidates :
- Concentrations, dilutions et préparations de solutions.
- Courbes d'étalonnage et modèles de régression.
- Statistiques descriptives et incertitudes lorsque la méthode est définie.
- Estimation de LOD/LOQ avec méthode explicitement choisie.
- PCA, PLS et outils chimiométriques avec validation.
- Export des tableaux, paramètres, diagnostics et rapports.

Critères : formules, hypothèses, unités et méthodes documentées ; calculs comparés à des cas de référence indépendants ; modèles chimiométriques accompagnés de métriques et limites.

## 5. KONDOCHEM COMPUTE

**Objectif :** préparer et orchestrer des calculs moléculaires en s'appuyant sur des moteurs spécialisés.

Fonctions candidates : préparation de géométries et conformères ; interfaces vers moteurs semi-empiriques ou DFT compatibles ; suivi de calculs ; collecte de sorties ; présentation des propriétés effectivement présentes dans les résultats.

KONDOCHEM ne prétend pas développer son propre moteur DFT dans la première phase. Les résultats doivent indiquer le moteur, sa version, la méthode, la base et les paramètres réellement utilisés.

## 6. KONDOCHEM LAB

**Objectif :** structurer la documentation scientifique et la traçabilité des activités.

Fonctions candidates : projets, échantillons, expériences, protocoles et pièces jointes ; métadonnées, historique et rapports ; liens entre échantillon, mesure, traitement et résultat.

La première version est un espace de documentation et de traçabilité ; elle ne doit pas être présentée comme un LIMS complet ou comme un système réglementaire validé.

## 7. KONDOCHEM EDU

Visualisations explicatives, exercices guidés, supports de cours et export de schémas, avec progression du niveau introductif au niveau avancé.

## 8. KONDOCHEM AI

Module optionnel d'assistance à l'explication, à l'exploration de données et à la rédaction.

Garde-fous :
- distinguer faits observés, calculs, hypothèses et suggestions ;
- ne jamais inventer données, citations, mesures ou sorties de moteur ;
- afficher sources et limites lorsqu'une réponse s'appuie sur des documents ;
- laisser l'utilisateur contrôler tout partage externe.

## Exigences transversales

- Fonctionnement local pour les fonctions essentielles.
- Interface disponible au minimum en français ; architecture prête pour l'internationalisation.
- Sauvegarde, export et restauration.
- Gestion explicite des unités et conversions.
- Traçabilité des paramètres et versions.
- Accessibilité et ergonomie sur différentes tailles d'écran.
- Messages d'erreur compréhensibles et journaux expurgés des secrets.
