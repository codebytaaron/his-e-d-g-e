'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Mission', href: '#mission' },
  { label: 'Our Focus', href: '#focus' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Resources', href: '#resources' },
  { label: 'Blog Updates', href: '#', comingSoon: true },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const sections = links
      .filter((l) => !l.comingSoon)
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => Boolean(el))

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="His E.D.G.E. home">
          <Image
            src="/his-edge-logo.jpeg"
            alt="His E.D.G.E. logo"
            width={44}
            height={44}
            className="h-11 w-11 rounded-md object-contain"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
              His E.D.G.E.
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Educate · Guide · Empower
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((l) =>
            l.comingSoon ? (
              <span
                key={l.label}
                aria-disabled="true"
                className="nav-link flex items-center gap-1.5 text-sm font-medium text-muted-foreground/50"
              >
                {l.label}
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground/70">
                  Coming soon
                </span>
              </span>
            ) : (
              <a
                key={l.href}
                href={l.href}
                data-active={active === l.href}
                className="nav-link text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ),
          )}
          <a
            href="#contact"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md active:translate-y-0"
          >
            Partner with us
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={`grid overflow-hidden border-border/70 bg-background transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          open ? 'grid-rows-[1fr] border-t opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-2" aria-label="Mobile">
            {links.map((l) =>
              l.comingSoon ? (
                <span
                  key={l.label}
                  aria-disabled="true"
                  className="flex items-center gap-1.5 border-b border-border/50 py-3 text-sm font-medium text-foreground/50 last:border-none"
                >
                  {l.label}
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground/70">
                    Coming soon
                  </span>
                </span>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`border-b border-border/50 py-3 text-sm font-medium transition-colors last:border-none ${
                    active === l.href ? 'text-primary' : 'text-foreground'
                  }`}
                >
                  {l.label}
                </a>
              ),
            )}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 mb-2 rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Partner with us
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
