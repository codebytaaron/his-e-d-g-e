import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_SESSION_COOKIE, verifySessionToken } from '@/lib/admin-auth'
import { publishPostFile } from '@/lib/github-publish'
import { slugify } from '@/lib/posts'

export const runtime = 'nodejs'

const MAX_TITLE_LENGTH = 200
const MAX_BODY_LENGTH = 50_000

function escapeYamlString(value: string): string {
  // Frontmatter values are wrapped in double quotes; escape backslashes and quotes.
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value
  const authed = await verifySessionToken(token)
  if (!authed) {
    return NextResponse.json({ error: 'Not authenticated.' }, { status: 401 })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const { title, slug: providedSlug, body } = (payload ?? {}) as Record<string, unknown>

  if (typeof title !== 'string' || title.trim().length === 0) {
    return NextResponse.json({ error: 'Title is required.' }, { status: 400 })
  }
  if (title.length > MAX_TITLE_LENGTH) {
    return NextResponse.json(
      { error: `Title must be ${MAX_TITLE_LENGTH} characters or fewer.` },
      { status: 400 },
    )
  }
  if (typeof body !== 'string' || body.trim().length === 0) {
    return NextResponse.json({ error: 'Post content is required.' }, { status: 400 })
  }
  if (body.length > MAX_BODY_LENGTH) {
    return NextResponse.json(
      { error: `Post content must be ${MAX_BODY_LENGTH} characters or fewer.` },
      { status: 400 },
    )
  }

  const slug = slugify(typeof providedSlug === 'string' && providedSlug ? providedSlug : title)
  if (!slug) {
    return NextResponse.json({ error: 'Could not generate a valid slug from the title.' }, {
      status: 400,
    })
  }

  const date = new Date().toISOString()
  const frontmatter = [
    '---',
    `title: "${escapeYamlString(title.trim())}"`,
    `slug: "${slug}"`,
    `date: "${date}"`,
    '---',
    '',
    body.trim(),
    '',
  ].join('\n')

  const filename = `${slug}.md`
  const result = await publishPostFile(filename, frontmatter, `Publish blog post: ${title.trim()}`)

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 502 })
  }

  return NextResponse.json({ ok: true, slug, commitUrl: result.commitUrl })
}
