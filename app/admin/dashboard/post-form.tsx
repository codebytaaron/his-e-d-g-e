'use client'

import { useState } from 'react'

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
}

type Status =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'success'; message: string }
  | { state: 'error'; message: string }

export function PostForm() {
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [slugTouched, setSlugTouched] = useState(false)
  const [body, setBody] = useState('')
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  function handleTitleChange(value: string) {
    setTitle(value)
    if (!slugTouched) setSlug(slugify(value))
  }

  async function handlePublish() {
    setStatus({ state: 'submitting' })
    try {
      const res = await fetch('/api/admin/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, slug, body }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setStatus({ state: 'error', message: data?.error || 'Failed to publish.' })
        return
      }
      setStatus({
        state: 'success',
        message: 'Published — it will be live in a couple of minutes after the site redeploys.',
      })
      setTitle('')
      setSlug('')
      setSlugTouched(false)
      setBody('')
    } catch {
      setStatus({ state: 'error', message: 'Network error. Please try again.' })
    }
  }

  const submitting = status.state === 'submitting'

  return (
    <div className="flex flex-col gap-5">
      <div>
        <label htmlFor="title" className="text-sm font-medium text-foreground">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          maxLength={200}
          className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          placeholder="e.g. Understanding Early Detection"
        />
      </div>

      <div>
        <label htmlFor="slug" className="text-sm font-medium text-foreground">
          URL slug
        </label>
        <input
          id="slug"
          type="text"
          value={slug}
          onChange={(e) => {
            setSlug(slugify(e.target.value))
            setSlugTouched(true)
          }}
          className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 font-mono text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          placeholder="understanding-early-detection"
        />
        <p className="mt-1.5 text-xs text-muted-foreground">
          /blog/{slug || 'your-post-slug'}
        </p>
      </div>

      <div>
        <label htmlFor="body" className="text-sm font-medium text-foreground">
          Content (Markdown)
        </label>
        <textarea
          id="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={14}
          maxLength={50000}
          className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2.5 font-mono text-sm leading-relaxed text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          placeholder={'Write your post here. You can use:\n\n## Headings\n**bold** and *italic*\n- bullet lists\n[links](https://example.com)'}
        />
      </div>

      {status.state === 'error' && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {status.message}
        </p>
      )}
      {status.state === 'success' && (
        <p role="status" className="text-sm font-medium text-secondary-foreground">
          {status.message}
        </p>
      )}

      <div>
        <button
          type="button"
          onClick={handlePublish}
          disabled={submitting || !title.trim() || !body.trim()}
          className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md active:translate-y-0 disabled:pointer-events-none disabled:opacity-60"
        >
          {submitting ? 'Publishing…' : 'Publish'}
        </button>
      </div>
    </div>
  )
}
