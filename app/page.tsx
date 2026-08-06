import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Mission } from '@/components/mission'
import { Focus } from '@/components/focus'
import { Leadership } from '@/components/leadership'
import { GetInvolved } from '@/components/get-involved'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        <Hero />
        <Mission />
        <Focus />
        <Leadership />
        <GetInvolved />
      </main>
      <SiteFooter />
    </div>
  )
}
