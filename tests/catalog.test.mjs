import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { lstatSync, readFileSync } from 'node:fs'
import { dirname, resolve, sep } from 'node:path'
import test from 'node:test'
import { marked } from 'marked'
import { parse } from 'yaml'

function validate(files) {
  const names = new Set()
  for (const [path, text] of files) {
    if (path.startsWith('skills/')) {
      const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]+)$/.exec(text)
      assert(match && match[2].trim(), path)
      const data = parse(match[1], { maxAliasCount: 0 })
      const { name, description, metadata } = data
      assert.equal(typeof name, 'string', path)
      assert(name.length <= 64 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(name), path)
      assert(!names.has(name), 'Nom dupliqué : ' + name)
      names.add(name)
      assert.equal(path, 'skills/' + name + '/SKILL.md')
      assert(typeof description === 'string' && description.trim() && [...description].length <= 1024, path)
      for (const key of Object.keys(data)) {
        assert(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'].includes(key), key)
        if (key !== 'metadata') assert.equal(typeof data[key], 'string', key)
      }
      if ('compatibility' in data) assert(data.compatibility.trim() && [...data.compatibility].length <= 500, path)
      if ('metadata' in data) {
        assert(metadata && typeof metadata === 'object' && !Array.isArray(metadata), path)
        assert(Object.values(metadata).every(value => typeof value === 'string'), path)
      }
    }
    if (!path.endsWith('.md')) continue
    marked.walkTokens(marked.lexer(text), token => {
      if (!['link', 'image'].includes(token.type)) return
      const href = token.href.split(/[?#]/)[0]
      if (!href || /^(https?:|mailto:)/i.test(href)) return
      const target = resolve(dirname(path), decodeURIComponent(href))
      assert(target.startsWith(process.cwd() + sep) && files.has(target.slice(process.cwd().length + 1)),
        path + ' → ' + href)
    })
  }
  assert(names.size, 'Catalogue vide')
}

test('Inventaire, format Agent Skills et liens locaux', () => {
  const paths = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { encoding: 'utf8' })
  const files = new Map()
  for (const path of paths.split('\0').filter(Boolean)) {
    assert(/^(README\.md|CONTRIBUTING\.md|CHANGELOG\.md|LICENSE|CODEOWNERS|\.gitignore|\.github\/workflows\/(ci|release)\.yml|\.github\/(release|npm|plan)\.mjs|package(-lock)?\.json|bin\/cli\.mjs|tests\/(catalog|install|release|npm)\.test\.mjs|skills\/[^/]+\/SKILL\.md)$/.test(path), path)
    const stat = lstatSync(path)
    assert(stat.isFile() && (path === 'bin/cli.mjs' || !(stat.mode & 0o111)), path)
    files.set(path, readFileSync(path, 'utf8'))
  }
  validate(files)
})

const valid = '---\nname: demo\ndescription: Tester une contribution\n---\nInstructions'
const demo = 'skills/demo/SKILL.md'
test('Skill minimal valide', () => validate(new Map([[demo, valid]])))
for (const [label, content] of Object.entries({
  YAML: valid.replace('demo', '['),
  doublonYAML: valid.replace('demo', 'demo\nname: demo'),
  description: valid.replace('Tester une contribution', ' '),
  nom: valid.replace('name: demo', ''),
  dossier: valid.replace('demo', 'autre'),
  lien: valid + ' [absent](missing.md)',
  image: valid + ' ![absente](absente.png)',
})) {
  test('Rejet de ' + label, () => assert.throws(() => validate(new Map([[demo, content]]))))
}
test('Deux noms identiques', () => {
  assert.throws(() => validate(new Map([[demo, valid], ['skills/bis/SKILL.md', valid]])), /dupliqué/)
})
