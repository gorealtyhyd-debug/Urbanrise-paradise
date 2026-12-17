import type {Metadata, Viewport} from 'next';
import {Cormorant_Garamond, Jost} from 'next/font/google';
import type {ReactNode} from 'react';
import {SITE} from '@/lib/site';
import './globals.css';

// Fonts are downloaded once at build time and served from your own site
const serif = Cormorant_Garamond({subsets: ['latin'], style: ['normal', 'italic'], weight: ['300', '400', '500'], variable: '--font-cormorant', display: 'swap'});
const sans = Jost({subsets: ['latin'], weight: 'variable', variable: '--font-jost', display: 'swap'});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: {canonical: '/'},
  robots: {index: true, follow: true, googleBot: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1}},
  openGraph: {type: 'website', locale: 'en_IN', url: '/', siteName: SITE.name, title: SITE.title, description: SITE.description, images: [{url: '/share.jpg', width: 1200, height: 630, alt: 'Paradise on Earth villas along a tree-lined lane at sunset'}]},
  twitter: {card: 'summary_large_image', title: SITE.title, description: SITE.description, images: ['/share.jpg']},
  formatDetection: {telephone: false},
};
export const viewport: Viewport = {themeColor: '#7a5530', width: 'device-width', initialScale: 1};

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
