import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import semver from 'semver'
import { parse } from 'yaml'
import { nextVersion, plan } from '../.github/plan.mjs'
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

test('Incrément SemVer cumulatif depuis le dernier tag', () => {
  const skill = 'skills/demo/SKILL.md'
  const next = (changes, commits = '') => nextVersion('0.1.0', changes, commits)
  assert.equal(next('', 'feat: changement annulé'), '')
  assert.equal(next('M\tbin/cli.mjs', 'fix: copie'), '0.1.1')
  assert.equal(next('M\t' + skill), '0.1.1')
  assert.equal(next('A\t' + skill), '0.2.0')
  assert.equal(next('D\t' + skill), '1.0.0')
  assert.equal(next('M\tpackage.json', 'feat(cli): option\nfix: exemple'), '0.2.0')
  assert.equal(next('M\tbin/cli.mjs', 'feat(cli)!: rupture'), '1.0.0')
  assert.equal(next('A\t' + skill, 'fix: correction\n\nBREAKING CHANGE: format'), '1.0.0')
})

test('Filtrage des modifications et création automatique du tag', () => {
  const change = { event: 'push', ref: 'refs/heads/main', files: ['package.json'],
    version: '0.2.0', previous: '0.1.0', tagged: false }
  const decide = overrides => plan({ ...change, ...overrides })
  assert.equal(decide({}).tag, 'v0.2.0')
  assert.equal(decide({ version: '0.2.0-rc.1' }).tag, 'v0.2.0-rc.1')
  assert.equal(decide({ event: 'pull_request' }).tag, '')
  assert.equal(decide({ tagged: true }).tag, '')
  assert.equal(decide({ previous: change.version }).tag, '')
  assert.equal(decide({ event: 'workflow_dispatch', files: [], previous: undefined }).tag, 'v0.2.0')
  assert.equal(decide({ ref: 'refs/tags/v0.2.0', tagged: true }).tag, 'v0.2.0')
  assert.throws(() => decide({ version: '0.0.1' }), /Régression/)
  assert.throws(() => decide({ version: '0.2' }), /invalide/)
  assert.throws(() => decide({ ref: 'refs/heads/dev' }), /main/)
  const workflow = parse(readFileSync('.github/workflows/release.yml', 'utf8'))
  for (const file of workflow.on.push['paths-ignore']) {
    assert.deepEqual(decide({ files: [file] }), { full: false, tag: '' })
  }
  for (const file of ['skills/demo/SKILL.md', 'bin/cli.mjs', 'tests/npm.test.mjs',
    '.github/workflows/release.yml', 'package-lock.json', 'LICENSE', 'unexpected.sh']) {
    assert.deepEqual(decide({ files: ['README.md', file] }), { full: true, tag: '' })
  }
})

test('Publication conditionnée à la CI et au contrôle du tag', () => {
  const workflow = parse(readFileSync('.github/workflows/release.yml', 'utf8'))
  assert.deepEqual(workflow.on.push.tags, ['v*'])
  assert.deepEqual(workflow.on.push.branches, ['main'])
  const jobs = workflow.jobs
  assert.equal(jobs.validate.uses, './.github/workflows/ci.yml')
  assert.equal(jobs.version.needs, 'validate')
  assert.match(jobs.version.if, /needs.validate.outputs.next != ''/)
  assert.equal(jobs.version.permissions['pull-requests'], 'write')
  assert.equal(jobs.tag.needs, 'validate')
  assert.match(jobs.tag.if, /refs\/heads\/main/)
  assert.deepEqual(jobs['check-tag'].needs, ['validate', 'tag'])
  assert.match(jobs['check-tag'].if, /needs.validate.result == 'success'/)
  for (const [job, prerequisite] of [['npm', 'check-tag'], ['publish', 'npm'], ['verify', 'publish']]) {
    assert.deepEqual(jobs[job].needs, ['validate', prerequisite])
    assert.equal(jobs[job].if, `!cancelled() && needs.${prerequisite}.result == 'success'`)
  }
  assert.deepEqual(jobs.npm.permissions, { contents: 'read', 'id-token': 'write' })
  assert.equal(jobs.publish.permissions.contents, 'write')
  const waitForNpm = jobs.verify.steps.find(step => step.name === 'Attendre la disponibilité de la version npm publiée')
  const simulate = availableAfter => execFileSync('bash', ['-ec', `
    TAG=v0.2.0
    elapsed=0
    sleep() { elapsed=$((elapsed + $1)); }
    npm() {
      [[ "$1" == view && "$2" == studysen-skills@0.2.0 ]] || exit 2
      (( elapsed >= ${availableAfter} )) || return 1
      echo "Disponible après $elapsed s"
    }
    ${waitForNpm.run}
  `], { encoding: 'utf8', stdio: 'pipe' })
  assert.match(simulate(0), /Disponible après 0 s/)
  assert.match(simulate(129), /Disponible après 135 s/)
  assert.throws(() => simulate(9999), error =>
    error.status === 1 && error.stderr.includes('indisponible après 41 tentatives'))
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
