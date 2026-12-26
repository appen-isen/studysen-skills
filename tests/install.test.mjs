import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test from 'node:test'
import { stripVTControlCharacters } from 'node:util'

const cli = resolve('node_modules/skills/bin/cli.mjs')
const source = process.env.SKILLS_SOURCE || process.cwd()
const names = readdirSync('skills').sort()
const agents = ['codex', 'claude-code', 'github-copilot', 'cursor', 'opencode']
for (const mode of ['liste', 'projet', 'global', 'sélection']) {
  test('CLI skills — ' + mode, t => {
    const root = mkdtempSync(join(tmpdir(), 'studysen-'))
    t.after(() => rmSync(root, { recursive: true, force: true }))
    const cwd = join(root, 'project')
    const home = join(root, 'home')
    mkdirSync(cwd)
    mkdirSync(home)
    const args = mode === 'liste' ? ['--list'] : ['-y', '--copy', ...agents.flatMap(a => ['-a', a])]
    if (mode === 'global') args.push('-g')
    const expected = mode === 'sélection' ? ['studysen-contribution'] : names
    if (mode !== 'liste') args.push('--skill', mode === 'sélection' ? expected[0] : '*')
    const output = execFileSync(process.execPath, [cli, 'add', source, ...args], {
      cwd, encoding: 'utf8', timeout: 90000,
      env: { PATH: process.env.PATH, HOME: home, USERPROFILE: home, CI: 'true', DISABLE_TELEMETRY: '1' },
    })
    if (mode === 'liste') {
      const lines = stripVTControlCharacters(output).split('\n').map(line => line.replace(/^│/, '').trim())
      for (const name of names) assert(lines.includes(name), output)
      return
    }
    for (const dir of ['.agents', '.claude']) {
      const path = join(mode === 'global' ? home : cwd, dir, 'skills')
      assert.deepEqual(readdirSync(path).sort(), expected, output)
      for (const name of expected) {
        assert.deepEqual(readFileSync(join(path, name, 'SKILL.md')), readFileSync(join('skills', name, 'SKILL.md')))
      }
    }
  })
}
