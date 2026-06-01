import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import QueryProvider from '@/components/providers/QueryProvider';
import StoreHydration from '@/components/providers/StoreHydration';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mambo5pizza.ca'),
  title: {
    default: 'Pizza Mambo #5 — Montréal | Order Online',
    template: '%s | Pizza Mambo #5',
  },
  description: 'Order pizza, poutine, sous-marins, burgers and more online from Pizza Mambo #5 in Montreal. Fast delivery to your door. Open 7 days a week.',
  keywords: ['pizza montreal', 'poutine montreal', 'sous-marin montreal', 'pizza mambo'],
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    siteName: 'Pizza Mambo #5',
    title: 'Pizza Mambo #5 — Best Pizza in Montréal',
    description: 'Order pizza, poutine, sous-marins and more online. Fast delivery in Montreal.',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Restaurant',
              name: 'Pizza Mambo #5',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '3583, Boul. St-Catherine Est',
                addressLocality: 'Montréal',
                addressRegion: 'QC',
                addressCountry: 'CA',
              },
              telephone: '514-374-3833',
              url: 'https://mambo5pizza.ca',
              servesCuisine: ['Pizza', 'Canadian', 'Italian', 'Fast Food'],
              priceRange: '$$',
              openingHours: ['Mo-Fr 10:00-01:00', 'Sa 10:00-02:00', 'Su 11:00-01:00'],
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`} style={{ background: '#FFF8F0' }}>
        <QueryProvider>
          {/* Rehydrates Zustand stores after client mounts — fixes hydration errors */}
          <StoreHydration />
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1A0A00',
                color: '#FFF8F0',
                borderLeft: '4px solid #D4A017',
              },
              success: { iconTheme: { primary: '#D4A017', secondary: '#1A0A00' } },
              error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />
        </QueryProvider>
      </body>
    </html>
  );
}
