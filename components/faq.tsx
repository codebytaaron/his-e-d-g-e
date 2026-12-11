import { Reveal } from '@/components/reveal'

export const faqs = [
  {
    q: 'What is His E.D.G.E.?',
    a: 'His E.D.G.E. is a New Jersey 501(c)(3) nonprofit, based in Matawan, NJ. We educate, guide, and empower adolescent boys, young men, and their families through health awareness, meaningful conversations, and community-based support.',
  },
  {
    q: 'Who do you serve?',
    a: 'Adolescent boys, young men, and the families who support them. We also work alongside educators, coaches, healthcare professionals, and community leaders who share our mission.',
  },
  {
    q: 'Why focus on testicular cancer?',
    a: 'Testicular cancer is the most common cancer in young men aged 15 to 35, and when caught early, it is highly treatable. Awareness and honest conversation help families catch it sooner.',
  },
  {
    q: 'What does E.D.G.E. stand for?',
    a: 'Our pillars are Educate, Guide, and Empower. "ED" stands for Educate, "G" for Guide, and "E" for Empower.',
  },
  {
    q: 'Do you provide medical care or diagnosis?',
    a: 'No. His E.D.G.E. is an education and awareness nonprofit. If you notice a change or have a health concern, please talk to a doctor or healthcare provider.',
  },
  {
    q: 'Where can I find support after a diagnosis?',
    a: 'Our Resources section links to trusted organizations for people navigating a diagnosis, including Soothe Note, Teen Cancer America, and Stupid Cancer.',
  },
  {
    q: 'How can I get involved?',
    a: 'Email us at hisedgenj@gmail.com and follow our official Facebook page for news on our initiatives, events, and community impact.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export function Faq({ schema = false }: { schema?: boolean }) {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-border/70 bg-card">
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-12 md:gap-14 md:px-8 md:py-16">
        <Reveal className="md:col-span-4">
          <p className="flex items-center gap-3 text-sm font-medium text-primary">
            <span className="h-px w-6 bg-primary/40" aria-hidden />
            FAQ
          </p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
            Common questions.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Still wondering something? Reach us at{' '}
            <a href="mailto:hisedgenj@gmail.com" className="font-medium text-primary hover:underline">
              hisedgenj@gmail.com
            </a>
            .
          </p>
        </Reveal>

        <Reveal delay={80} className="md:col-span-8">
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-lg font-semibold text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="text-2xl font-light leading-none text-muted-foreground transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
