# Studysen Skills

[![Node.js 22.20.0 ou supérieur](https://img.shields.io/badge/Node.js-%E2%89%A522.20.0-286643?logo=nodedotjs&logoColor=white)](https://nodejs.org/fr/download)
[![Version npm](https://img.shields.io/npm/v/studysen-skills?logo=npm&logoColor=white)](https://www.npmjs.com/package/studysen-skills)
[![CI](https://github.com/appen-isen/studysen-skills/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/appen-isen/studysen-skills/actions/workflows/ci.yml)
[![Release](https://github.com/appen-isen/studysen-skills/actions/workflows/release.yml/badge.svg)](https://github.com/appen-isen/studysen-skills/actions/workflows/release.yml)

**`studysen-skills`** installe des instructions en français pour les agents
de développement. Elles aident à préparer une contribution, reproduire un bug
ou relire une pull request en suivant les conventions du projet.

## Démarrage rapide

Avec [Node.js](https://nodejs.org/fr/download) **22.20.0 ou supérieur**, npm
et npx, ouvrez un terminal à la racine du projet sous Linux, macOS ou Windows.

```bash
npx studysen-skills
```

Sélectionnez les skills et les agents dans le terminal. L’installateur affiche
les dossiers de destination. Relisez les fichiers `SKILL.md` copiés, puis
rechargez votre agent si les skills ne sont pas encore visibles.

Pour essayer directement le skill de test avec Codex et Claude Code, exécutez
la commande suivante.

```bash
npx studysen-skills --skill studysen-testing -a codex -a claude-code
```

Dans votre agent, décrivez ensuite le problème à reproduire. Voici un exemple de demande.

> Utilise studysen-testing pour reproduire le bug suivant. Quand je filtre
> la liste puis que je retire le filtre, certains résultats restent cachés.
> Écris un test qui échoue avant la correction et montre-moi le résultat.

## Choisir un skill

| Skill | Quand l’utiliser | Exemple de demande |
| --- | --- | --- |
| [studysen-contribution](https://github.com/appen-isen/studysen-skills/blob/main/skills/studysen-contribution/SKILL.md) | Passer d’une issue à une modification prête à relire. | « Identifie les fichiers concernés, corrige le problème et prépare la description de la PR. » |
| [studysen-testing](https://github.com/appen-isen/studysen-skills/blob/main/skills/studysen-testing/SKILL.md) | Reproduire un défaut ou vérifier une régression. | « Teste aussi le cas où la liste est vide. Indique les commandes exécutées. » |
| [studysen-code-review](https://github.com/appen-isen/studysen-skills/blob/main/skills/studysen-code-review/SKILL.md) | Examiner un diff sans modifier le code. | « Relis cette PR et cite les lignes qui risquent de provoquer une régression. » |

## Commandes npm

| Objectif | Commande |
| --- | --- |
| Afficher le catalogue sans installer de skill | `npx studysen-skills --list` |
| Installer un seul skill dans le projet | `npx studysen-skills --skill studysen-contribution` |
| Choisir des skills pour tous vos projets | `npx studysen-skills -g` |
| Cibler uniquement Cursor | `npx studysen-skills -a cursor` |
| Utiliser une préversion précise | `npx studysen-skills@0.1.0-rc.0` |
| Actualiser les copies avec la version du canal npm `latest` | `npx studysen-skills@latest` |

Le paquet contient les skills et délègue leur installation au
[CLI skills](https://github.com/vercel-labs/skills). Il copie les fichiers pour
qu’ils restent disponibles après le nettoyage du cache de npx. L’option
`--symlink` est donc désactivée. Avant une mise à jour, sauvegardez vos
modifications locales et reprenez les mêmes options de sélection et de portée.

## Agents et répertoires

Utilisez `-a` avec l’identifiant de chaque agent souhaité. Les chemins sont
relatifs au projet ou, avec `-g`, à votre dossier personnel
(`~` sous Linux et macOS, `%USERPROFILE%` sous Windows).

| Agent | Identifiant | Projet | Global |
| --- | --- | --- | --- |
| <img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/codex-color.png" width="22" height="22" alt="" align="absmiddle"> Codex | `codex` | `.agents/skills/` | `~/.agents/skills/` |
| <img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/claudecode-color.png" width="22" height="22" alt="" align="absmiddle"> Claude Code | `claude-code` | `.claude/skills/` | `~/.claude/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/githubcopilot.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/githubcopilot.png" width="22" height="22" alt="" align="absmiddle"></picture> GitHub Copilot | `github-copilot` | `.agents/skills/` | `~/.agents/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/cursor.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/cursor.png" width="22" height="22" alt="" align="absmiddle"></picture> Cursor | `cursor` | `.agents/skills/` | `~/.agents/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/opencode.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/opencode.png" width="22" height="22" alt="" align="absmiddle"></picture> OpenCode | `opencode` | `.agents/skills/` | `~/.agents/skills/` |

Ces destinations sont celles du [CLI skills 1.12.2](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).
Les tests vérifient les copies sous Linux. La détection des skills dépend
de la version et de la configuration de chaque agent.

## Partager une installation avec GitHub

Pour verrouiller les versions dans un projet partagé, utilisez Git et le CLI
`skills` directement depuis la racine du projet. Choisissez cette méthode à
la place de l’installation npm ci-dessus pour les mêmes skills.

```bash
npx skills add appen-isen/studysen-skills --list
npx skills add appen-isen/studysen-skills
```

Le CLI accepte aussi les options de portée, de sélection et d’agent.

```bash
npx skills add appen-isen/studysen-skills -g
npx skills add appen-isen/studysen-skills --skill studysen-contribution
npx skills add appen-isen/studysen-skills -a codex -a claude-code
```

Pour cibler un [tag Git existant](https://github.com/appen-isen/studysen-skills/tags),
ajoutez-le après `@`. Cet exemple nécessite la publication du tag `v0.1.0`.

```bash
npx skills add appen-isen/studysen-skills@v0.1.0
```

Ajoutez le fichier `skills-lock.json` généré au dépôt. Après un clonage,
chaque membre de l’équipe peut restaurer les skills avec `npx skills install`.
Pour examiner les mises à jour avant de les appliquer, utilisez successivement
les commandes suivantes.

```bash
npx skills list
npx skills check
npx skills update
```

## Contribuer et publier

Les skills suivent le [format Agent Skills](https://agentskills.io/specification).
Consultez le [guide de contribution](https://github.com/appen-isen/studysen-skills/blob/main/CONTRIBUTING.md)
pour lancer les tests et le [journal des modifications](https://github.com/appen-isen/studysen-skills/blob/main/CHANGELOG.md)
pour suivre les évolutions.

Après fusion sur `main`, une hausse de version dans `package.json` déclenche
la création du tag si la CI réussit et si le tag est libre. Le workflow publie
ensuite sur npm et GitHub, puis vérifie les installations.
La [procédure de publication](https://github.com/appen-isen/studysen-skills/blob/main/CONTRIBUTING.md#publier-une-version)
détaille la configuration initiale et la reprise après un échec.

## Licence

[MIT](https://github.com/appen-isen/studysen-skills/blob/main/LICENSE) · Icônes des agents par [LobeHub Icons](https://github.com/lobehub/lobe-icons).
