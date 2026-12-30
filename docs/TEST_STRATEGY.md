# Stratégie de tests et de validation scientifique

## 1. Principe

La validation de l'interface et la validation scientifique sont deux activités distinctes. Une fonction peut être techniquement correcte tout en appliquant une méthode scientifique inadaptée. Les deux dimensions doivent être testées.

## 2. Niveaux de tests

- **Tests unitaires :** fonctions mathématiques, conversions, parsing et règles métier.
- **Tests d'intégration :** échanges entre modules, base de données et adaptateurs.
- **Tests de formats :** import/export, compatibilité et préservation des données.
- **Tests UI/E2E :** parcours utilisateur critiques.
- **Tests de performance :** volumes réalistes et opérations coûteuses.
- **Tests multiplateformes :** Windows, Linux et macOS.

## 3. Validation scientifique

Pour chaque fonction de calcul ou de traitement, documenter :
1. l'objectif scientifique ;
2. les équations ou algorithmes ;
3. les hypothèses et domaine de validité ;
4. les unités et conventions ;
5. les données d'entrée et conditions limites ;
6. les références ou jeux de données de validation ;
7. les tolérances numériques attendues ;
8. les limites connues.

## 4. Jeux de référence

Créer des jeux de test versionnés, accompagnés de leur provenance et de leur licence. Les résultats attendus doivent être issus de calculs indépendants, de références reconnues ou de cas analytiques simples. Ne pas utiliser les sorties du code testé comme seule vérité de référence.

## 5. Cas scientifiques prioritaires

- Structures : valence, charges, formule brute, masse molaire, stéréochimie.
- Géométrie : distances, angles et dièdres sur coordonnées connues.
- Analytique : dilution, étalonnage, régression et unités.
- Spectres : parsing, axes, conservation du signal, transformations numériques.
- Chimiométrie : centrage/réduction, PCA, PLS, validation et prévention des fuites de données.
- Calcul moléculaire : extraction des sorties et conservation des paramètres du moteur.

## 6. Reproductibilité

Un test scientifique doit préciser la version du code, les données, les paramètres, les unités et les tolérances. Les calculs dépendant d'un moteur externe doivent enregistrer la version du moteur et ses paramètres.

## 7. Intégration continue

La CI doit exécuter automatiquement les tests unitaires, statiques et d'intégration disponibles. Les tests dépendant d'un moteur externe ou d'un matériel particulier doivent être identifiés et exécutés dans un environnement contrôlé.

## 8. Critères de publication

Ne pas déclarer une fonctionnalité « validée scientifiquement » sans protocole de validation, résultats reproductibles et limites documentées. Les fonctionnalités expérimentales doivent être identifiées comme telles.
