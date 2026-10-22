import type { Metadata } from 'next';
import { DM_Sans, Epilogue } from 'next/font/google';

import './globals.css';
import './footer.css';

import Analytics from '@/components/shared/Analytics';
import FunnelTracker from '@/components/shared/FunnelTracker';
import MetaPixel from '@/components/shared/MetaPixel';

/* Both variables go on <html>: the tokens that read them are declared on :root. */
const display = Epilogue({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-epilogue',
  display: 'swap',
});

const body = DM_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-dmsans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Reverse Fatty Liver Naturally, Even With High Cholesterol or Chronic Gut Issues',
  description:
    'Through A Personalised Root-Cause Approach Designed To Improve Liver Health Naturally.',
  /* Pre-launch: the claims are not signed off. Comes off after that, not before. */
  robots: { index: false, follow: false },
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
