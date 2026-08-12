import { ArrowUpRight, HeartHandshake, Sparkles } from 'lucide-react'

import { Reveal } from '@/components/reveal'

const diagnosedResources = [
  {
    name: 'Soothe Note',
    href: 'https://www.soothenote.com',
    body: 'A calm, simple companion app for tracking symptoms, appointments, and care notes through a cancer diagnosis.',
  },
  {
    name: 'Teen Cancer America',
    href: 'https://teencanceramerica.org',
    body: 'Programs and resources built specifically for teens and young adults navigating a cancer diagnosis.',
  },
  {
    name: 'Stupid Cancer',
    href: 'https://stupidcancer.org',
    body: 'Community, support, and advocacy for the adolescent and young adult cancer community.',
  },
]

export function Resources() {
  return (
    <section id="resources" className="scroll-mt-20 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Resources
          </p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
            Support for wherever you are in this journey.
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Whether you&apos;re still learning the warning signs or navigating a diagnosis, you
            shouldn&apos;t have to figure it out alone. Here&apos;s where we&apos;re starting.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-8">
          {/* For the Undiagnosed */}
          <Reveal>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" aria-hidden />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                For the Undiagnosed
              </h3>
            </div>

            <div className="mt-5 rounded-2xl border border-dashed border-border bg-card/60 p-6 text-center transition-colors duration-200 hover:border-primary/40">
              <p className="text-base font-medium text-foreground">Coming soon</p>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                We&apos;re carefully compiling trusted education and early-awareness resources for
                young men and families who don&apos;t yet have a diagnosis. Check back soon, or
                reach out if you&apos;d like to be notified when this list goes live.
              </p>
            </div>
          </Reveal>

          {/* For the Diagnosed */}
          <Reveal delay={80}>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <HeartHandshake className="h-5 w-5 text-primary" aria-hidden />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                For the Diagnosed
              </h3>
            </div>

            <div className="mt-5 flex flex-col gap-3">
              {diagnosedResources.map((r) => (
                <a
                  key={r.name}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-foreground">{r.name}</h4>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">{r.body}</p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden
                  />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
