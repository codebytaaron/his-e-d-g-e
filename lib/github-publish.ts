// Server-only helper that commits a new post file straight to this repo's
// main branch via the GitHub REST API. This is the only external service
// call the app makes.

type PublishResult =
  | { ok: true; commitUrl: string }
  | { ok: false; error: string }

function getConfig() {
  const token = process.env.GITHUB_TOKEN
  const owner = process.env.GITHUB_REPO_OWNER || 'codebytaaron'
  const repo = process.env.GITHUB_REPO_NAME || 'his-e-d-g-e'
  return { token, owner, repo }
}

export async function publishPostFile(
  filename: string,
  fileContents: string,
  commitMessage: string,
): Promise<PublishResult> {
  const { token, owner, repo } = getConfig()

  if (!token) {
    return {
      ok: false,
      error:
        'GitHub publishing isn’t configured yet: the GITHUB_TOKEN environment variable is missing. Add a GitHub personal access token with repo write access in your Vercel project settings, then try again.',
    }
  }

  const filePath = `content/posts/${filename}`
  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`

  try {
    const res = await fetch(apiUrl, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      body: JSON.stringify({
        message: commitMessage,
        content: Buffer.from(fileContents, 'utf8').toString('base64'),
        branch: 'main',
      }),
    })

    if (!res.ok) {
      let detail = ''
      try {
        const body = await res.json()
        detail = body?.message ? `: ${body.message}` : ''
      } catch {
        // ignore parse failures, fall back to status text
      }
      if (res.status === 401 || res.status === 403) {
        return {
          ok: false,
          error: `GitHub rejected the request (invalid or insufficient GITHUB_TOKEN permissions)${detail}.`,
        }
      }
      if (res.status === 422) {
        return {
          ok: false,
          error: `GitHub rejected the request${detail || ' (a file with this slug may already exist)'}.`,
        }
      }
      return { ok: false, error: `GitHub API error (${res.status})${detail}.` }
    }

    const json = await res.json()
    const commitUrl: string = json?.commit?.html_url || `https://github.com/${owner}/${repo}`
    return { ok: true, commitUrl }
  } catch (err) {
    return {
      ok: false,
      error: `Could not reach GitHub: ${err instanceof Error ? err.message : 'unknown error'}.`,
    }
  }
}
