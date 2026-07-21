import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { Overpass, Noto_Sans } from 'next/font/google';
import { landingContent } from '../content/landingContent';
import { GoogleAnalytics } from '../lib/GoogleAnalytics';
import { MetaPixel } from '../lib/MetaPixel';
import { AnalyticsPageViewTracker } from '../lib/AnalyticsPageViewTracker';
import './globals.css';

// Google Fonts - Overpass (Titles) & Noto Sans (Body)
const overpass = Overpass({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const notoSans = Noto_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: landingContent.seo.title,
  description: landingContent.seo.description,
  keywords: [
    'registro trabajadoras casas particulares',
    'formalización empleo doméstico',
    'AFIP casas particulares',
    'ARCA empleada doméstica',
    'registro servicio doméstico Argentina',
    'aportes jubilatorios',
    'ART trabajadora doméstica',
    'beneficios registro laboral',
  ],
  authors: [{ name: 'OIT Argentina' }],
  creator: 'OIT Argentina',
  publisher: 'OIT Argentina',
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
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: '/',
    title: landingContent.seo.title,
    description: landingContent.seo.description,
    siteName: 'Campaña de Formalización Laboral',
    images: [
      {
        url: '/images/hero/hero-background.jpg',
        width: 1200,
        height: 630,
        alt: 'Campaña para la formalización de trabajadoras de casas particulares',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: landingContent.seo.title,
    description: landingContent.seo.description,
    images: ['/images/hero/hero-background.jpg'],
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/Favicon.png',
    shortcut: '/Favicon.png',
    apple: '/Favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${overpass.variable} ${notoSans.variable}`}>
      <head>
        <GoogleAnalytics />
        <MetaPixel />
      </head>
      <body>
        <Suspense fallback={null}>
          <AnalyticsPageViewTracker />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
