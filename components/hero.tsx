import Image from 'next/image'
import { ArrowRight, HeartHandshake, ShieldCheck, Users } from 'lucide-react'

const markers = [
  { icon: ShieldCheck, label: 'NJ Nonprofit Corporation' },
  { icon: HeartHandshake, label: 'Family-Centered Support' },
  { icon: Users, label: 'Community-Driven' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-secondary/50 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
              Educate · Guide · Empower
            </span>

            <h1 className="mt-6 text-balance font-serif text-[2.75rem] font-semibold leading-[1.04] tracking-tight text-foreground md:text-6xl lg:text-[4rem]">
              Awareness today,
              <br />
              <span className="text-primary">answers sooner.</span>
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              His E.D.G.E. educates, guides, and empowers adolescent boys, young men, and their
              families through health awareness, honest conversation, and community-based support —
              with a current focus on testicular cancer.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Partner with us
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#mission"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Learn our mission
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {markers.map((m) => (
                <li key={m.label} className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <m.icon className="h-4 w-4 text-primary" aria-hidden />
                  {m.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              <div className="absolute -inset-3 -z-10 rounded-[1.75rem] bg-secondary/60" aria-hidden />
              <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
                <Image
                  src="/conversation.png"
                  alt="A father and his teenage son sitting together outdoors, having an open conversation"
                  width={900}
                  height={760}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
