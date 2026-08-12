import { Eye, MessageCircle, ShieldCheck } from 'lucide-react'

import { Reveal } from '@/components/reveal'

const items = [
  {
    icon: Eye,
    title: 'Early awareness',
    body: 'Helping young men and families understand the importance of early awareness and detection.',
  },
  {
    icon: ShieldCheck,
    title: 'Self-advocacy',
    body: 'Building the confidence young men need to speak up for their own health.',
  },
  {
    icon: MessageCircle,
    title: 'Open communication',
    body: 'Advocating for honest, ongoing conversations around boys’ health.',
  },
]

export function Focus() {
  return (
    <section id="focus" className="scroll-mt-20 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Our Focus</p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
            Our current focus is testicular cancer awareness.
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Testicular cancer is the most common cancer in young men aged 15 to 35 — and when caught
            early, it is highly treatable. We focus on the awareness and conversations that help
            families catch it sooner.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 80} className="bg-card">
              <div className="h-full p-6 transition-colors duration-200 hover:bg-secondary/30">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" aria-hidden />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
