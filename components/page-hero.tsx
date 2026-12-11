import Link from 'next/link'

const siteUrl = 'https://www.hisedge.org'

type Props = { eyebrow: string; title: string; intro: string; path: string }

export function PageHero({ eyebrow, title, intro, path }: Props) {
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: eyebrow, item: `${siteUrl}${path}` },
    ],
  }
  return (
    <section className="border-b border-border/70">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <div className="mx-auto max-w-3xl px-5 pb-12 pt-28 text-center md:px-8 md:pb-14 md:pt-36">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
          <span className="mx-2" aria-hidden>/</span>
          <span className="text-foreground">{eyebrow}</span>
        </nav>
        <h1 className="mt-5 text-balance font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>
      </div>
    </section>
  )
}
