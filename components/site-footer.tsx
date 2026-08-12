import Image from 'next/image'

const nav = [
  { label: 'Mission', href: '#mission' },
  { label: 'Our Focus', href: '#focus' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src="/his-edge-logo.jpeg"
                alt="His E.D.G.E. logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-md object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
                  His E.D.G.E.
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Educate · Guide · Empower
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A New Jersey Nonprofit Corporation, educating and empowering young men and their
              families through health awareness.
            </p>
          </div>

          <div className="md:col-span-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Explore
            </span>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-foreground transition-colors hover:text-primary">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Connect
            </span>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li>
                <a
                  href="mailto:hisedgenj@gmail.com"
                  className="text-foreground transition-colors hover:text-primary"
                >
                  hisedgenj@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/hisedge/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground transition-colors hover:text-primary"
                >
                  His E.D.G.E. on LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/kelly-cannizzo-5a720a86"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground transition-colors hover:text-primary"
                >
                  Kelly Cannizzo on LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} His E.D.G.E. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">Matawan, New Jersey</p>
        </div>
      </div>
    </footer>
  )
}
