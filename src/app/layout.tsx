import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.scss';

// PrimeReact imports
import 'primereact/resources/themes/lara-dark-teal/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

// Tailwind CSS
import './tailwind.css';

import { PrimeReactProvider } from 'primereact/api';
import PrismBackground from '@/components/visuals/PrismBackground';
import ThemeLoadingOverlay from '@/components/visuals/ThemeLoadingOverlay';
import Footer from '@/components/layout/Footer';
import { SITE_URL } from '@/constants/site';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Prismxy - Create Your Digital Identity',
  description:
    'Build stunning, customizable profile pages that showcase your skills, projects, and personality. Stand out in the digital world with Prismxy.',
  keywords: 'profile, portfolio, digital identity, personal branding, web development, design',
  authors: [{ name: 'XYIAN', url: 'https://github.com/XYIAN' }],
  creator: 'Prismxy',
  publisher: 'Prismxy',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Prismxy - Create Your Digital Identity',
    description:
      'Build stunning, customizable profile pages that showcase your skills, projects, and personality.',
    url: SITE_URL,
    siteName: 'Prismxy',
    images: [
      {
        url: '/icon-lg.png',
        width: 1024,
        height: 1024,
        alt: 'Prismxy - Digital Identity Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Prismxy - Create Your Digital Identity',
    description:
      'Build stunning, customizable profile pages that showcase your skills, projects, and personality.',
    images: ['/icon-lg.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <meta name="theme-color" content="#00d4ff" />
      </head>
      <body className={inter.className}>
        <PrimeReactProvider>
          <PrismBackground />
          <ThemeLoadingOverlay />
          <div className="min-h-screen flex flex-col">
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </PrimeReactProvider>
      </body>
    </html>
  );
}
