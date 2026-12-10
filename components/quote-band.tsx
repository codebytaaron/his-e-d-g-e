import { Reveal } from '@/components/reveal'

export function QuoteBand() {
  return (
    <section className="border-t border-border/70 bg-card">
      <Reveal className="mx-auto max-w-4xl px-5 py-14 text-center md:px-8 md:py-20">
        <p className="flex items-center gap-3 text-sm font-medium text-primary"><span className="h-px w-6 bg-primary/40" aria-hidden />Why it matters</p>
        <blockquote className="mt-5 text-balance font-serif text-2xl font-medium leading-snug tracking-tight text-foreground md:text-[2.1rem] md:leading-[1.25]">
          “No family should have to face a health scare feeling uninformed or alone. Awareness and
          honest conversation are the simplest, most powerful tools we have.”
        </blockquote>
        <p className="mt-5 text-sm font-medium text-muted-foreground">
          Kelly Cannizzo · Founder &amp; President, His E.D.G.E.
        </p>
      </Reveal>
    </section>
  )
}
