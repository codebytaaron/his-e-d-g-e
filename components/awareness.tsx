import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

import { photos } from '@/components/photos'
import { Reveal } from '@/components/reveal'

const steps = [
  { title: 'Know what’s normal for you', body: 'Awareness starts with knowing your own body, so a change is easier to notice.' },
  { title: 'Notice changes early', body: 'A lump, swelling, heaviness, or ache is worth paying attention to, even if it doesn’t hurt.' },
  { title: 'Talk to a doctor', body: 'If something feels different, tell a parent or trusted adult and see a doctor. Early answers matter.' },
]

export function Awareness() {
  return (
    <section className="bg-secondary/40">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-12 md:gap-14 md:px-8 md:py-16">
        <Reveal className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
            <Image src={photos.checkup.src} alt={photos.checkup.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={80} className="md:col-span-7">
          <p className="flex items-center gap-3 text-sm font-medium text-primary">
            <span className="h-px w-6 bg-primary/40" aria-hidden />
            Early awareness
          </p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
            Three simple habits that help catch it sooner.
          </h2>
          <ol className="mt-8 space-y-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="font-serif text-sm tabular-nums text-primary">0{i + 1}</span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            His E.D.G.E. shares health education, not medical advice. For medical information, see the{' '}
            <a href="https://www.cancer.gov/types/testicular" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-medium text-primary hover:underline">
              National Cancer Institute
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>{' '}
            or talk to your doctor.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
