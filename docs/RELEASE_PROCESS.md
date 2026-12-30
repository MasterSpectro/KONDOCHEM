# Publication des versions KONDOCHEM

## Préparer une version
1. Terminer les changements sur une branche dédiée.
2. Ouvrir une Pull Request vers `main`.
3. Exiger la réussite des workflows CI et examiner les changements.
4. Faire approuver et fusionner manuellement la Pull Request.
5. Créer un tag versionné sur le commit publié, par exemple `v0.1.0`.

## Publication automatique
Le workflow `.github/workflows/release.yml` se déclenche sur les tags `v*`. Il construit l'application Tauri sur Ubuntu, Windows et macOS, puis prépare une GitHub Release en brouillon avec les installateurs générés.

La release reste en brouillon : une personne doit vérifier les fichiers, les signatures éventuelles, les notes de version, les licences et les plateformes avant de la publier.

## Limites actuelles
- La signature des exécutables et la notarisation macOS ne sont pas encore configurées.
- La distribution Android/iOS n'est pas incluse.
- Les secrets de signature et certificats ne doivent jamais être commités.
- Une release compilée n'est pas une preuve de validation scientifique.
