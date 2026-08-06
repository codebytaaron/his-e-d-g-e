import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Fraunces } from 'next/font/google'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
})

export const metadata: Metadata = {
  title: 'His E.D.G.E. — Educate. Guide. Empower.',
  description:
    'His E.D.G.E. is a New Jersey nonprofit that educates, guides, and empowers adolescent boys, young men, and their families through health awareness — with a current focus on testicular cancer.',
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/his-edge-logo.jpeg', type: 'image/jpeg' }],
    shortcut: '/his-edge-logo.jpeg',
    apple: '/his-edge-logo.jpeg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
