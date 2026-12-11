import type { Metadata } from 'next'

import { faqs } from '@/components/faq'
import { PageHero } from '@/components/page-hero'
import { Subpage } from '@/components/subpage'

const description =
  'Answers to common questions about His E.D.G.E., a New Jersey 501(c)(3) nonprofit focused on testicular cancer awareness for young men and their families.'

export const metadata: Metadata = {
  title: 'FAQ',
  description,
  alternates: { canonical: '/faq' },
  openGraph: { title: 'FAQ | His E.D.G.E.', description, url: '/faq' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function Page() {
  return (
    <Subpage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions."
        intro="Who we are, who we serve, and how to get involved with His E.D.G.E."
        path="/faq"
      />

      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-10 md:grid-cols-[220px_1fr] md:gap-14 md:px-8 md:py-14">
        <nav aria-label="Questions" className="hidden md:block">
          <ul className="sticky top-28 space-y-2 text-sm">
            {faqs.map((f, i) => (
              <li key={f.q}>
                <a href={`#q${i + 1}`} className="text-muted-foreground transition-colors hover:text-primary">
                  {f.q}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="divide-y divide-border">
          {faqs.map((f, i) => (
            <article key={f.q} id={`q${i + 1}`} className="scroll-mt-28 py-6 first:pt-0">
              <h2 className="font-serif text-xl font-semibold text-foreground">{f.q}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{f.a}</p>
            </article>
          ))}
        </div>
      </section>
    </Subpage>
  )
}
