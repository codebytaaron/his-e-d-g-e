import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { GetInvolved } from '@/components/get-involved'

export function Subpage({ children, cta = true }: { children: React.ReactNode; cta?: boolean }) {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        {children}
        {cta && <GetInvolved />}
      </main>
      <SiteFooter />
    </div>
  )
}

export function Block({
  label,
  children,
  className = '',
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={`mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14 ${className}`}>
      <div className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-primary md:pt-1.5">
          {label}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  )
}
