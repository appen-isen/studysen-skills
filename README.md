# Studysen Skills

[![Node.js 22.20.0 or later](https://img.shields.io/badge/Node.js-%E2%89%A522.20.0-286643?logo=nodedotjs&logoColor=white)](https://nodejs.org/en/download)
[![npm version](https://img.shields.io/npm/v/studysen-skills?logo=npm&logoColor=white)](https://www.npmjs.com/package/studysen-skills)
[![CI](https://github.com/appen-isen/studysen-skills/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/appen-isen/studysen-skills/actions/workflows/ci.yml)
[![Release](https://github.com/appen-isen/studysen-skills/actions/workflows/release.yml/badge.svg)](https://github.com/appen-isen/studysen-skills/actions/workflows/release.yml)

Install [Agent Skills](https://agentskills.io/specification) for contributing
to Studysen projects, writing regression tests, and reviewing pull requests.
Each skill gives your coding agent **instructions in French** to follow the
conventions of the repository you’re working in.

## Quick start

You’ll need [Node.js 22.20.0 or later](https://nodejs.org/en/download), npm,
and npx. From the root of your project, run this command on Linux, macOS,
or Windows.

```bash
npx studysen-skills
```

Choose the skills and agents you want. The installer shows where it copied
each `SKILL.md` file. Review the instructions before using them. If your
agent doesn’t pick up the new skills, reload it.

### Try a regression test

Install the testing skill for Codex and Claude Code in the current project.

```bash
npx studysen-skills --skill studysen-testing -a codex -a claude-code
```

Then give your agent a bug report and a clear way to check the result.

> Use studysen-testing to reproduce this bug. After I filter the list and
> clear the filter, some results stay hidden. Write a regression test, run
> it before changing the implementation, and show me the failure.

## Choose a skill

| Skill | When to use it | Example prompt |
| --- | --- | --- |
| [studysen-contribution](https://github.com/appen-isen/studysen-skills/blob/main/skills/studysen-contribution/SKILL.md) | Take an issue from investigation to a pull request. | “Trace the issue, make the smallest fix, and draft a PR description with the test results.” |
| [studysen-testing](https://github.com/appen-isen/studysen-skills/blob/main/skills/studysen-testing/SKILL.md) | Reproduce a bug or check an edge case. | “Test what happens when the list is empty. Include the commands you ran.” |
| [studysen-code-review](https://github.com/appen-isen/studysen-skills/blob/main/skills/studysen-code-review/SKILL.md) | Review a diff without editing files. | “Review this PR for regressions. Cite the affected lines and explain how to reproduce each issue.” |

## Commands

| Goal | Command |
| --- | --- |
| List available skills without installing them | `npx studysen-skills --list` |
| Install one skill in the current project | `npx studysen-skills --skill studysen-contribution` |
| Install skills for your user account across projects | `npx studysen-skills -g` |
| Choose skills for Cursor | `npx studysen-skills -a cursor` |
| Pin a specific prerelease | `npx studysen-skills@0.1.0-rc.0` |
| Install the version tagged `latest` on npm | `npx studysen-skills@latest` |

The package includes the skill files and uses the [skills CLI](https://github.com/vercel-labs/skills)
to copy them into place. Copies keep working when npx clears its cache, so
the installer disables `--symlink`. To update, back up any local edits and
rerun the command with `@latest` and the same skill, agent, and scope options.

## Agents and install locations

Repeat `-a` to select multiple agents. Project paths are relative to the
project root. Global paths start at your home directory (`~` on Linux and
macOS, `%USERPROFILE%` on Windows).

| Agent | CLI identifier | Project | Global |
| --- | --- | --- | --- |
| <img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/codex-color.png" width="22" height="22" alt="" align="absmiddle"> Codex | `codex` | `.agents/skills/` | `~/.agents/skills/` |
| <img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/claudecode-color.png" width="22" height="22" alt="" align="absmiddle"> Claude Code | `claude-code` | `.claude/skills/` | `~/.claude/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/githubcopilot.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/githubcopilot.png" width="22" height="22" alt="" align="absmiddle"></picture> GitHub Copilot | `github-copilot` | `.agents/skills/` | `~/.agents/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/cursor.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/cursor.png" width="22" height="22" alt="" align="absmiddle"></picture> Cursor | `cursor` | `.agents/skills/` | `~/.agents/skills/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/dark/opencode.png"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@2.13.0/light/opencode.png" width="22" height="22" alt="" align="absmiddle"></picture> OpenCode | `opencode` | `.agents/skills/` | `~/.agents/skills/` |

These are the default destinations used by the
[skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).
The test suite checks the installed files on Linux. Skill discovery depends
on your agent’s version and configuration.

## Share a locked setup with your team

If your team uses `skills-lock.json`, install from GitHub with Git and the
standard skills CLI. Choose this method instead of installing a second copy
of the same skills from npm.

```bash
npx skills add appen-isen/studysen-skills --list
npx skills add appen-isen/studysen-skills
```

You can also select a scope, skill, or agent, or pin a [Git tag](https://github.com/appen-isen/studysen-skills/tags).
Choose the command that fits your project.

```bash
npx skills add appen-isen/studysen-skills -g
npx skills add appen-isen/studysen-skills --skill studysen-contribution
npx skills add appen-isen/studysen-skills -a codex -a claude-code
npx skills add appen-isen/studysen-skills@v0.1.0
```

Commit the generated `skills-lock.json`. After cloning the project, teammates
can restore the locked skills with `npx skills install`.

To list installed skills, check for updates, and apply them, run these
commands from the project root. Review the changes before committing them.

```bash
npx skills list
npx skills check
npx skills update
```

## Contributing and releases

Read the [contributing guide](https://github.com/appen-isen/studysen-skills/blob/main/CONTRIBUTING.md)
for local checks and review requirements. See the [changelog](https://github.com/appen-isen/studysen-skills/blob/main/CHANGELOG.md)
for release history.

When a version bump reaches `main` and CI passes, the release workflow
creates the Git tag if it’s available, publishes to npm and GitHub, and
verifies both installation methods. Maintainers can find setup and recovery
instructions in the [release guide](https://github.com/appen-isen/studysen-skills/blob/main/CONTRIBUTING.md#publier-une-version).

## License

[MIT](https://github.com/appen-isen/studysen-skills/blob/main/LICENSE) · Agent icons by [LobeHub Icons](https://github.com/lobehub/lobe-icons).
