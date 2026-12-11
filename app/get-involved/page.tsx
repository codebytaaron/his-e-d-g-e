import type { Metadata } from 'next'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'

import { PageHero } from '@/components/page-hero'
import { Block, Subpage } from '@/components/subpage'

const description =
  'Partner with His E.D.G.E. Families, educators, coaches, healthcare professionals, and community leaders can connect with us to support testicular cancer awareness in New Jersey.'

export const metadata: Metadata = {
  title: 'Get Involved',
  description,
  alternates: { canonical: '/get-involved' },
  openGraph: { title: 'Get Involved | His E.D.G.E.', description, url: '/get-involved' },
}

const who = [
  'Families',
  'Educators',
  'Coaches',
  'Healthcare professionals',
  'Community leaders',
  'Fellow supporters',
]

export default function Page() {
  return (
    <Subpage cta={false}>
      <PageHero
        eyebrow="Get Involved"
        title="Let’s work together."
        intro="We look forward to connecting with families, educators, coaches, healthcare professionals, community leaders, and fellow supporters who believe in this mission."
        path="/get-involved"
      />

      <Block label="Who we work with">
        <ul className="flex flex-wrap gap-2">
          {who.map((w) => (
            <li key={w} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground">
              {w}
            </li>
          ))}
        </ul>
      </Block>

      <Block label="Contact" className="border-t border-border/70">
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="mailto:hisedgenj@gmail.com"
            className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
          >
            <Mail className="h-5 w-5 text-primary" aria-hidden />
            <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">Email us</h3>
            <p className="mt-1 text-muted-foreground group-hover:text-primary">hisedgenj@gmail.com</p>
          </a>
          <a
            href="https://facebook.com/61581796996285"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
          >
            <ArrowUpRight className="h-5 w-5 text-primary" aria-hidden />
            <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">Follow us on Facebook</h3>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              Stay up-to-date by following us on our official Facebook page for news and updates on
              our latest initiatives, events, and community impact.
            </p>
          </a>
        </div>
        <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" aria-hidden />
          Matawan, New Jersey · 501(c)(3) nonprofit
        </p>
      </Block>
    </Subpage>
  )
}
