const pillars = [
  {
    letter: 'E',
    title: 'Educate',
    body: 'Health awareness and education for adolescent and young adult males and their families.',
  },
  {
    letter: 'D',
    title: 'Discuss',
    body: 'Open, honest conversations that break the stigma around young men’s health.',
  },
  {
    letter: 'G',
    title: 'Guide',
    body: 'Meaningful support and direction for boys and the families who care for them.',
  },
  {
    letter: 'E',
    title: 'Empower',
    body: 'Confidence in self-advocacy for young men and the families who support them.',
  },
]

export function Mission() {
  return (
    <section id="mission" className="scroll-mt-20 border-t border-border/70 bg-card">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Our Mission
            </p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
              Early awareness and detection can make a huge difference.
            </h2>
          </div>

          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground md:col-span-7">
            <p>
              His E.D.G.E. is a nonprofit foundation created to educate, guide, and empower
              adolescent boys and their families through health awareness, meaningful
              conversations, and community-based support.
            </p>
            <p>
              Through education, outreach, and support initiatives, our hope is to help families
              feel more informed, supported, and less alone should a health concern arise. This
              mission is deeply personal and built from a place of compassion and connection.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-border bg-background p-7 transition-colors hover:border-primary/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 font-serif text-2xl font-semibold text-primary">
                {p.letter}
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
