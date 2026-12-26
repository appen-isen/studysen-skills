import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import semver from 'semver'
import { parse } from 'yaml'
import { publish } from '../.github/release.mjs'

function checkTag(tag, commit, main) {
  const version = semver.parse(tag.slice(1))
  assert(version && tag === 'v' + version.version + (version.build.length ? '+' + version.build.join('.') : ''),
    'Tag SemVer invalide')
  execFileSync('git', ['merge-base', '--is-ancestor', commit, main])
}

if (process.env.GITHUB_REF_TYPE === 'tag') {
  test('Tag publié depuis main', () => {
    checkTag(process.env.GITHUB_REF_NAME, 'HEAD', 'refs/remotes/origin/main')
  })
}

test('SemVer strict et ascendance Git', () => {
  for (const tag of ['v0.1.0', 'v1.0.0-rc.1+build.2', 'v1.2.3+ci-1']) checkTag(tag, 'HEAD', 'HEAD')
  for (const tag of ['v1', 'v01.2.3', 'v1.0.0-01', '1.0.0', 'vv1.2.3', 'v1.0.0-']) {
    assert.throws(() => checkTag(tag, 'HEAD', 'HEAD'), /SemVer/)
  }
  // Créer un commit orphelin sans modifier les références ni la copie de travail.
  const orphan = execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.org',
    'commit-tree', 'HEAD^{tree}', '-m', 'hors main'], { encoding: 'utf8' }).trim()
  assert.throws(() => checkTag('v0.1.0', orphan, 'HEAD'), { status: 1 })
})

test('Seul le job après validation peut publier', () => {
  const workflow = parse(readFileSync('.github/workflows/release.yml', 'utf8'))
  assert.deepEqual(workflow.on, { push: { tags: ['v*'] } })
  assert.equal(workflow.jobs.validate.uses, './.github/workflows/ci.yml')
  assert.equal(workflow.jobs.npm.needs, 'validate')
  assert.equal(workflow.jobs.npm.if, "needs.validate.result == 'success'")
  assert.deepEqual(workflow.jobs.npm.permissions, { contents: 'read', 'id-token': 'write' })
  assert.equal(workflow.jobs.publish.needs, 'npm')
  assert.equal(workflow.jobs.publish.if, "needs.npm.result == 'success'")
  assert.equal(workflow.jobs.publish.permissions.contents, 'write')
})

test('Contrat API GitHub, préversions et relance', async () => {
  for (const tag of ['v0.1.0', 'v1.0.0-beta.1', 'v1.0.0+build-1']) {
    let release
    let writes = 0
    const request = async (path, body) => {
      if (path === '/commits/' + encodeURIComponent(tag)) return { sha: 'abc' }
      if (path === '/releases/tags/' + encodeURIComponent(tag)) return release
      assert.equal(path, '/releases')
      writes++
      release = body
      return body
    }
    await assert.rejects(publish(tag, 'autre', request), /commit validé/)
    await publish(tag, 'abc', request)
    await publish(tag, 'abc', request)
    assert.equal(writes, 1)
    assert.deepEqual(release, { tag_name: tag, target_commitish: 'abc',
      generate_release_notes: true, prerelease: tag.includes('beta') })
  }
})
