import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import pkg from '../package.json' with { type: 'json' }

export function publication(tag, archive, existing) {
  if (tag !== 'v' + pkg.version || tag.includes('+') || archive.version !== pkg.version ||
      archive.name !== 'studysen-skills') throw new Error('Tag et paquet npm incompatibles')
  if (existing) {
    if (!archive.integrity || existing.dist?.integrity !== archive.integrity) {
      throw new Error('Cette version npm existe avec un contenu différent')
    }
    return null
  }
  return pkg.version.includes('-') ? 'next' : 'latest'
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [archive] = JSON.parse(execFileSync('npm', ['pack', '--json', '--ignore-scripts']))
  const url = 'https://registry.npmjs.org/studysen-skills/' + pkg.version
  const response = await fetch(url)
  if (!response.ok && response.status !== 404) throw new Error('Registre npm HTTP ' + response.status)
  const channel = publication(process.env.GITHUB_REF_NAME, archive, response.ok ? await response.json() : null)
  if (channel) {
    execFileSync('npm', ['publish', archive.filename, '--access', 'public', '--provenance',
      '--ignore-scripts', '--tag', channel], { stdio: 'inherit' })
  } else {
    console.log('Archive identique déjà publiée sur npm.')
  }
}
