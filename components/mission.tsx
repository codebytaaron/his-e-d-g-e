import { Reveal } from '@/components/reveal'

const pillars = [
  {
    letter: 'ED',
    title: 'Educate',
    body: 'We share clear, honest health information so young men and their families know the warning signs and understand what to watch for.',
  },
  {
    letter: 'G',
    title: 'Guide',
    body: 'We help open up the conversations around boys’ health that can be hard to start — with families, coaches, and communities.',
  },
  {
    letter: 'E',
    title: 'Empower',
    body: 'We build the confidence young men need to speak up, ask questions, and advocate for their own care.',
  },
]

export function Mission() {
  return (
    <section id="mission" className="scroll-mt-20 border-t border-border/70 bg-card">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <Reveal className="grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Our Mission
            </p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
              Early awareness and detection can make a huge difference.
            </h2>
          </div>

          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground md:col-span-7">
            <p>
              His E.D.G.E. is a New Jersey nonprofit created to educate, guide, and empower
              adolescent boys and their families through health awareness, meaningful
              conversations, and community-based support.
            </p>
            <p>
              Through education, outreach, and support initiatives, our hope is to help families
              feel more informed, supported, and less alone should a health concern arise. This
              mission is deeply personal and built from a place of compassion and connection.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
                <div
                  className={`inline-flex h-11 min-w-11 items-center justify-center rounded-xl bg-primary/10 px-2 font-serif font-semibold text-primary ${
                    p.letter.length > 1 ? 'text-base' : 'text-xl'
                  }`}
                >
                  {p.letter}
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
