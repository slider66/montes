import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Script from 'next/script'
import { JsonLd } from '@/components/JsonLd'
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp'
import { ScrollToTop } from '@/components/ui/ScrollToTop'
import './globals.css'

const fraunces = localFont({
  variable: '--font-fraunces',
  display: 'swap',
  src: [
    { path: './fonts/fraunces-normal.woff2', weight: '400 700', style: 'normal' },
    { path: './fonts/fraunces-italic.woff2', weight: '400 700', style: 'italic' },
  ],
})

const manrope = localFont({
  variable: '--font-manrope',
  display: 'swap',
  src: [{ path: './fonts/manrope-normal.woff2', weight: '400 700', style: 'normal' }],
})

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tortillasmontes.es'
const BRAND_NAME = 'Café & Tortilla Montes'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Café & Tortilla Montes — Tortillas artesanales en San Agustín del Guadalix',
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    'Cafetería especializada en tortillas artesanales desde 2011. Tortillas de 6 y 12 huevos, croquetas caseras, café y desayunos en C/ Postas, 2, San Agustín del Guadalix.',
  keywords: [
    'tortilla de patata San Agustín del Guadalix',
    'Café & Tortilla Montes',
    'tortilla artesanal Madrid norte',
    'encargar tortilla',
    'croquetas caseras jamón',
    'cafetería San Agustín del Guadalix',
    'catering tortilla',
  ],
  authors: [{ name: BRAND_NAME }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Café & Tortilla Montes — Sabor tradicional desde 2011',
    description: 'Tortillas artesanales hechas cada día, croquetas, café y catering en San Agustín del Guadalix.',
    locale: 'es_ES',
    type: 'website',
    siteName: BRAND_NAME,
    url: '/',
    images: [
      {
        url: '/tortillas/clasica-abierta.webp',
        width: 1200,
        height: 630,
        alt: 'Tortilla artesanal de Café & Tortilla Montes cortada sobre tabla de madera',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Café & Tortilla Montes — Sabor tradicional',
    description: 'Tortillas artesanales, café y desayunos en San Agustín del Guadalix.',
    images: ['/tortillas/clasica-abierta.webp'],
  },
  other: {
    'geo.region': 'ES-MD',
    'geo.placename': 'San Agustín del Guadalix, Madrid',
    'geo.position': '40.6779209;-3.616233',
    ICBM: '40.6779209, -3.616233',
    'business:contact_data:street_address': 'C/ Postas, 2',
    'business:contact_data:locality': 'San Agustín del Guadalix',
    'business:contact_data:region': 'Madrid',
    'business:contact_data:postal_code': '28750',
    'business:contact_data:country_name': 'España',
    'business:contact_data:phone_number': '+34633771163',
    'og:type': 'restaurant',
    'restaurant:category': 'Cafetería especializada en tortillas',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
    other: [{ rel: 'icon', url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }],
  },
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#17110B',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${manrope.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body className="antialiased">
        <a href="#contenido-principal" className="skip-link">Saltar al contenido principal</a>
        {children}
        <FloatingWhatsApp />
        <ScrollToTop />
        <Analytics />
        <SpeedInsights />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-KK5L75K446" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-KK5L75K446');
          `}
        </Script>
      </body>
    </html>
  )
}
