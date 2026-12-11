import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'

import { PageHero } from '@/components/page-hero'
import { Block, Subpage } from '@/components/subpage'

const description =
  'Trusted resources for young men and families, whether you are learning the warning signs or navigating a cancer diagnosis, including Soothe Note, Teen Cancer America, and Stupid Cancer.'

export const metadata: Metadata = {
  title: 'Resources',
  description,
  alternates: { canonical: '/resources' },
  openGraph: { title: 'Resources | His E.D.G.E.', description, url: '/resources' },
}

const diagnosed = [
  {
    name: 'Soothe Note',
    href: 'https://www.soothenote.com',
    domain: 'soothenote.com',
    body: 'A calm, simple companion app for tracking symptoms, appointments, and care notes through a cancer diagnosis.',
  },
  {
    name: 'Teen Cancer America',
    href: 'https://teencanceramerica.org',
    domain: 'teencanceramerica.org',
    body: 'Programs and resources built specifically for teens and young adults navigating a cancer diagnosis.',
  },
  {
    name: 'Stupid Cancer',
    href: 'https://stupidcancer.org',
    domain: 'stupidcancer.org',
    body: 'Community, support, and advocacy for the adolescent and young adult cancer community.',
  },
]

export default function Page() {
  return (
    <Subpage>
      <PageHero
        eyebrow="Resources"
        title="Support for wherever you are in this journey."
        intro="Whether you’re still learning the warning signs or navigating a diagnosis, you shouldn’t have to figure it out alone."
        path="/resources"
      />

      <Block label="After a diagnosis">
        <ul className="divide-y divide-border border-y border-border">
          {diagnosed.map((r) => (
            <li key={r.name}>
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6"
              >
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
                    {r.name}
                  </h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{r.body}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm text-muted-foreground group-hover:text-primary">
                  {r.domain}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Block>

      <Block label="Before a diagnosis" className="border-t border-border/70">
        <div className="rounded-2xl border border-dashed border-border p-6">
          <p className="font-medium text-foreground">Coming soon</p>
          <p className="mt-1.5 leading-relaxed text-muted-foreground">
            We&apos;re carefully compiling trusted education and early-awareness resources for
            young men and families who don&apos;t yet have a diagnosis. Reach out at{' '}
            <a href="mailto:hisedgenj@gmail.com" className="font-medium text-primary hover:underline">
              hisedgenj@gmail.com
            </a>{' '}
            if you&apos;d like to be notified when this list goes live.
          </p>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          For medical information about testicular cancer, see the{' '}
          <a
            href="https://www.cancer.gov/types/testicular"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            National Cancer Institute
          </a>
          .
        </p>
      </Block>
    </Subpage>
  )
}
