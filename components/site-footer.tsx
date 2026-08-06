import Image from 'next/image'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Image
                src="/his-edge-logo.jpeg"
                alt="His E.D.G.E. logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-md object-contain"
              />
              <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
                His E.D.G.E.
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A New Jersey Nonprofit Corporation · Matawan, NJ
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Connect
            </span>
            <a
              href="mailto:hisedgenj@gmail.com"
              className="text-foreground transition-colors hover:text-primary"
            >
              hisedgenj@gmail.com
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground transition-colors hover:text-primary"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-border/70 pt-6">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} His E.D.G.E. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
