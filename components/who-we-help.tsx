import Image from 'next/image'

import { photos } from '@/components/photos'
import { Reveal } from '@/components/reveal'

const groups = [
  {
    photo: photos.youngMan,
    title: 'Young men',
    body: 'Clear, honest health information so boys and young men know what to watch for and feel confident speaking up.',
  },
  {
    photo: photos.family,
    title: 'Families',
    body: 'Support for parents and families starting the health conversations that can be hard to begin.',
  },
  {
    photo: photos.classroom,
    title: 'Schools & communities',
    body: 'Working with educators, coaches, and community leaders who are trusted voices in young men’s lives.',
  },
]

export function WhoWeHelp() {
  return (
    <section id="who-we-help" className="scroll-mt-24 border-t border-border/70 bg-card">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <Reveal className="max-w-3xl">
          <p className="flex items-center gap-3 text-sm font-medium text-primary">
            <span className="h-px w-6 bg-primary/40" aria-hidden />
            Who we help
          </p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
            Health awareness for young men and the people around them.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 80}>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Image src={g.photo.src} alt={g.photo.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-4">
                  <h3 className="font-serif text-xl font-semibold text-foreground">{g.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{g.body}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
