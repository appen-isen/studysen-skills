# Studysen Skills

[![Node.js 22.20.0 ou supérieur](https://img.shields.io/badge/Node.js-%E2%89%A522.20.0-286643?logo=nodedotjs&logoColor=white)](https://nodejs.org/fr/download)
[![npm et npx](https://img.shields.io/badge/npm-npx-CB3837?logo=npm&logoColor=white)](https://docs.npmjs.com/cli/commands/npx/)

[![CI](https://github.com/appen-isen/studysen-skills/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/appen-isen/studysen-skills/actions/workflows/ci.yml)
[![Release](https://github.com/appen-isen/studysen-skills/actions/workflows/release.yml/badge.svg)](https://github.com/appen-isen/studysen-skills/actions/workflows/release.yml)

Des skills pour préparer une contribution, tester un changement
et relire une pull request dans les projets Studysen. Chaque skill suit le
[format Agent Skills](https://agentskills.io/specification) et s'adapte aux
conventions du dépôt cible.

## Démarrage rapide

Avec Git et Node.js 22.20.0 ou supérieur, ouvrir un terminal à la racine du
projet sous Linux, macOS ou Windows. Afficher le catalogue, puis choisir les
skills et les agents à installer.

```bash
npx skills add appen-isen/studysen-skills --list
npx skills add appen-isen/studysen-skills
```

Lire les instructions du skill avant de l'utiliser. Si nécessaire, recharger
l'agent, puis essayer une des demandes ci-dessous.

## Quel skill utiliser ?

| Skill | Responsabilité | Exemple de demande |
| --- | --- | --- |
| [studysen-contribution](skills/studysen-contribution/SKILL.md) | Cadrer une modification et préparer la pull request. | « Utilise studysen-contribution pour corriger cette issue et expliquer le diff. » |
| [studysen-testing](skills/studysen-testing/SKILL.md) | Choisir, écrire et exécuter des tests adaptés au dépôt. | « Avec studysen-testing, reproduis ce bug avant de tester le correctif. » |
| [studysen-code-review](skills/studysen-code-review/SKILL.md) | Relire un diff et signaler les risques sans modifier le code. | « Utilise studysen-code-review pour examiner cette PR et citer les lignes concernées. » |

## Installation depuis GitHub

Les commandes utilisent le [CLI skills](https://github.com/vercel-labs/skills).
Pour reproduire la version testée en CI, remplacer `npx skills` par
`npx skills@1.12.2`.

Pour une installation personnelle disponible dans plusieurs projets, utiliser
la portée globale.

```bash
npx skills add appen-isen/studysen-skills -g
```

Pour installer uniquement le skill de contribution, préciser son nom.

```bash
npx skills add appen-isen/studysen-skills --skill studysen-contribution
```

Pour cibler Codex et Claude Code ensemble, répéter l'option d'agent.

```bash
npx skills add appen-isen/studysen-skills -a codex -a claude-code
```

### Version précise

Choisir un tag existant dans les [publications](https://github.com/appen-isen/studysen-skills/releases).
L'exemple suivant sera utilisable **après publication de v0.1.0**.

```bash
npx skills add appen-isen/studysen-skills@v0.1.0
```

### Mises à jour et restauration depuis GitHub

Lister les skills installés, vérifier les mises à jour puis appliquer celles
souhaitées. Examiner les changements avant de les partager.

```bash
npx skills list
npx skills check
npx skills update
```

Pour partager les versions du projet, versionner le fichier `skills-lock.json`
généré par le CLI. Depuis la racine d'un projet qui contient ce fichier,
restaurer les skills avec la commande suivante.

```bash
npx skills install
```

## Installation avec le paquet npm

Après publication sur npm, depuis le projet cible, choisir une des commandes
suivantes pour ouvrir la sélection, afficher le catalogue, installer un seul
skill ou cibler deux agents avec la version 0.1.0.

```bash
npx studysen-skills
npx studysen-skills --list
npx studysen-skills --skill studysen-contribution
npx studysen-skills@0.1.0 -a codex -a claude-code
```

Ajouter `-g` après le nom du paquet pour une installation personnelle.
La commande appelle `skills add` sur les fichiers inclus dans le paquet et
les copie pour éviter les liens vers le cache temporaire de npx. Pour mettre
à jour ces copies, relancer la commande avec la version souhaitée. Pour un
projet partagé qui utilise `skills-lock.json`, privilégier la source GitHub
décrite plus haut.

## Agents et répertoires

Le tableau reprend les [destinations du CLI](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)
1.12.2 par défaut. Le symbole `~` désigne le dossier personnel, soit
`%USERPROFILE%` sous Windows. Selon le mode choisi, le CLI peut créer des
liens symboliques ou des copies.

| Agent | Identifiant | Projet | Global |
| --- | --- | --- | --- |
| <img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/codex-color.png" width="22" height="22" alt="" align="absmiddle"> Codex | `codex` | `.agents/skills/` | `~/.agents/skills/` |
| <img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/claudecode-color.png" width="22" height="22" alt="" align="absmiddle"> Claude Code | `claude-code` | `.claude/skills/` | `~/.claude/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/githubcopilot.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/githubcopilot.png" width="22" height="22" alt="" align="absmiddle"></picture> GitHub Copilot | `github-copilot` | `.agents/skills/` | `~/.agents/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/cursor.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/cursor.png" width="22" height="22" alt="" align="absmiddle"></picture> Cursor | `cursor` | `.agents/skills/` | `~/.agents/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/opencode.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/opencode.png" width="22" height="22" alt="" align="absmiddle"></picture> OpenCode | `opencode` | `.agents/skills/` | `~/.agents/skills/` |

Les tests vérifient les fichiers installés en mode copie sous Linux.
La détection dans chaque application dépend de sa version et de sa configuration.
Recharger l'agent puis vérifier qu'il propose le skill attendu.

Icônes des agents fournies par [LobeHub Icons](https://github.com/lobehub/lobe-icons).

## Contribuer

Lire [CONTRIBUTING.md](CONTRIBUTING.md), conserver le format
`skills/<nom>/SKILL.md` et exécuter les tests avant d'ouvrir une pull request.
Les [responsables](CODEOWNERS) assurent une revue indépendante.

## Publier une version

Après fusion sur `main`, une hausse de version dans `package.json` déclenche
la création du tag Git si la CI réussit et si le tag est libre. Les changements
de documentation seuls ne déclenchent aucune publication.

Le [workflow de publication](.github/workflows/release.yml) publie sur npm,
crée la GitHub Release et vérifie les deux installations. Les versions stables utilisent `latest` et les préversions
utilisent `next`.

Consulter la [configuration npm](CONTRIBUTING.md#configuration-npm) puis
la [procédure de publication et de reprise](CONTRIBUTING.md#publier-une-version).
Le [journal des modifications](CHANGELOG.md) décrit les changements prévus.

## Licence

[MIT](LICENSE)
