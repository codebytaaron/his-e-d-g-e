import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

import { Reveal } from '@/components/reveal'

export function Leadership() {
  return (
    <section id="leadership" className="scroll-mt-24 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <Reveal className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-3 -z-10 rounded-3xl bg-secondary/60" aria-hidden />
              <Image
                src="/kelly-cannizzo.png"
                alt="Kelly Cannizzo, Founder and President of His E.D.G.E."
                width={640}
                height={640}
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="flex items-center gap-3 text-sm font-medium text-primary"><span className="h-px w-6 bg-primary/40" aria-hidden />Leadership</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Kelly Cannizzo
            </h2>
            <p className="mt-1 text-base font-medium text-muted-foreground">Founder &amp; President</p>

            <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground">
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

            <a
              href="https://www.linkedin.com/in/kelly-cannizzo-5a720a86"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 text-base font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Connect with Kelly on LinkedIn
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
