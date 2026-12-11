import { ArrowUpRight, Mail } from 'lucide-react'

import { Reveal } from '@/components/reveal'

export function GetInvolved() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-12 md:px-8 md:py-16">
      <Reveal className="mx-auto max-w-6xl">
        <div className="grid items-center gap-6 rounded-3xl bg-primary px-6 py-8 text-primary-foreground md:grid-cols-[1fr_auto] md:gap-10 md:px-10 md:py-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/70">
              Get involved
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight md:text-3xl">
              Let&apos;s work together.
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-primary-foreground/85">
              We look forward to connecting with families, educators, coaches, healthcare
              professionals, community leaders, and fellow supporters who believe in this mission.
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-foreground/70">
              Stay up-to-date by following us on our official Facebook page for news and updates on
              our latest initiatives, events, and community impact.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 md:flex-col md:items-stretch">
            <a
              href="mailto:hisedgenj@gmail.com"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-foreground px-5 py-2.5 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" aria-hidden />
              Email us
            </a>
            <a
              href="https://facebook.com/61581796996285"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/35 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-primary-foreground/10"
            >
              Follow on Facebook
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
