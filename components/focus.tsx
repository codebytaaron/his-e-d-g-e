const items = [
  {
    step: '01',
    title: 'Early awareness',
    body: 'Helping young men and families understand the importance of early awareness.',
  },
  {
    step: '02',
    title: 'Self-advocacy',
    body: 'Bringing confidence to self-advocacy.',
  },
  {
    step: '03',
    title: 'Open communication',
    body: 'Advocating for open communication around boys’ health.',
  },
]

export function Focus() {
  return (
    <section id="focus" className="scroll-mt-20 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Our Focus</p>
        <h2 className="mt-4 max-w-3xl text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
          Our current focus is testicular cancer awareness.
        </h2>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {items.map((item) => (
            <div key={item.step} className="bg-card p-8">
              <span className="font-serif text-sm font-semibold text-primary">{item.step}</span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
