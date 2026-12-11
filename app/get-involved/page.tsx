import type { Metadata } from 'next'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { WhoWeHelp } from '@/components/who-we-help'
import { GetInvolved } from '@/components/get-involved'

export const metadata: Metadata = {
  title: 'Get Involved',
  description: 'Partner with His E.D.G.E. Families, educators, coaches, healthcare professionals, and community leaders can connect with us to support testicular cancer awareness in New Jersey.',
  alternates: { canonical: '/get-involved' },
  openGraph: { title: 'Get Involved | His E.D.G.E.', description: 'Partner with His E.D.G.E. Families, educators, coaches, healthcare professionals, and community leaders can connect with us to support testicular cancer awareness in New Jersey.', url: '/get-involved' },
}

export default function Page() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        <PageHero eyebrow="Get Involved" title="Let’s work together." intro="We look forward to connecting with families, educators, coaches, healthcare professionals, and community leaders who believe in this mission." path="/get-involved" />
        <GetInvolved />
        <WhoWeHelp />
      </main>
      <SiteFooter />
    </div>
  )
}
