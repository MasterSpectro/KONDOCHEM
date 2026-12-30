# Contribuer à KONDOCHEM

Merci de contribuer à KONDOCHEM. Le projet étant en phase de fondation, la priorité est la cohérence de l'architecture, la qualité scientifique et la traçabilité.

## Avant de commencer

- Lire le README et les documents d'architecture.
- Vérifier les issues ouvertes et éviter les doublons.
- Pour une modification importante, proposer d'abord le besoin et la solution envisagée.
- Ne pas introduire de dépendance sans examiner sa maintenance, sa licence et son impact.

## Pour toute fonctionnalité scientifique

Décrire :
- le problème et le domaine d'application ;
- les entrées, sorties et unités ;
- la méthode, les équations et hypothèses ;
- les limites et cas non pris en charge ;
- les données de référence et tests indépendants ;
- les sources scientifiques ou documentaires pertinentes.

## Qualité du code

- Préférer des fonctions petites, testables et à responsabilité claire.
- Valider les entrées et signaler les erreurs explicitement.
- Éviter les conversions d'unités implicites.
- Ne jamais écraser les données expérimentales brutes.
- Ajouter ou mettre à jour les tests et la documentation.
- Ne pas intégrer de secrets, clés API ou données personnelles dans le dépôt.

## Pull requests

Une pull request devrait inclure :
1. le problème traité ;
2. le changement proposé ;
3. les tests exécutés ;
4. les captures d'écran si l'interface change ;
5. les limites connues et les éventuelles migrations.

Les contributions ne doivent pas présenter une fonctionnalité expérimentale comme scientifiquement validée sans éléments de validation.
