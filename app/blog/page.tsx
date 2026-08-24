import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { getPostSummaries } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Updates, stories, and health awareness resources from His E.D.G.E.',
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return iso
  }
}

export default function BlogIndexPage() {
  const posts = getPostSummaries()

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Blog</p>
          <h1 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
            Updates from His E.D.G.E.
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Stories, updates, and health awareness resources from our team.
          </p>

          {posts.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-border bg-card/60 p-10 text-center">
              <p className="text-base font-medium text-foreground">No posts yet — check back soon.</p>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                We&apos;re just getting started. New updates will show up here as soon as
                they&apos;re published.
              </p>
            </div>
          ) : (
            <div className="mt-10 flex flex-col gap-4">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col gap-1.5 rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {formatDate(post.date)}
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
                    {post.title}
                  </h2>
                  <p className="text-pretty leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
