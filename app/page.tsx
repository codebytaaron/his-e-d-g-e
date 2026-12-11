import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { WhoWeHelp } from '@/components/who-we-help'
import { Awareness } from '@/components/awareness'
import { Mission } from '@/components/mission'
import { Focus } from '@/components/focus'
import { QuoteBand } from '@/components/quote-band'
import { Leadership } from '@/components/leadership'
import { Resources } from '@/components/resources'
import { Faq } from '@/components/faq'
import { GetInvolved } from '@/components/get-involved'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        <p className="sr-only">
          His E.D.G.E. is a New Jersey 501(c)(3) nonprofit corporation dedicated to testicular cancer
          awareness, early detection, and men&apos;s health education for adolescent boys, young
          men, and their families. Our mission is to educate, guide, and empower young men to
          understand their health and catch warning signs early.
        </p>
        <Hero />
        <WhoWeHelp />
        <Mission />
        <Focus />
        <Awareness />
        <QuoteBand />
        <Leadership />
        <Resources />
        <Faq />
        <GetInvolved />
      </main>
      <SiteFooter />
    </div>
  )
}
