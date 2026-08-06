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
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[380px] bg-gradient-to-b from-secondary/50 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-3xl px-5 pb-16 pt-16 text-center md:px-8 md:pb-24 md:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
          Educate · Guide · Empower
        </span>

        <h1 className="mt-6 text-balance font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Awareness today, <span className="text-primary">answers sooner.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          His E.D.G.E. educates, guides, and empowers adolescent boys, young men, and their families
          through health awareness, honest conversation, and community-based support — with a
          current focus on testicular cancer.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
          >
            Partner with us
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#mission"
            className="inline-flex w-full items-center justify-center rounded-full border border-border bg-card px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-muted sm:w-auto"
          >
            Learn our mission
          </a>
        </div>

        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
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
      </div>
    </section>
  )
}
