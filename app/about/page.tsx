import type { Metadata } from 'next'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { Mission } from '@/components/mission'
import { WhoWeHelp } from '@/components/who-we-help'
import { QuoteBand } from '@/components/quote-band'
import { Leadership } from '@/components/leadership'
import { GetInvolved } from '@/components/get-involved'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'His E.D.G.E. is a New Jersey 501(c)(3) nonprofit founded by Kelly Cannizzo to educate, guide, and empower adolescent boys, young men, and their families through health awareness.',
  alternates: { canonical: '/about' },
  openGraph: { title: 'About Us | His E.D.G.E.', description: 'His E.D.G.E. is a New Jersey 501(c)(3) nonprofit founded by Kelly Cannizzo to educate, guide, and empower adolescent boys, young men, and their families through health awareness.', url: '/about' },
}

export default function Page() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        <PageHero eyebrow="About" title="A personal mission, built on compassion and connection." intro="His E.D.G.E. is a New Jersey 501(c)(3) nonprofit that helps young men and their families feel informed, supported, and less alone." path="/about" />
        <Mission />
        <WhoWeHelp />
        <QuoteBand />
        <Leadership />
        <GetInvolved />
      </main>
      <SiteFooter />
    </div>
  )
}
