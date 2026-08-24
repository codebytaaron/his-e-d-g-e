import type { Metadata } from 'next'
import { LoginForm } from './login-form'

export const metadata: Metadata = {
  title: 'Admin Login',
  robots: { index: false, follow: false },
}

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-secondary/30 px-5">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          His E.D.G.E.
        </p>
        <h1 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-foreground">
          Admin sign in
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Enter the admin password to write and publish blog posts.
        </p>

        <LoginForm />
      </div>
    </div>
  )
}
