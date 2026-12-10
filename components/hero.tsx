import { ArrowRight } from 'lucide-react'

import { Reveal } from '@/components/reveal'

const markers = [
  { label: 'New Jersey 501(c)(3) Nonprofit' },
  { label: 'Family-Centered Support' },
  { label: 'Community-Driven' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-3xl px-5 pb-12 pt-28 text-center md:px-8 md:pb-16 md:pt-36">
        <Reveal>
          <p className="text-sm font-medium text-muted-foreground">Educate · Guide · Empower</p>

          <h1 className="mt-5 text-balance font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Awareness today, <span className="text-primary">answers sooner.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg font-medium leading-relaxed text-foreground/90 sm:text-xl">
            We help adolescent boys, young men, and their families catch health concerns
            early through education, honest conversation, and community-based support,
            with a current focus on testicular cancer.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-semibold text-primary-foreground transition-all duration-200 hover:bg-primary/90 sm:w-auto"
            >
              Partner with us
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#mission"
              className="inline-flex w-full items-center justify-center rounded-full border border-border bg-card px-7 py-3 text-base font-semibold text-foreground transition-all duration-200 hover:bg-muted hover:shadow-md sm:w-auto"
            >
              Learn our mission
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 divide-x divide-border [&>li]:pl-3 [&>li:first-child]:pl-0">
            {markers.map((m) => (
              <li
                key={m.label}
                className="text-sm text-muted-foreground"
              >
                {m.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
