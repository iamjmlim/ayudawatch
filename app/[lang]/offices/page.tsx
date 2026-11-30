import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Building2 } from 'lucide-react';
import { hreflang } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';
import { AGENCIES, officesFor, placesWithCounts } from '@/lib/offices';
import { OFFICE_COPY } from '@/lib/offices/copy';
import { breadcrumbs, graph } from '@/lib/structured-data';
import { JsonLd } from '@/components/site/json-ld';
import { LinkCard } from '@/components/site/link-card';
import { PlaceLinks } from '@/components/offices/place-links';
import { SourceNote } from '@/components/offices/source-note';

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const c = OFFICE_COPY[lang];
  return {
    title: c.indexTitle,
    description: c.indexDescription,
    alternates: { canonical: `/${lang}/offices`, languages: hreflang({ en: '/en/offices', fil: '/fil/offices' }) },
  };
}

async function Body({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = OFFICE_COPY[lang];
  return (
    <div className="mx-auto max-w-3xl py-10">
      <JsonLd data={graph(breadcrumbs(lang, [['AyudaWatch', ''], [c.finder, '/offices']]))} />
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-balance">{c.indexTitle}</h1>
      <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{c.indexIntro}</p>

      <h2 className="mt-10 font-serif text-2xl font-semibold tracking-tight">{c.byAgency}</h2>
      <ul className="mt-4 grid gap-3">
        {AGENCIES.map((a) => (
          <li key={a.slug}>
            <LinkCard
              href={`/${lang}/offices/${a.slug}`}
              title={`${a[lang].short} (${officesFor(a.slug).length})`}
              description={a[lang].services}
              icon={<Building2 className="size-6" aria-hidden />}
            />
          </li>
        ))}
      </ul>

      <h2 className="mt-12 font-serif text-2xl font-semibold tracking-tight">{c.byPlace}</h2>
      <div className="mt-4">
        <PlaceLinks places={placesWithCounts()} locale={lang} href={(p) => `/${lang}/offices/in/${p}`} />
      </div>

      <SourceNote agencies={AGENCIES} locale={lang} />
    </div>
  );
}

export default function OfficesPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={null}>
      <Body params={params} />
    </Suspense>
  );
}
