import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import { STUDIO_NAME } from '@/content/site';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jost',
  display: 'swap',
});

const description =
  'Soft light, unhurried moments and content you will actually rewatch. We document your day the way it felt, not the way it was staged. Serving Myrtle Beach, Conway, and the Grand Strand.';

export const metadata: Metadata = {
  title: `${STUDIO_NAME} — Photography & Content Creation`,
  description,
  openGraph: {
    title: `${STUDIO_NAME} — Photography & Content Creation`,
    description,
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${STUDIO_NAME} — Photography & Content Creation`,
    description,
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-cream focus:text-ink focus:px-4 focus:py-2 focus:rounded focus:shadow-lg focus:text-[15px]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
