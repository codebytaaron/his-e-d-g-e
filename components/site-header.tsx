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
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

const sectionIds = links.filter((l) => !l.comingSoon).map((l) => l.href.slice(1))

const comingSoonBadge = (
  <span className="rounded-full bg-foreground/[0.06] px-1.5 py-px text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
    Coming soon
  </span>
)

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Active section: the last section whose top has passed ~35% of the viewport.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = `#${id}`
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = '#contact'
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="pointer-events-auto relative mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-2 rounded-full border border-black/[0.06] bg-background/75 py-1.5 pl-2 pr-1.5 shadow-[0_1px_2px_rgba(30,20,60,0.05),0_8px_30px_-8px_rgba(30,20,60,0.14)] backdrop-blur-xl backdrop-saturate-150 lg:pr-2">
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-full py-0.5 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label="His E.D.G.E. home"
          >
            <Image
              src="/his-edge-logo.jpeg"
              alt="His E.D.G.E. logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-contain"
              priority
            />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[15px] font-semibold tracking-tight text-foreground">
                His E.D.G.E.
              </span>
              <span className="mt-[3px] hidden text-[9px] font-medium uppercase tracking-[0.16em] text-muted-foreground lg:block">
                Educate · Guide · Empower
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {links.map((l) =>
              l.comingSoon ? (
                <span
                  key={l.label}
                  aria-disabled="true"
                  className="flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 whitespace-nowrap text-[13px] font-medium text-muted-foreground/60"
                >
                  {l.label}
                  {comingSoonBadge}
                </span>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={active === l.href ? 'true' : undefined}
                  className={`rounded-full px-3 py-1.5 whitespace-nowrap text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ring ${
                    active === l.href
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {l.label}
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1">
            <a
              href="#contact"
              className="rounded-full bg-primary px-4 py-2 whitespace-nowrap text-[13px] font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Partner with us
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/[0.06] focus-visible:outline-2 focus-visible:outline-ring lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`absolute inset-x-0 top-full mt-2 origin-top rounded-3xl border border-black/[0.06] bg-background/95 p-2 shadow-[0_1px_2px_rgba(30,20,60,0.05),0_16px_40px_-10px_rgba(30,20,60,0.2)] backdrop-blur-xl transition-[opacity,transform] duration-200 ease-out lg:hidden ${
            open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
          }`}
          aria-hidden={!open}
          inert={!open}
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((l) =>
              l.comingSoon ? (
                <span
                  key={l.label}
                  aria-disabled="true"
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium text-muted-foreground/60"
                >
                  {l.label}
                  {comingSoonBadge}
                </span>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href ? 'true' : undefined}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors ${
                    active === l.href ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-foreground/[0.04]'
                  }`}
                >
                  {l.label}
                  {active === l.href && <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />}
                </a>
              ),
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
