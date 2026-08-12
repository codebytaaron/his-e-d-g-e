import { ArrowRight, HeartHandshake, ShieldCheck, Users } from 'lucide-react'

import { Reveal } from '@/components/reveal'

const markers = [
  { icon: ShieldCheck, label: 'NJ Nonprofit Corporation' },
  { icon: HeartHandshake, label: 'Family-Centered Support' },
  { icon: Users, label: 'Community-Driven' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[380px] bg-gradient-to-b from-secondary/50 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-3xl px-5 pb-12 pt-12 text-center md:px-8 md:pb-16 md:pt-16">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
            Educate · Guide · Empower
          </span>

          <h1 className="mt-5 text-balance font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Awareness today, <span className="text-primary">answers sooner.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg font-medium leading-relaxed text-foreground/90 sm:text-xl">
            We help adolescent boys, young men, and their families catch health concerns
            early — through education, honest conversation, and community-based support,
            with a current focus on testicular cancer.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 active:translate-y-0 sm:w-auto"
            >
              Partner with us
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#mission"
              className="inline-flex w-full items-center justify-center rounded-full border border-border bg-card px-7 py-3 text-base font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted hover:shadow-md active:translate-y-0 sm:w-auto"
            >
              Learn our mission
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {markers.map((m) => (
              <li
                key={m.label}
                className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
              >
                <m.icon className="h-4 w-4 text-primary" aria-hidden />
                {m.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
