import { ArrowUpRight, Mail } from 'lucide-react'

import { Reveal } from '@/components/reveal'

export function GetInvolved() {
  return (
    <section id="contact" className="scroll-mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <Reveal className="grid gap-8 md:grid-cols-12 md:items-end md:gap-14">
          <div className="md:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
              Get Involved
            </p>
            <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Let&apos;s work together.
            </h2>
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
              We look forward to connecting with families, educators, coaches, healthcare
              professionals, community leaders, and fellow supporters who believe in this mission.
            </p>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/85">
              Stay up-to-date by following us on our official Facebook page for news and updates on
              our latest initiatives, events, and community impact.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 md:col-span-4">
            <a
              href="mailto:hisedgenj@gmail.com"
              className="inline-flex items-center gap-3 rounded-full bg-primary-foreground px-6 py-3.5 text-base font-semibold text-primary transition-all duration-200 hover:opacity-90 hover:shadow-lg"
            >
              <Mail className="h-4 w-4" />
              hisedgenj@gmail.com
            </a>
            <a
              href="https://facebook.com/61581796996285"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-primary-foreground/40 px-6 py-3.5 text-base font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary-foreground/10"
            >
              Follow us on Facebook
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
