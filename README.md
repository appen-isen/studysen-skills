# Studysen Skills

[![Node.js 22.20.0 ou supérieur](https://img.shields.io/badge/Node.js-%E2%89%A522.20.0-286643?logo=nodedotjs&logoColor=white)](https://nodejs.org/fr/download)
[![Version npm](https://img.shields.io/npm/v/studysen-skills?logo=npm&logoColor=white)](https://www.npmjs.com/package/studysen-skills)
[![CI](https://github.com/appen-isen/studysen-skills/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/appen-isen/studysen-skills/actions/workflows/ci.yml)
[![Release](https://github.com/appen-isen/studysen-skills/actions/workflows/release.yml/badge.svg)](https://github.com/appen-isen/studysen-skills/actions/workflows/release.yml)

Des skills en français pour préparer une contribution, tester un correctif
ou relire une pull request avec votre agent IA.

## Installation

Avec **Node.js 22.20.0 ou supérieur** et npm, lancez cette commande à la racine du projet.

```bash
npx studysen-skills
```

Choisissez vos skills et vos agents dans le terminal. Rechargez l’agent si nécessaire.

## Quel skill choisir ?

| Skill | Usage |
| --- | --- |
| [studysen-contribution](https://github.com/appen-isen/studysen-skills/blob/main/skills/studysen-contribution/SKILL.md) | Préparer une modification et sa pull request. |
| [studysen-testing](https://github.com/appen-isen/studysen-skills/blob/main/skills/studysen-testing/SKILL.md) | Reproduire un bug et écrire un test de régression. |
| [studysen-code-review](https://github.com/appen-isen/studysen-skills/blob/main/skills/studysen-code-review/SKILL.md) | Relire un diff sans modifier le code. |

**Exemple de demande à votre agent**

> Utilise studysen-testing pour vérifier que tous les résultats réapparaissent quand je retire le filtre.

## Commandes utiles

| Objectif | Commande |
| --- | --- |
| Voir les skills disponibles | `npx studysen-skills --list` |
| Installer un seul skill | `npx studysen-skills --skill studysen-testing` |
| Cibler plusieurs agents | `npx studysen-skills -a codex -a claude-code` |
| Installer pour tous vos projets | `npx studysen-skills -g` |
| Mettre à jour les copies locales | `npx studysen-skills@latest` |

Pour une mise à jour, sauvegardez vos modifications locales et reprenez les mêmes options.

## Agents et dossiers

| Agent | Identifiant | Projet | Global |
| --- | --- | --- | --- |
| <img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/codex-color.png" width="22" height="22" alt="" align="absmiddle"> Codex | `codex` | `.agents/skills/` | `~/.agents/skills/` |
| <img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/claudecode-color.png" width="22" height="22" alt="" align="absmiddle"> Claude Code | `claude-code` | `.claude/skills/` | `~/.claude/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/githubcopilot.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/githubcopilot.png" width="22" height="22" alt="" align="absmiddle"></picture> GitHub Copilot | `github-copilot` | `.agents/skills/` | `~/.agents/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/cursor.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/cursor.png" width="22" height="22" alt="" align="absmiddle"></picture> Cursor | `cursor` | `.agents/skills/` | `~/.agents/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/opencode.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/opencode.png" width="22" height="22" alt="" align="absmiddle"></picture> OpenCode | `opencode` | `.agents/skills/` | `~/.agents/skills/` |

<details>
<summary>Installation en équipe avec GitHub et skills-lock.json</summary>

Pour partager les mêmes versions, utilisez le [CLI skills](https://github.com/vercel-labs/skills)
avec Git à la place de la commande npm ci-dessus.

```bash
npx skills add appen-isen/studysen-skills
```

Pour choisir une version précise, ajoutez le tag au nom du dépôt, par exemple
`appen-isen/studysen-skills@v0.1.0`. Les options `--list`, `--skill`, `-a` et `-g` restent disponibles.

Ajoutez `skills-lock.json` au dépôt. Après le clonage, lancez `npx skills install`.
Utilisez `npx skills list` pour voir les skills installés, `npx skills check` pour
vérifier les mises à jour et `npx skills update` pour les appliquer.

</details>

---

[Contribuer](https://github.com/appen-isen/studysen-skills/blob/main/CONTRIBUTING.md) · [Publier une version](https://github.com/appen-isen/studysen-skills/blob/main/CONTRIBUTING.md#publier-une-version) · [Journal des modifications](https://github.com/appen-isen/studysen-skills/blob/main/CHANGELOG.md) · [Licence MIT](https://github.com/appen-isen/studysen-skills/blob/main/LICENSE) · [Icônes LobeHub](https://github.com/lobehub/lobe-icons)
