import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

export async function publish(tag, sha, request) {
  const ref = encodeURIComponent(tag)
  const commit = await request('/commits/' + ref)
  if (commit.sha !== sha) throw new Error('Le tag ne pointe plus sur le commit validé')
  const existing = await request('/releases/tags/' + ref, undefined, true)
  if (existing) {
    if (existing.draft || existing.tag_name !== tag) throw new Error('Release en conflit')
    return existing
  }
  return request('/releases', {
    tag_name: tag,
    target_commitish: sha,
    generate_release_notes: true,
    prerelease: tag.split('+')[0].includes('-'),
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { GITHUB_API_URL, GITHUB_REPOSITORY, GITHUB_REF_NAME, GITHUB_TOKEN } = process.env
  const sha = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
  const release = await publish(GITHUB_REF_NAME, sha, async (path, body, allowMissing) => {
    const response = await fetch(GITHUB_API_URL + '/repos/' + GITHUB_REPOSITORY + path, {
      method: body ? 'POST' : 'GET',
      headers: { Authorization: 'Bearer ' + GITHUB_TOKEN, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (allowMissing && response.status === 404) return null
    if (!response.ok) throw new Error(path + ' HTTP ' + response.status)
    return response.json()
  })
  console.log(release.html_url)
}
