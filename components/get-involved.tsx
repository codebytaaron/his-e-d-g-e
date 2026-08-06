import { Mail } from 'lucide-react'

export function GetInvolved() {
  return (
    <section id="contact" className="scroll-mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-16">
          <div className="md:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
              Get Involved
            </p>
            <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Let&apos;s work together.
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
              We look forward to connecting with families, educators, coaches, healthcare
              professionals, community leaders, and fellow supporters who believe in this mission.
            </p>
          </div>

          <div className="md:col-span-4">
            <a
              href="mailto:hisedgenj@gmail.com"
              className="inline-flex items-center gap-3 rounded-full bg-primary-foreground px-6 py-3.5 text-base font-semibold text-primary transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              hisedgenj@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
