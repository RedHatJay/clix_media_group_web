import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, Montserrat } from 'next/font/google'
import '@/styles/globals.css'
import { LenisProvider } from '@/lib/lenis'
import Cursor from '@/components/ui/Cursor'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Clix Media Group | NYC Wedding & Portrait Photographer',
    template: '%s | Clix Media Group',
  },
  description:
    'Award-winning NYC photography & videography studio. Weddings, maternity, portraits, and commercial. Book your session today.',
  keywords: [
    'NYC wedding photographer',
    'New York wedding videography',
    'maternity photographer NYC',
    'portrait photography New York',
    'commercial photography NYC',
    'videography NYC',
    'Clix Media Group',
  ],
  metadataBase: new URL('https://clixmediagroup.com'),
  alternates: { canonical: 'https://clixmediagroup.com' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://clixmediagroup.com',
    siteName: 'Clix Media Group',
    title: 'Clix Media Group | NYC Wedding & Portrait Photographer',
    description:
      'Award-winning NYC photography & videography studio. Weddings, maternity, portraits, and commercial.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Clix Media Group — NYC Photography & Videography',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clix Media Group | NYC Wedding & Portrait Photographer',
    description: 'Award-winning NYC photography & videography studio.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': 'https://clixmediagroup.com/#business',
      name: 'Clix Media Group',
      url: 'https://clixmediagroup.com',
      description:
        'Award-winning NYC photography and videography studio specializing in weddings, maternity, portraits, and commercial work.',
      image: 'https://clixmediagroup.com/logo.svg',
      priceRange: '$$',
      areaServed: [
        'New York City',
        'Brooklyn',
        'Manhattan',
        'The Bronx',
        'Queens',
        'New Jersey',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'New York',
        addressRegion: 'NY',
        addressCountry: 'US',
      },
      sameAs: [
        'https://instagram.com/clixmediagroup',
        'https://tiktok.com/@clixmediagroup',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://clixmediagroup.com/#website',
      url: 'https://clixmediagroup.com',
      name: 'Clix Media Group',
      publisher: { '@id': 'https://clixmediagroup.com/#business' },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${montserrat.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body className="bg-bg text-text antialiased">
        <LenisProvider>
          <Cursor />
          <Nav />
          <main id="main-content">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}
