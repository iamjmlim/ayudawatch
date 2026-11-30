import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Signpost } from 'lucide-react';
import { hreflang } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';
import { LIFE_COPY, LIFE_EVENTS } from '@/lib/life-events';
import { breadcrumbs, graph } from '@/lib/structured-data';
import { JsonLd } from '@/components/site/json-ld';
import { LinkCard } from '@/components/site/link-card';

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const c = LIFE_COPY[lang];
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: `/${lang}/life-events`, languages: hreflang({ en: '/en/life-events', fil: '/fil/life-events' }) },
  };
}

async function Body({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = LIFE_COPY[lang];
  return (
    <div className="mx-auto max-w-2xl py-10">
      <JsonLd data={graph(breadcrumbs(lang, [['AyudaWatch', ''], [c.nav, '/life-events']]))} />
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-balance">{c.nav}</h1>
      <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{c.intro}</p>
      <ul className="mt-8 grid gap-3">
        {LIFE_EVENTS.map((e) => (
          <li key={e.slug}>
            <LinkCard href={`/${lang}/life-events/${e.slug}`} title={e[lang].short} description={e[lang].description} icon={<Signpost className="size-6" aria-hidden />} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LifeEventsPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={null}>
      <Body params={params} />
    </Suspense>
  );
}
