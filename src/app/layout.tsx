import Script from 'next/script';
import Navbar from '@/components/navbar';
import { ThemeProvider } from '@/components/theme-provider';
import { TooltipProvider } from '@/components/ui/tooltip';
import { DATA } from '@/data/resume';
import { cn } from '@/lib/utils';
import type { Metadata } from 'next';
import { DM_Sans as FontSans } from 'next/font/google';
import { Instrument_Serif as FontSerif } from 'next/font/google';
import './globals.css';

const fontSans = FontSans({
  subsets: ['latin'],
  variable: '--font-sans',
});

const fontSerif = FontSerif({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: '400',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shanmukh-sharma-portfolio.vercel.app';

export const metadata: Metadata = {
  alternates: {canonical:'/'},
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Shanmukh Sharma | AI & Full-Stack Developer',
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  icons: {
    icon: '/shanmukh-logo.png',
    shortcut: '/shanmukh-logo.png',
    apple: '/shanmukh-logo.png',
  },
  openGraph: {
    title: 'Shanmukh Sharma | AI & Full-Stack Developer',
    description: DATA.description,
    url: siteUrl,
    siteName: DATA.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Shanmukh Sharma | AI & Full-Stack Developer',
      },
    ],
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
  twitter: {
    title: 'Shanmukh Sharma | AI & Full-Stack Developer',
    description: DATA.description,
    card: 'summary_large_image',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          fontSans.variable,
          fontSerif.variable,
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delayDuration={0}>
            {children}
            <div className="print:hidden"><Navbar /></div>
          </TooltipProvider>
        </ThemeProvider>
        {process.env.VERCEL && process.env.ENABLE_ANALYTICS === 'true' && <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
