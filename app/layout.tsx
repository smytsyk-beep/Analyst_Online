import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { headers } from 'next/headers';
import { ensureLocale, languageTag, REQUEST_LOCALE_HEADER } from '@/lib/i18n';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://analyst-online.com'),
  title: 'Analyst Online',
  description: 'AI, analytics and automation services for business.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://analyst-online.com',
    siteName: 'Analyst Online',
    images: [
      {
        url: 'https://analyst-online.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Analyst Online - AI, analytics and automation for business',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://analyst-online.com/og-image.png'],
  },
};

const themeInitScript = `
(() => {
  try {
    const key = 'analyst-theme';
    const stored = localStorage.getItem(key);
    const theme = stored === 'dark' || stored === 'white'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'white');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
  } catch {}
})();
`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const requestHeaders = await headers();
  const locale = ensureLocale(requestHeaders.get(REQUEST_LOCALE_HEADER) ?? 'en', 'en');
  return (
    <html lang={languageTag(locale)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
