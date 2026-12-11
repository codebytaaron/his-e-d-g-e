import type { Metadata } from 'next'

import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { Focus } from '@/components/focus'
import { Awareness } from '@/components/awareness'
import { Resources } from '@/components/resources'
import { GetInvolved } from '@/components/get-involved'

export const metadata: Metadata = {
  title: 'Testicular Cancer Awareness',
  description: 'Testicular cancer is the most common cancer in young men aged 15 to 35, and highly treatable when caught early. Learn why awareness and early detection matter.',
  alternates: { canonical: '/testicular-cancer-awareness' },
  openGraph: { title: 'Testicular Cancer Awareness | His E.D.G.E.', description: 'Testicular cancer is the most common cancer in young men aged 15 to 35, and highly treatable when caught early. Learn why awareness and early detection matter.', url: '/testicular-cancer-awareness' },
}

export default function Page() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        <PageHero eyebrow="Testicular Cancer Awareness" title="Awareness today, answers sooner." intro="Testicular cancer is the most common cancer in young men aged 15 to 35, and when caught early, it is highly treatable." path="/testicular-cancer-awareness" />
        <Focus />
        <Awareness />
        <Resources />
        <GetInvolved />
      </main>
      <SiteFooter />
    </div>
  )
}
