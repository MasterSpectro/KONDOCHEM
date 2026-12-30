# Architecture cible de KONDOCHEM

**Statut :** proposition initiale à valider par prototypes. Ce document ne décrit pas un système déjà construit.

## 1. Objectifs

- Application desktop multiplateforme (Windows, Linux, macOS).
- Fonctionnement local prioritaire.
- Modules scientifiques séparables et testables.
- Données et résultats traçables et reproductibles.
- Intégration de moteurs spécialisés sans couplage excessif à l'interface.
- Formats d'échange documentés.

## 2. Pile technique envisagée

| Couche | Technologie envisagée | Rôle |
|---|---|---|
| Application desktop | Tauri 2 | Distribution et intégration système |
| Interface | React + TypeScript | Écrans, interactions et visualisations |
| Logique native | Rust | Services locaux, validation et calculs adaptés |
| Visualisation 3D | Three.js ou solution évaluée | Affichage des structures |
| Graphiques | Plotly.js ou solution évaluée | Courbes, spectres et analyses |
| Persistance | SQLite | Métadonnées, index et données structurées |
| Calcul externe | Adaptateurs xTB / moteurs DFT | Orchestration de logiciels scientifiques |
| Interopérabilité | Python, formats ouverts | Écosystème scientifique et scripts |

Le choix définitif de chaque dépendance dépendra de sa maturité, de ses performances, de sa licence, de sa maintenance et de sa compatibilité multiplateforme.

## 3. Séparation des responsabilités

1. **Interface utilisateur :** collecte les paramètres, affiche les données et présente les résultats.
2. **Services applicatifs :** orchestrent les cas d'usage et les échanges entre modules.
3. **Cœur scientifique :** réalise les calculs internes, contrôles, conversions d'unités et traitements.
4. **Adaptateurs externes :** communiquent avec les moteurs et formats tiers.
5. **Persistance :** stocke projets, métadonnées, paramètres, journaux et références aux fichiers.
6. **Couche d'export :** produit les fichiers et rapports à partir de résultats validés.

L'interface ne doit pas être la source de vérité d'un calcul scientifique. Les opérations scientifiques doivent être implémentées dans des services testables.

## 4. Modules et frontières

- DRAW : structures 2D, réactions et représentation chimique.
- 3D : géométrie, coordonnées et rendu.
- SPECTRA : données spectrales, prétraitements et détection de signaux.
- ANALYTICS : étalonnage, statistiques, validation et chimiométrie.
- COMPUTE : préparation, lancement et suivi de calculs externes.
- LAB : organisation des projets, échantillons et expériences.
- EDU : scénarios et ressources pédagogiques.
- AI : couche facultative d'assistance, jamais autorité sur les résultats.

Les modules échangent des objets versionnés au moyen de contrats typés. Les unités et conventions doivent être explicites.

## 5. Projet natif

Le format projet envisagé est `.kchem`. Il devra être portable, documenté et versionné. La conception initiale peut reposer sur :
- un manifeste JSON indiquant la version du format et les métadonnées générales ;
- une base SQLite pour les entités structurées et relations ;
- un répertoire de fichiers pour données brutes, structures, calculs et médias ;
- des empreintes et métadonnées permettant de détecter les altérations ;
- un journal des transformations et des paramètres.

Les fichiers bruts doivent être préservés. Une transformation produit une nouvelle version ou un nouvel objet dérivé ; elle ne remplace pas silencieusement la source. Les gros fichiers binaires ne doivent pas être stockés directement dans des colonnes SQLite sans justification.

## 6. Contrat de résultat scientifique

Tout résultat important devrait, selon le type d'opération, conserver :
- identifiant du projet et de l'objet source ;
- méthode et version de l'algorithme ;
- paramètres et unités ;
- date d'exécution et environnement logiciel ;
- données d'entrée ou empreinte de celles-ci ;
- résultat, unités et indicateurs de qualité ;
- avertissements, limites et statut de validation.

Un résultat simulé doit être clairement distingué d'une mesure expérimentale. Une interprétation assistée par IA ne doit jamais être présentée comme une mesure ou un calcul exécuté.

## 7. Sécurité et fiabilité

- Valider les entrées aux frontières des modules.
- Éviter l'exécution arbitraire de commandes et scripts.
- Isoler et surveiller les processus de calcul externes.
- Prévoir sauvegarde, restauration et migration de schéma.
- Ne pas transmettre de données à un service distant sans action et information explicites.
- Journaliser les opérations importantes sans exposer de secrets.

## 8. Intégration de moteurs externes

Chaque moteur doit être intégré via un adaptateur documentant : version supportée, licence, installation, commandes ou API, formats d'entrée/sortie, erreurs, limites et tests de référence.

L'intégration d'un moteur ne signifie pas que KONDOCHEM garantit la validité de tous ses résultats. Les domaines d'application et limites doivent être documentés.

## 9. Questions à trancher avant V1

- Bibliothèque de dessin moléculaire et compatibilité des formats.
- Format exact du conteneur `.kchem`.
- Stratégie de distribution des moteurs externes.
- Gestion des mises à jour et migrations.
- Politique de signature et de sécurité des exécutables.
- Licences des dépendances et modèle de licence du produit.
