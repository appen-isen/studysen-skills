# Contribuer à studysen-skills

Merci de contribuer aux instructions officielles des agents Studysen.

## Avant toute modification

- Lire le [README](README.md), les skills concernés et le [CODEOWNERS](CODEOWNERS).
- Vérifier la branche courante, l'état Git et les modifications déjà présentes.
- Éviter de modifier plusieurs objectifs sans rapport dans une même contribution.
- Ne pas publier, déployer ou fusionner sans autorisation.

Pour les principes détaillés de cadrage, d'implémentation, de validation et de
préparation d'une pull request, utiliser le skill
[studysen-contribution](skills/studysen-contribution/SKILL.md).

## Structure

Les skills sont organisés dans `skills/<nom-du-skill>/SKILL.md`.

Chaque nouveau skill doit disposer :

- d'un nom stable en minuscules avec des tirets ;
- d'une description YAML indiquant son usage ;
- d'une procédure applicable à des dépôts réels ;
- de limites explicites pour les informations non disponibles ;
- de critères clairs de fin de tâche.

Conserver le français déjà utilisé dans les fichiers existants, sauf décision
documentée pour introduire une autre langue.

## Modifications attendues

Une contribution peut :

- ajouter un nouveau skill ;
- corriger une directive ambiguë ou factuellement incorrecte ;
- renforcer les règles de sécurité, de test ou de revue ;
- améliorer la documentation de la structure du dépôt.

Toute règle métier Studysen ajoutée doit être validée et documentée. Ne pas
présenter une hypothèse comme une règle institutionnelle officielle.

Ne pas ajouter :

- de secrets, données personnelles ou identifiants institutionnels ;
- de résultats de tests fictifs ;
- de références à des outils absents du dépôt ;
- de règles trop générales qui contredisent les conventions locales du dépôt ;
- de code ou de données de production inutiles.

## Processus de contribution

1. Créer une branche dédiée.
2. Lire les skills voisins et identifier les fichiers réellement concernés.
3. Faire le plus petit changement utile.
4. Vérifier le rendu Markdown et les liens relatifs.
5. Examiner `git diff` et les fichiers temporairement créés.
6. Préparer un commit cohérent avec un objectif unique.
7. Ouvrir une pull request avec le contexte, les changements et les vérifications
   effectuées.

Conventional Commits est recommandé pour les nouveaux commits, par exemple :

```text
docs: améliorer la documentation du dépôt
feat: ajouter un skill de migration
fix: corriger une commande obsolète
```

## Validation

