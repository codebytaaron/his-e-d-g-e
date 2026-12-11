import Image from 'next/image'
import Link from 'next/link'

const explore = [
  { label: 'About', href: '/about' },
  { label: 'Awareness', href: '/testicular-cancer-awareness' },
  { label: 'Resources', href: '/resources' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Get Involved', href: '/get-involved' },
  { label: 'Blog', href: '/blog' },
]

const follow = [
  { label: 'Facebook', href: 'https://facebook.com/61581796996285' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/hisedge/' },
  { label: 'Kelly Cannizzo on LinkedIn', href: 'https://www.linkedin.com/in/kelly-cannizzo-5a720a86' },
]

const heading = 'text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground'
const link = 'text-sm text-foreground/80 transition-colors hover:text-primary'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card">
      <div className="mx-auto max-w-6xl px-5 pb-6 pt-10 md:px-8">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/his-edge-logo.jpeg"
                alt="His E.D.G.E. logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-full object-contain"
              />
              <span className="font-serif text-base font-semibold tracking-tight text-foreground">
                His E.D.G.E.
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A New Jersey 501(c)(3) nonprofit educating and empowering young men and their
              families through health awareness.
            </p>
            <a href="mailto:hisedgenj@gmail.com" className={`mt-3 inline-block font-medium ${link}`}>
              hisedgenj@gmail.com
            </a>
          </div>

          <nav aria-label="Footer">
            <p className={heading}>Explore</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={heading}>Follow</p>
            <ul className="mt-3 space-y-2">
              {follow.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/70 pt-5 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} His E.D.G.E. · Matawan, New Jersey · 501(c)(3) nonprofit
          </p>
          <p>Health education and awareness, not medical advice. Talk to a doctor about any health concern.</p>
          <p>
            Site by{' '}
            <a
              href="https://www.usezylos.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground"
            >
              Zylos
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
