# Audit technique initial — 30 décembre 2026

## Périmètre
Audit statique du dépôt `MasterSpectro/KONDOCHEM`, branche `feature/v0.1-foundation`, commit de référence avant corrections : `6dcd295a34186134171f5770527cbf77b5cc0494`. L'audit couvre l'arborescence, la configuration, les workflows, les sources frontend/Rust et la documentation disponibles à cette date. Il ne constitue pas un audit de sécurité indépendant ni une validation scientifique.

## Constats

### Bloquant — ressource d'application absente
La compilation Rust/Tauri échouait dans `tauri::generate_context!()` parce que `src-tauri/icons/icon.png` n'existait pas. Le workflow échouait à `cargo check` alors que les tests frontend et le build TypeScript passaient.

**Correction engagée :** génération reproductible d'une icône PNG depuis le script de build Rust, avant l'appel à `tauri_build::build()`.

### Important — dépendances frontend non verrouillées
Aucun `package-lock.json` n'était présent dans l'arborescence auditée. `npm install` peut donc résoudre des versions différentes dans le temps.

**Action :** produire et versionner un lockfile dès qu'un environnement npm de référence peut résoudre les dépendances, puis passer la CI à `npm ci`.

### Important — fonctionnalités scientifiques non implémentées
Le frontend expose une navigation et un catalogue de huit modules. DRAW est indiqué « en préparation » ; les autres modules sont planifiés. Les tests actuels portent sur le catalogue de modules, pas sur des calculs chimiques.

**Risque :** l'interface ne doit pas être présentée comme une suite scientifique déjà opérationnelle.

### Important — licence du produit non décidée
Le README indique que la licence du projet n'est pas encore arrêtée. Les licences des bibliothèques et moteurs scientifiques devront être vérifiées avant toute distribution.

### Important — applications mobiles absentes
Le dépôt audité est une application Tauri Desktop. Il ne contient pas de projet Android ou iOS. Le mobile ne doit être déclaré disponible qu'après création, compilation, tests et signature des applications correspondantes.

### À faire — qualité et validation
Les tests actuels ne couvrent pas les parcours UI de bout en bout, les migrations de données, l'import/export chimique, ni les calculs scientifiques. Aucun résultat scientifique ne peut encore être considéré comme validé.

## Actions engagées
- Corriger le blocage d'icône pour la compilation Tauri.
- Renforcer le workflow CI (permissions minimales, annulation des runs obsolètes, cache Rust, étapes nommées).
- Ajouter un workflow de publication Desktop multi-plateforme déclenché par tag, avec publication en brouillon.
- Conserver la politique PR : aucun push sur `main`, aucune fusion automatique.

## Critères de sortie de V0.1
1. CI verte sur la Pull Request.
2. Build Tauri vérifié sur Windows, Linux et macOS.
3. Tests de démarrage et de persistance locale.
4. DRAW réellement fonctionnel avec import/export documenté et tests de structures de référence.
5. Documentation des licences et de la provenance des dépendances.
6. Aucun module annoncé comme opérationnel sans tests appropriés.
