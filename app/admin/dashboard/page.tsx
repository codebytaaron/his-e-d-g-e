import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { ADMIN_SESSION_COOKIE, verifySessionToken } from '@/lib/admin-auth'
import { PostForm } from './post-form'
import { LogoutButton } from './logout-button'

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  robots: { index: false, follow: false },
}

export default async function AdminDashboardPage() {
  // Middleware already guards /admin/*, but a server-side check here too
  // means this page never trusts the client and stays safe even if the
  // route were ever reached in some other way.
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value
  const authed = await verifySessionToken(token)
  if (!authed) {
    redirect('/admin')
  }

  return (
    <div className="min-h-dvh bg-secondary/20">
      <div className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-14">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              His E.D.G.E. Admin
            </p>
            <h1 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              Write a blog post
            </h1>
          </div>
          <LogoutButton />
        </div>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Publishing commits a new post file directly to the site&apos;s GitHub repository, which
          triggers a redeploy. It usually takes a couple of minutes to go live.
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
          <PostForm />
        </div>
      </div>
    </div>
  )
}
