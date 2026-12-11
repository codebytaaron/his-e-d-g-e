import type { Metadata } from 'next'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { Resources } from '@/components/resources'
import { Awareness } from '@/components/awareness'
import { GetInvolved } from '@/components/get-involved'

export const metadata: Metadata = {
  title: 'Resources',
  description: 'Trusted resources for young men and families, whether you are learning the warning signs or navigating a cancer diagnosis, including Soothe Note, Teen Cancer America, and Stupid Cancer.',
  alternates: { canonical: '/resources' },
  openGraph: { title: 'Resources | His E.D.G.E.', description: 'Trusted resources for young men and families, whether you are learning the warning signs or navigating a cancer diagnosis, including Soothe Note, Teen Cancer America, and Stupid Cancer.', url: '/resources' },
}

export default function Page() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        <PageHero eyebrow="Resources" title="Support for wherever you are in this journey." intro="Trusted organizations and tools for young men and families, before and after a diagnosis." path="/resources" />
        <Resources />
        <Awareness />
        <GetInvolved />
      </main>
      <SiteFooter />
    </div>
  )
}
