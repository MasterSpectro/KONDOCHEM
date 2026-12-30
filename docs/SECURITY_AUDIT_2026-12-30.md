# Audit de dépendances — 30 décembre 2026

## Périmètre

Audit automatisé du graphe npm exécuté dans GitHub Actions sur la branche `feature/v0.1-foundation`, commit `fd3188d54c23099d5b81f583908b08e07633cd0c`.

Commande :
```bash
npm audit --json
```

Lors du premier audit, le contrôle était en mode **rapport uniquement**. Depuis le commit `e4c4a8ffdcdd99ab113888e187dd509c285ae1cf`, la CI exécute également `npm audit --audit-level=moderate` et bloque donc toute nouvelle vulnérabilité de sévérité modérée ou supérieure.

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

## Ré-audit après correction

Le 30 décembre 2026, les dépendances directes ont été mises à niveau : `vitest` vers `5.1.2` et `jsdom` vers `31.3.0`. Sur le commit `5c317994d05bca30a03bd7b42a553e7fc464f464`, l'installation npm a indiqué **0 vulnérabilité** et la commande `npm audit --json` a retourné un total de **0** (0 modérée, 0 élevée, 0 critique). Les tests frontend et le build ont réussi sur ce même contrôle CI.

Le résultat est donc corrigé pour le graphe résolu lors de cette exécution. L'absence de lockfile npm reste une faiblesse de reproductibilité : elle doit être corrigée avant une distribution stable.

## Mesures de suivi

1. Conserver ce rapport comme état initial vérifiable.
2. Ajouter et versionner un lockfile npm afin de rendre les installations reproductibles.
3. Examiner les dépendances transitives restantes et les licences avant distribution.
4. Répéter l'audit à chaque mise à jour majeure des dépendances.

## Limites

- Ce résultat est un instantané du graphe résolu le 30 décembre 2026 ; il peut évoluer.
- L'audit npm ne remplace pas un audit de sécurité du code Rust, des permissions Tauri, du stockage local ni des dépendances natives.
- Aucun secret de signature ni certificat de publication n'est configuré dans ce dépôt à ce stade.
