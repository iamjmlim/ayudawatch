import type { Metadata } from 'next';
import { Geist, Newsreader } from 'next/font/google';
import '../globals.css';

// Bare pages for embedding AyudaWatch calculators on other websites (in an iframe). No site header or
// footer; always light so they sit well on most host pages. Not indexed: the full calculator page is
// the canonical one.
const sans = Geist({ variable: '--font-ui', subsets: ['latin'] });
const serif = Newsreader({ variable: '--font-serif', subsets: ['latin'], weight: ['600'] });

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${serif.variable} antialiased`}>
      <body className="bg-background text-foreground">{children}</body>
    </html>
  );
}
