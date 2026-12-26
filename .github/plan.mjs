import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import semver from 'semver'
import pkg from '../package.json' with { type: 'json' }

export function plan({ event, ref, files, version, previous, tagged }) {
  const full = !files.length || files.some(path => !['README.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'CODEOWNERS', '.gitignore'].includes(path))
  if (event === 'pull_request') return { full, tag: '' }
  if (ref.startsWith('refs/tags/')) return { full: true, tag: ref.slice(10) }
  if (ref !== 'refs/heads/main') throw new Error('Publication réservée à main')
  if (event !== 'workflow_dispatch' && !files.includes('package.json')) return { full, tag: '' }
  if (semver.valid(version) !== version || !version) throw new Error('Version npm invalide')
  if (previous && semver.lt(version, previous)) throw new Error('Régression de version')
  if (version === previous || tagged) return { full: true, tag: '' }
  return { full: true, tag: 'v' + version }
}

const sources = ['skills/', 'bin/', 'package.json']

export function nextVersion(version, changes, messages) {
  if (!changes.trim()) return ''
  const lines = changes.trim().split('\n')
  const breaking = /^(?:[a-z]+(?:\([^)]+\))?!: |BREAKING[ -]CHANGE: )/m.test(messages)
    || lines.some(line => /^D\tskills\/[^/]+\/SKILL\.md$/.test(line))
  const feature = /^feat(?:\([^)]+\))?: /m.test(messages)
    || lines.some(line => /^A\tskills\/[^/]+\/SKILL\.md$/.test(line))
  return semver.inc(version, breaking ? 'major' : feature ? 'minor' : 'patch')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { GITHUB_EVENT_NAME: event, GITHUB_REF: ref, BASE, GITHUB_OUTPUT } = process.env
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })
  const compare = BASE && !/^0+$/.test(BASE) && ref.startsWith('refs/heads/') && event === 'push'
  const base = event === 'pull_request' ? git('merge-base', BASE, 'HEAD').trim() : compare && BASE
  const files = base ? git('diff', '--no-renames', '--name-only', '-z', base, 'HEAD').split('\0').filter(Boolean) : []
  const previous = compare && files.includes('package.json') ? JSON.parse(git('show', BASE + ':package.json')).version : undefined
  const tagged = git('tag', '--list', 'v' + pkg.version).trim() !== ''
  const result = plan({ event, ref, files, version: pkg.version, previous, tagged })
  if (result.tag && result.tag !== 'v' + pkg.version) throw new Error('Tag différent de la version npm')
  let next = ''
  if (compare && tagged && !result.tag && (!previous || previous === pkg.version) &&
      files.some(file => sources.some(path => file.startsWith(path)))) {
    const tag = 'refs/tags/v' + pkg.version
    git('merge-base', '--is-ancestor', tag, 'HEAD')
    const changes = git('diff', '--no-renames', '--name-status', tag, 'HEAD', '--', ...sources)
    const messages = git('log', '--format=%B', tag + '..HEAD', '--', ...sources)
    next = nextVersion(pkg.version, changes, messages)
  }
  appendFileSync(GITHUB_OUTPUT, `next=${next}\nfull=${result.full}\ntag=${result.tag}\n`)
}
