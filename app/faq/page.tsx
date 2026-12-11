import type { Metadata } from 'next'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { Faq } from '@/components/faq'
import { GetInvolved } from '@/components/get-involved'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers to common questions about His E.D.G.E., a New Jersey 501(c)(3) nonprofit focused on testicular cancer awareness for young men and their families.',
  alternates: { canonical: '/faq' },
  openGraph: { title: 'FAQ | His E.D.G.E.', description: 'Answers to common questions about His E.D.G.E., a New Jersey 501(c)(3) nonprofit focused on testicular cancer awareness for young men and their families.', url: '/faq' },
}

export default function Page() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        <PageHero eyebrow="FAQ" title="Frequently asked questions." intro="Who we are, who we serve, and how to get involved with His E.D.G.E." path="/faq" />
        <Faq schema />
        <GetInvolved />
      </main>
      <SiteFooter />
    </div>
  )
}
