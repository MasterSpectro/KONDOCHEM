# Audit de dépendances — 30 décembre 2026

## Périmètre

Audit automatisé du graphe npm exécuté dans GitHub Actions sur la branche `feature/v0.1-foundation`, commit `fd3188d54c23099d5b81f583908b08e07633cd0c`.

Commande :
```bash
npm audit --json
```

Le contrôle est actuellement en mode **rapport uniquement** : il ne bloque pas les tests et ne modifie pas les versions installées.

## Résultat observé

| Sévérité | Nombre |
|---|---:|
| Critique | 3 |
| Élevée | 2 |
| Modérée | 3 |
| **Total** | **8** |

Paquets signalés dans la sortie de l'audit :

| Paquet | Sévérité | Dépendance directe ? |
|---|---|---|
| `vitest` | Critique | Oui |
| `vite` | Critique | Non |
| `tinypool` | Critique | Non |
| `jsdom` | Élevée | Oui |
| `parse5` | Élevée | Non |
| `@vitest/mocker` | Modérée | Non |
| `esbuild` | Modérée | Non |
| `vite-node` | Modérée | Non |

La sortie npm indique que les corrections proposées pour `vitest` et `jsdom` impliquent un changement majeur de version. Il ne faut donc pas lancer aveuglément `npm audit fix --force` : les changements doivent être faits dans une branche dédiée, suivis des tests et du build.

## Mesures de suivi

1. Conserver ce rapport comme état initial vérifiable.
2. Mettre à jour Vitest et jsdom dans une branche séparée.
3. Relancer les tests unitaires, le build TypeScript/Vite et l'audit npm.
4. Examiner les dépendances transitives restantes et les licences avant distribution.
5. Ajouter et versionner un lockfile npm afin de rendre les installations reproductibles.

## Limites

- Ce résultat est un instantané du graphe résolu le 30 décembre 2026 ; il peut évoluer.
- L'audit npm ne remplace pas un audit de sécurité du code Rust, des permissions Tauri, du stockage local ni des dépendances natives.
- Aucun secret de signature ni certificat de publication n'est configuré dans ce dépôt à ce stade.
