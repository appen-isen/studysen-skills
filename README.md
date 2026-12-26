# Studysen Skills

Skills officiels pour les agents IA qui accompagnent les contributeurs Studysen.
Chaque skill fournit des instructions spécialisées pour une étape précise du
développement : contribution, tests et revue de code.

## Contenu

| Skill | Fichier | Usage |
| --- | --- | --- |
| Contribuer | [`skills/studysen-contribution/SKILL.md`](skills/studysen-contribution/SKILL.md) | Cadrer, implémenter et préparer une contribution ou une pull request. |
| Tester | [`skills/studysen-testing/SKILL.md`](skills/studysen-testing/SKILL.md) | Concevoir, écrire et exécuter les tests adaptés au dépôt concerné. |
| Relire | [`skills/studysen-code-review/SKILL.md`](skills/studysen-code-review/SKILL.md) | Examiner un diff ou une pull request sans modifier ni fusionner le code. |

## Format d'un skill

Un skill est un répertoire contenant un fichier `SKILL.md` avec :

- un en-tête YAML `name` et `description` ;
- une description du périmètre d'intervention ;
- des instructions opérationnelles ;
- les critères de restitution attendus.

Exemple :

```text
skills/
└── studysen-example/
    └── SKILL.md
```

La description doit expliquer clairement quand utiliser le skill. Les directives
doivent rester applicables au dépôt réel et ne jamais inventer de comportement
métier, d'outil ou de résultat de test.

## Utiliser les skills

Sélectionnez le skill correspondant à la tâche :

- avant toute modification : `studysen-contribution` ;
- pour écrire ou exécuter des tests : `studysen-testing` ;
- pour relire uniquement un changement existant : `studysen-code-review`.

Ces skills peuvent être utilisés par les agents prenant en charge les dépôts
Studysen. Le dépôt qui reçoit une contribution reste la source de vérité pour
ses conventions locales, ses scripts et ses protections de branche.

## Installer dans un projet

Les skills sont des fichiers Markdown : aucune dépendance ni commande
d'installation n'est requise.

### Avec npx

Depuis la racine du projet cible, installez tous les skills disponibles :

```bash
npx github:appen-isen/studysen-skills
```

La structure finale doit ressembler à :

```text
.github/
└── skills/
    ├── studysen-code-review/
    │   └── SKILL.md
    ├── studysen-contribution/
    │   └── SKILL.md
    └── studysen-testing/
        └── SKILL.md
```

Redémarrez ou rechargez ensuite l'assistant IA afin qu'il détecte les nouveaux
skills. Ajoutez les fichiers à Git :

```bash
git add .github/skills
git commit -m "docs: installer les skills Studysen"
git push
```

Pour une installation individuelle :

```bash
npx github:appen-isen/studysen-skills --global
```

Cette commande installe les skills dans `$COPILOT_HOME/skills` lorsque
`COPILOT_HOME` est défini, sinon dans `~/.copilot/skills`.
Les fichiers personnels ne sont pas transmis aux autres collaborateurs.

Pour installer seulement un skill :

```bash
npx github:appen-isen/studysen-skills studysen-contribution
```

Les fichiers existants sont conservés par défaut. Utilisez `--force` pour
remplacer les skills déjà installés :

```bash
npx github:appen-isen/studysen-skills --force
```

Après publication du paquet sur npm, l'installation pourra également utiliser :

```bash
npx studysen-skills
```

Les chemins des skills peuvent varier selon l'agent IA utilisé. Dans Copilot,
`.github/skills/` partage les skills avec tous les contributeurs du projet.

## Ajouter ou modifier un skill

1. Lire les fichiers voisins pour reprendre le style et le niveau de détail.
2. Modifier uniquement le skill concerné.
3. Vérifier que les noms, chemins, commandes et critères décrits sont exacts.
4. Relire le diff pour supprimer les instructions redondantes ou hors périmètre.
5. Ouvrir une pull request selon les règles de [CONTRIBUTING.md](CONTRIBUTING.md).

Consultez [CONTRIBUTING.md](CONTRIBUTING.md) pour les conventions de
contribution et [CODEOWNERS](CODEOWNERS) pour les responsables des révisions.

## Licence

Ce projet est distribué sous la licence MIT. Consultez [LICENSE](LICENSE).
