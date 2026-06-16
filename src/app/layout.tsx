import type { Metadata } from 'next';
import { Overpass, Noto_Sans } from 'next/font/google';
import { landingContent } from '../content/landingContent';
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

export const metadata: Metadata = {
  title: landingContent.seo.title,
  description: landingContent.seo.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${overpass.variable} ${notoSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
