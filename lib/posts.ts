import fs from 'node:fs'
import path from 'node:path'

export const POSTS_DIR = path.join(process.cwd(), 'content', 'posts')

export type Post = {
  slug: string
  title: string
  date: string // ISO date string
  body: string // raw markdown
}

export type PostSummary = Pick<Post, 'slug' | 'title' | 'date'> & { excerpt: string }

/** Very small frontmatter parser: `---\nkey: value\n---\nbody` — no YAML dependency needed for our flat string fields. */
function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {}, body: raw }

  const [, frontmatterBlock, body] = match
  const data: Record<string, string> = {}

  for (const line of frontmatterBlock.split(/\r?\n/)) {
    const lineMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (!lineMatch) continue
    const [, key, rawValue] = lineMatch
    let value = rawValue.trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    data[key] = value
  }

  return { data, body: body ?? '' }
}

function readPostFile(filename: string): Post | null {
  try {
    const raw = fs.readFileSync(path.join(POSTS_DIR, filename), 'utf8')
    const { data, body } = parseFrontmatter(raw)
    if (!data.title || !data.slug || !data.date) return null
    return {
      slug: data.slug,
      title: data.title,
      date: data.date,
      body: body.trim(),
    }
  } catch {
    return null
  }
}

/** Reads and parses all posts from content/posts/, sorted newest-first. */
export function getAllPosts(): Post[] {
  let filenames: string[] = []
  try {
    filenames = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'))
  } catch {
    return []
  }

  const posts = filenames
    .map(readPostFile)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return posts
}

export function getPostBySlug(slug: string): Post | null {
  return getAllPosts().find((p) => p.slug === slug) ?? null
}

function stripMarkdown(md: string): string {
  return md
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_`>#-]/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

export function getPostSummaries(): PostSummary[] {
  return getAllPosts().map((p) => {
    const plain = stripMarkdown(p.body)
    const excerpt = plain.length > 180 ? `${plain.slice(0, 180).trimEnd()}…` : plain
    return { slug: p.slug, title: p.title, date: p.date, excerpt }
  })
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
}
