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
2. Lire les skill voisins et identifier les fichiers réellement concernés.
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

Ce dépôt ne contient pas actuellement de suite automatisée dédiée.
Pour une modification de documentation ou de skill :

- vérifier la présence et la structure de l'en-tête YAML ;
- vérifier que les chemins référencés existent ;
- vérifier les liens internes ;
- vérifier les exemples de commandes ;
- examiner le diff complet ;
- effectuer une lecture indépendante des règles potentiellement bloquantes.

Pour les contributions qui ajoutent des scripts ou des fichiers exécutables,
définir et exécuter les validations adaptées avant de demander une revue.

## Revues

Les modifications sont soumises aux propriétaires listés dans
[CODEOWNERS](CODEOWNERS). Une revue indépendante est nécessaire avant fusion.
Le skill [studysen-code-review](skills/studysen-code-review/SKILL.md) peut
structurer l'examen, mais ne remplace pas l'approbation humaine.

Ne pas auto-approuver un changement. Signaler séparément les constats bloquants,
les améliorations non bloquantes et les préférences de style.
