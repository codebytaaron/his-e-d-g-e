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

const siteTitle = 'His E.D.G.E. | Educate. Guide. Empower.'
const siteDescription =
  'His E.D.G.E. is a New Jersey 501(c)(3) nonprofit that educates, guides, and empowers adolescent boys, young men, and their families through health awareness, with a current focus on testicular cancer.'

const siteUrl = 'https://www.hisedge.org'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | His E.D.G.E.',
  },
  description: siteDescription,
  applicationName: 'His E.D.G.E.',
  keywords: [
    'His E.D.G.E.',
    'testicular cancer awareness',
    'testicular cancer nonprofit',
    'New Jersey nonprofit',
    '501(c)(3) nonprofit New Jersey',
    'testicular cancer awareness New Jersey',
    'testicular self-exam',
    "men's health awareness",
    'young men health education',
    'adolescent boys health',
    'testicular self-exam education',
    'early detection',
    'cancer awareness nonprofit NJ',
    'educate guide empower',
    'family health support',
  ],
  authors: [{ name: 'His E.D.G.E.' }],
  creator: 'His E.D.G.E.',
  publisher: 'His E.D.G.E.',
  category: 'nonprofit',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: '/his-edge-logo.jpeg', type: 'image/jpeg' }],
    shortcut: '/his-edge-logo.jpeg',
    apple: '/his-edge-logo.jpeg',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    locale: 'en_US',
    siteName: 'His E.D.G.E.',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: '/his-edge-logo.jpeg',
        width: 1200,
        height: 1200,
        alt: 'His E.D.G.E., a New Jersey 501(c)(3) nonprofit, logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
    images: ['/his-edge-logo.jpeg'],
  },
}

const orgId = `${siteUrl}/#organization`

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'NGO',
      '@id': orgId,
      name: 'His E.D.G.E.',
      alternateName: ['His EDGE', 'HisEdge'],
      legalName: 'His E.D.G.E., A NJ Nonprofit Corporation',
      nonprofitStatus: 'Nonprofit501c3',
      slogan: 'Educate. Guide. Empower.',
      url: siteUrl,
      logo: `${siteUrl}/his-edge-logo.jpeg`,
      image: `${siteUrl}/his-edge-logo.jpeg`,
      description: siteDescription,
      email: 'hisedgenj@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Matawan',
        addressRegion: 'NJ',
        addressCountry: 'US',
      },
      areaServed: { '@type': 'State', name: 'New Jersey' },
      audience: {
        '@type': 'PeopleAudience',
        audienceType: 'Adolescent boys, young men, and their families',
      },
      knowsAbout: [
        'Testicular cancer awareness',
        'Early detection and self-examination',
        "Men's health education",
        'Adolescent and young adult health',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'general inquiries',
        email: 'hisedgenj@gmail.com',
        areaServed: 'US',
        availableLanguage: 'English',
      },
      sameAs: [
        'https://facebook.com/61581796996285',
        'https://www.linkedin.com/company/hisedge/',
      ],
      founder: {
        '@type': 'Person',
        name: 'Kelly Cannizzo',
        jobTitle: 'Founder & President',
        sameAs: 'https://www.linkedin.com/in/kelly-cannizzo-5a720a86',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'His E.D.G.E.',
      description: siteDescription,
      inLanguage: 'en-US',
      publisher: { '@id': orgId },
    },
  ],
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
    <html lang="en-US" className={`${geist.variable} ${fraunces.variable} bg-background`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
