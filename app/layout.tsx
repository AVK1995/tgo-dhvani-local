import type { Metadata } from 'next';
import localFont from 'next/font/local';

import './globals.css';
import './footer.css';

import Analytics from '@/components/shared/Analytics';
import FunnelTracker from '@/components/shared/FunnelTracker';
import MetaPixel from '@/components/shared/MetaPixel';

/* Self-hosted (Latin variable files) so the build never fetches Google Fonts.
   Both variables go on <html>: the tokens that read them are declared on :root. */
const display = localFont({
  src: './fonts/epilogue-latin.woff2',
  weight: '500 700',
  variable: '--font-epilogue',
  display: 'swap',
});

const body = localFont({
  src: './fonts/dm-sans-latin.woff2',
  weight: '400 700',
  variable: '--font-dmsans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Reverse Fatty Liver Naturally, Even With High Cholesterol or Chronic Gut Issues',
  description:
    'Through A Personalised Root-Cause Approach Designed To Improve Liver Health Naturally.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        {/* Each renders nothing without its env id. MetaPixel captures
            attribution ABOVE its own pixel guard, on every page. */}
        <MetaPixel />
        <Analytics />
        <FunnelTracker />
      </body>
    </html>
  );
}
