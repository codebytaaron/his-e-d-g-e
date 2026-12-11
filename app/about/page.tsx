import type { Metadata } from 'next'
import Image from 'next/image'

import { PageHero } from '@/components/page-hero'
import { Block, Subpage } from '@/components/subpage'

const description =
  'His E.D.G.E. is a New Jersey 501(c)(3) nonprofit founded by Kelly Cannizzo to educate, guide, and empower adolescent boys, young men, and their families through health awareness.'

export const metadata: Metadata = {
  title: 'About Us',
  description,
  alternates: { canonical: '/about' },
  openGraph: { title: 'About Us | His E.D.G.E.', description, url: '/about' },
}

const facts = [
  { k: 'Organization', v: 'New Jersey 501(c)(3) nonprofit' },
  { k: 'Based in', v: 'Matawan, New Jersey' },
  { k: 'Founder', v: 'Kelly Cannizzo' },
  { k: 'Current focus', v: 'Testicular cancer awareness' },
  { k: 'Contact', v: 'hisedgenj@gmail.com', href: 'mailto:hisedgenj@gmail.com' },
]

const pillars = [
  {
    letter: 'ED',
    title: 'Educate',
    body: 'We share clear, honest health information so young men and their families know the warning signs and understand what to watch for.',
  },
  {
    letter: 'G',
    title: 'Guide',
    body: 'We help open up the conversations around boys’ health that can be hard to start, with families, coaches, and communities.',
  },
  {
    letter: 'E',
    title: 'Empower',
    body: 'We build the confidence young men need to speak up, ask questions, and advocate for their own care.',
  },
]

export default function Page() {
  return (
    <Subpage>
      <PageHero
        eyebrow="About"
        title="A personal mission, built on compassion and connection."
        intro="His E.D.G.E. helps young men and their families feel informed, supported, and less alone."
        path="/about"
      />

      <Block label="Our mission">
        <div className="grid gap-10 lg:grid-cols-[1fr_260px]">
          <div className="space-y-4 text-lg leading-relaxed text-foreground/85">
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
          <dl className="h-fit divide-y divide-border rounded-2xl border border-border bg-card text-sm">
            {facts.map((f) => (
              <div key={f.k} className="px-5 py-3.5">
                <dt className="text-muted-foreground">{f.k}</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {f.href ? (
                    <a href={f.href} className="hover:text-primary">
                      {f.v}
                    </a>
                  ) : (
                    f.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Block>

      <Block label="What E.D.G.E. means" className="border-t border-border/70">
        <ul className="divide-y divide-border border-y border-border">
          {pillars.map((p) => (
            <li key={p.title} className="grid gap-2 py-6 sm:grid-cols-[72px_140px_1fr] sm:items-baseline sm:gap-6">
              <span className="font-serif text-3xl font-semibold text-primary">{p.letter}</span>
              <span className="font-serif text-xl font-semibold text-foreground">{p.title}</span>
              <span className="leading-relaxed text-muted-foreground">{p.body}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block label="Leadership" className="border-t border-border/70">
        <div className="grid gap-8 sm:grid-cols-[160px_1fr] sm:gap-10">
          <Image
            src="/kelly-cannizzo.png"
            alt="Kelly Cannizzo, Founder and President of His E.D.G.E."
            width={320}
            height={320}
            className="aspect-square w-40 rounded-2xl object-cover"
          />
          <div>
            <h3 className="font-serif text-2xl font-semibold text-foreground">Kelly Cannizzo</h3>
            <p className="text-sm font-medium text-muted-foreground">Founder &amp; President</p>
            <div className="mt-4 space-y-3 leading-relaxed text-foreground/85">
              <p>
                Kelly spent twenty years as an educator before founding His E.D.G.E., bringing with
                her the values that defined her classroom: communication, compassion, and trusted
                relationships.
              </p>
              <p>
                The mission is personal. Shaped by her family&apos;s own experience with cancer, her
                work is grounded in the belief that families deserve to feel informed, supported,
                and less alone during the hardest health conversations they will ever have.
              </p>
            </div>
            <blockquote className="mt-6 border-l-2 border-primary pl-5 font-serif text-lg italic leading-snug text-foreground">
              “No family should have to face a health scare feeling uninformed or alone. Awareness
              and honest conversation are the simplest, most powerful tools we have.”
            </blockquote>
            <a
              href="https://www.linkedin.com/in/kelly-cannizzo-5a720a86"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm font-semibold text-primary hover:underline"
            >
              Connect with Kelly on LinkedIn →
            </a>
          </div>
        </div>
      </Block>
    </Subpage>
  )
}