Depuis la racine, avec Git et Node.js 26.12.1, installer les dépendances
du projet et lancer la suite.

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm test
git diff --check
```

La suite vérifie le frontmatter YAML, le catalogue, les liens Markdown vers
des fichiers locaux et les installations dans des dossiers temporaires. Elle
teste aussi les règles de publication et le contrat API sans créer de release.
La CI ajoute actionlint et Gitleaks. Les tests distants de publication exigent
un dépôt accessible publiquement.

Le catalogue accepte actuellement un fichier SKILL.md par skill. Pour ajouter
une ressource ou un script, étendre l'inventaire dans
[le test du catalogue](tests/catalog.test.mjs), expliquer son usage et couvrir
son comportement. Vérifier manuellement les ancres, les chemins en texte libre,
les exemples et les liens externes. Examiner le diff et les fichiers non suivis.

## Revues

Les modifications sont soumises aux propriétaires listés dans
[CODEOWNERS](CODEOWNERS). Une revue indépendante est nécessaire avant fusion.
Le skill [studysen-code-review](skills/studysen-code-review/SKILL.md) peut
structurer l'examen, mais ne remplace pas l'approbation humaine.

Ne pas auto-approuver un changement. Signaler séparément les constats bloquants,
les améliorations non bloquantes et les préférences de style.

## Configuration npm

Le paquet public s'appelle `studysen-skills`. Utiliser un compte npm avec
authentification à deux facteurs, GitHub Actions et un dépôt GitHub public.
Dans **Settings → Environments** du dépôt, créer l'environnement `npm`.
Sous **Deployment branches and tags**, choisir **Selected branches and tags**,
puis autoriser la **branche** `main` et les **tags** `v*`. Un approbateur
obligatoire entraînera une attente manuelle à chaque publication.

### Première publication uniquement

Si le paquet n'existe pas, créer une préversion publique sur le canal `next`
pour accéder aux paramètres du paquet sur npm. Après fusion et CI réussie,
utiliser un clone temporaire du commit approuvé. Vérifier le SHA avant de
continuer et ne pas pousser les changements de ce clone. Si le nom appartient
à un tiers, arrêter et choisir un autre nom dans le dépôt.

```bash
git clone --branch main https://github.com/appen-isen/studysen-skills.git studysen-npm-init
cd studysen-npm-init
git rev-parse HEAD
npm login
npm whoami
npm version 0.1.0-rc.0 --no-git-tag-version
npm ci --ignore-scripts
npm test
npm publish --dry-run --ignore-scripts --access public --tag next
```

Après vérification des fichiers et du compte, cette commande publie réellement
la préversion. Elle réserve définitivement ce numéro de version.

```bash
npm publish --ignore-scripts --access public --tag next
```

### Autoriser GitHub Actions

Dans npmjs.com, ouvrir **Packages → studysen-skills → Settings → Trusted
Publisher → GitHub Actions**. Renseigner les valeurs suivantes.

| Champ | Valeur |
| --- | --- |
| Organization or user | `appen-isen` |
| Repository | `studysen-skills` |
| Workflow filename | `release.yml` |
| Environment name | `npm` |
| Allowed actions | Autoriser la publication directe `npm publish` |

Laisser la gestion des dist-tags désactivée. Aucun secret `NPM_TOKEN` à
ajouter. Le job npm utilise un runner GitHub, Node.js 26.12.1 et le CLI npm
fourni avec Node (11.5.1 minimum pour OIDC). Le job de release GitHub utilise
le jeton automatique du dépôt.

Revenir dans la copie principale, restée en version 0.1.0, et suivre la
[procédure de publication](#publier-une-version) dans les 48 heures
suivant la configuration du premier éditeur de confiance. Si la configuration
expire avant sa validation, la recréer. Après le premier succès, restreindre
les publications par jeton dans les paramètres npm et vérifier la provenance
du paquet. Consulter le [guide npm](https://docs.npmjs.com/trusted-publishers/).

## Publier une version

Suivre [SemVer](https://semver.org/lang/fr/). Incrémenter MAJOR en cas de
rupture, MINOR pour une fonctionnalité ou un skill supplémentaire et PATCH
pour une correction compatible. Mettre à jour le [journal](CHANGELOG.md)
dans la PR. Protéger `main` avec revue obligatoire et CI, et réserver la
création des tags `v*` aux mainteneurs et au workflow de publication en interdisant leur déplacement et
leur suppression. Ces protections se configurent sur GitHub.

Avant la première version stable, suivre la [configuration npm](#configuration-npm).
Le tag doit correspondre exactement à la version de `package.json` précédée
de `v`, sans métadonnées `+build`. Une hausse manuelle de version reste prioritaire si la PR contient déjà
les modifications de `package.json` et `package-lock.json`.

### Publication automatique

Sur une PR, le contrôle obligatoire reste présent. Les changements limités à
README.md, CONTRIBUTING.md, CHANGELOG.md, CODEOWNERS et .gitignore conservent
le contrôle du catalogue, des liens, des workflows et des secrets. Ils évitent
les tests d’installation. Sur `main`, ces seuls changements ne lancent rien.
Tout autre fichier déclenche la CI complète, y compris les fichiers inconnus.

Après validation sur `main`, une modification de `skills/`, `bin/` ou
`package.json` prépare une PR sur `automation/studysen-version` si la version
courante possède déjà son tag. Réserver cette branche à l’automatisation.
Le calcul couvre les changements depuis ce tag et retient le niveau le plus
élevé. Les tests, workflows, fichiers de documentation et le verrou seuls
ne proposent pas de nouvelle version.

| Changement | Niveau | Exemple depuis 0.1.0 |
| --- | --- | --- |
| Suppression ou renommage d’un skill, `feat!:`, `fix(cli)!:` ou `BREAKING CHANGE:` | MAJOR | 1.0.0 |
| Ajout d’un skill ou commit `feat:` ou `feat(cli):` | MINOR | 0.2.0 |
| Autre modification du paquet | PATCH | 0.1.1 |

Lors d’une fusion squash, conserver le préfixe dans le message du commit.
Dans **Settings → Actions → General**, autoriser GitHub Actions à créer des PR.
Si GitHub demande une approbation pour exécuter la CI du robot, autoriser
l’exécution après vérification. Vérifier la version proposée et le journal
avant de fusionner la PR. Le workflow met à jour les deux fichiers npm sans
écrire directement sur `main`. Après fusion et validation, il crée le tag
annoté et poursuit la publication dans la même exécution.

Le jeton GitHub doit pouvoir créer ce tag selon les
règles du dépôt. Si celles-ci réservent cette opération aux mainteneurs,
utiliser la procédure manuelle sans désactiver les protections.

Pour amorcer la version 0.1.0 déjà inscrite dans le manifeste, choisir
**Actions → Release → Run workflow → main** après avoir configuré npm.
Ce lancement ne crée rien si le tag existe déjà.

### Créer le tag manuellement

Après fusion de la PR et réussite de la CI, le mainteneur vérifie que
`HEAD` correspond au commit approuvé de `origin/main` et que le tag est libre.
Pour la première publication, exécuter les deux premières commandes, vérifier
le commit, puis créer et pousser le tag annoté.

```bash
git switch main
git pull --ff-only origin main

git tag -a v0.1.0 -m "Initial Studysen Skills release"

git push origin v0.1.0
```

Le [workflow de release](.github/workflows/release.yml) exécute la
[CI](.github/workflows/ci.yml) sur le commit tagué et vérifie son appartenance
à `main`. Il teste l'installation depuis le tag public avant de publier sur npm
avec OIDC. Une version stable utilise `latest`, une préversion comme `-rc.1`
utilise `next`. GitHub génère les notes de version à partir des changements.
Le dernier job réinstalle depuis npm et GitHub et compare les fichiers au commit.

### Reprendre après un échec

- **Erreur temporaire** — Relancer uniquement les jobs en échec depuis l’exécution initiale. Si npm a
  déjà publié cette version, la relance compare les empreintes SHA-512.
  Une archive différente bloque la publication. Le workflow conserve toute
  GitHub Release existante.
- **Échec de la vérification finale** — Vérifier les deux publications avant
  de relancer le job. Les utilisateurs peuvent déjà installer la version.
- **Contenu défectueux** — Prévenir les utilisateurs, déprécier la version
  npm concernée et revenir au dernier tag sain ou au verrou précédent.
  Corriger le problème par PR et publier un nouveau numéro, par exemple
  `v0.1.1` pour une correction compatible. Ne jamais déplacer un tag publié.
