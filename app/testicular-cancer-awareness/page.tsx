import type { Metadata } from 'next'
import Image from 'next/image'

import { PageHero } from '@/components/page-hero'
import { photos } from '@/components/photos'
import { Block, Subpage } from '@/components/subpage'

const description =
  'Testicular cancer is the most common cancer in young men aged 15 to 35, and highly treatable when caught early. Learn why awareness and early detection matter.'

export const metadata: Metadata = {
  title: 'Testicular Cancer Awareness',
  description,
  alternates: { canonical: '/testicular-cancer-awareness' },
  openGraph: { title: 'Testicular Cancer Awareness | His E.D.G.E.', description, url: '/testicular-cancer-awareness' },
}

const stats = [
  { big: '15–35', small: 'The age range where testicular cancer is the most common cancer in young men' },
  { big: 'Early', small: 'When caught early, testicular cancer is highly treatable' },
]

const habits = [
  { title: 'Know what’s normal for you', body: 'Awareness starts with knowing your own body, so a change is easier to notice.' },
  { title: 'Notice changes early', body: 'A lump, swelling, heaviness, or ache is worth paying attention to, even if it doesn’t hurt.' },
  { title: 'Talk to a doctor', body: 'If something feels different, tell a parent or trusted adult and see a doctor. Early answers matter.' },
]

const approach = [
  { title: 'Early awareness', body: 'Helping young men and families understand the importance of early awareness and detection.' },
  { title: 'Self-advocacy', body: 'Building the confidence young men need to speak up for their own health.' },
  { title: 'Open communication', body: 'Advocating for honest, ongoing conversations around boys’ health.' },
]

export default function Page() {
  return (
    <Subpage>
      <PageHero
        eyebrow="Testicular Cancer Awareness"
        title="Awareness today, answers sooner."
        intro="Our current focus is testicular cancer: the awareness and conversations that help families catch it sooner."
        path="/testicular-cancer-awareness"
      />

      <section className="mx-auto max-w-5xl px-5 pt-10 md:px-8 md:pt-14">
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((s) => (
            <div key={s.big} className="rounded-2xl border border-border bg-card p-6">
              <p className="font-serif text-4xl font-semibold tracking-tight text-primary">{s.big}</p>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.small}</p>
            </div>
          ))}
        </div>
      </section>

      <Block label="Three habits">
        <div className="grid gap-8 lg:grid-cols-[1fr_280px] lg:gap-10">
          <ol className="space-y-6">
            {habits.map((h, i) => (
              <li key={h.title} className="flex gap-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">{h.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{h.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
            <Image src={photos.checkup.src} alt={photos.checkup.alt} fill sizes="280px" className="object-cover" />
          </div>
        </div>
      </Block>

      <Block label="Our approach" className="border-t border-border/70">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
          {approach.map((a) => (
            <li key={a.title} className="bg-card p-5">
              <h3 className="font-serif text-lg font-semibold text-foreground">{a.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{a.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-2xl bg-muted/60 p-5 text-sm leading-relaxed text-muted-foreground">
          His E.D.G.E. shares health education, not medical advice. For medical information, see the{' '}
          <a
            href="https://www.cancer.gov/types/testicular"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            National Cancer Institute
          </a>{' '}
          or talk to your doctor.
        </p>
      </Block>
    </Subpage>
  )
}
