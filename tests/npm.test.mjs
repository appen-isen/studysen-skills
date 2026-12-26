import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { lstatSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import pkg from '../package.json' with { type: 'json' }
import { publication } from '../.github/npm.mjs'

test('Archive npm, tag, relance et installation via npx', t => {
  const root = mkdtempSync(join(tmpdir(), 'studysen-npm-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const [archive] = JSON.parse(execFileSync('npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', root]))
  const names = readdirSync('skills')
  assert.deepEqual(archive.files.map(file => file.path).sort(), [
    'LICENSE', 'README.md', 'bin/cli.mjs', 'package.json', ...names.map(name => 'skills/' + name + '/SKILL.md'),
  ].sort())
  const tag = process.env.GITHUB_REF_TYPE === 'tag' ? process.env.GITHUB_REF_NAME : 'v' + pkg.version
  assert.equal(publication(tag, archive, null), pkg.version.includes('-') ? 'next' : 'latest')
  assert.equal(publication(tag, archive, { dist: archive }), null)
  assert.throws(() => publication(tag, archive, { dist: {} }), /différent/)
  assert.throws(() => publication(tag + '-autre', archive, null), /incompatibles/)

  const cache = execFileSync('npm', ['config', 'get', 'cache'], { encoding: 'utf8' }).trim()
  const run = (...args) => execFileSync('npx', ['--yes', '--ignore-scripts', '--package',
    join(root, archive.filename), 'studysen-skills', ...args], {
    cwd: root, encoding: 'utf8', timeout: 90000,
    env: { PATH: process.env.PATH, HOME: root, USERPROFILE: root, npm_config_cache: cache,
      CI: 'true', DISABLE_TELEMETRY: '1' },
  })
  const list = run('--list')
  for (const name of names) assert(list.includes(name))
  const selected = 'studysen-contribution'
  run('--skill', selected, '-a', 'codex', '-y')
  const dir = join(root, '.agents', 'skills')
  assert.deepEqual(readdirSync(dir), [selected])
  assert(lstatSync(join(dir, selected)).isDirectory())
  assert.deepEqual(readFileSync(join(dir, selected, 'SKILL.md')), readFileSync(join('skills', selected, 'SKILL.md')))
  assert.throws(() => run('--symlink'), /liens symboliques/)
})
