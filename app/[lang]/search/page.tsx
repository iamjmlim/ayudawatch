import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { hreflang } from '@/lib/seo';
import { SiteSearch } from '@/components/site/site-search';

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: lang === 'fil' ? 'Maghanap' : 'Search',
    alternates: { canonical: `/${lang}/search`, languages: hreflang({ en: '/en/search', fil: '/fil/search' }) },
    // Result pages are not useful in Google; the pages they link to are.
    robots: { index: false, follow: true },
  };
}

async function Body({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <div className="mx-auto max-w-2xl py-8">
      <h1 className="mb-5 font-serif text-3xl font-semibold tracking-tight">{lang === 'fil' ? 'Maghanap' : 'Search'}</h1>
      <Suspense fallback={null}>
        <SiteSearch locale={lang} />
      </Suspense>
    </div>
  );
}

export default function SearchPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={null}>
      <Body params={params} />
    </Suspense>
  );
}
