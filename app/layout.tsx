import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const siteUrl = 'https://luistriana.dev';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Glosario de Programación en Español | luistriana.dev',
    template: '%s | Glosario de Programación',
  },
  description:
    'Glosario de programación gratuito y sin anuncios. 59 términos esenciales con definiciones claras en español para desarrolladores principiantes. Recurso abierto de la comunidad.',
  keywords: [
    'glosario programación',
    'términos programación español',
    'programación para principiantes',
    'aprender programación',
    'diccionario programación',
    'conceptos programación',
  ],
  authors: [{ name: 'Luis Triana', url: siteUrl }],
  creator: 'Luis Triana',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Glosario de Programación',
    title: 'Glosario de Programación en Español',
    description:
      'Glosario gratuito y sin anuncios. 59 términos esenciales con definiciones en español para desarrolladores principiantes.',
    locale: 'es_ES',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Glosario de Programación en Español' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glosario de Programación en Español',
    description:
      'Glosario gratuito y sin anuncios. 59 términos esenciales con definiciones en español para desarrolladores principiantes.',
    creator: '@luistriana',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        type: 'image/x-icon',
      },
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`dark bg-background ${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
