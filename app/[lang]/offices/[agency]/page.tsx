import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone } from 'lucide-react';
import { hreflang } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';
import { AGENCIES, getAgency, getPlace, officesFor, placesWithCounts } from '@/lib/offices';
import { OFFICE_COPY } from '@/lib/offices/copy';
import { breadcrumbs, graph } from '@/lib/structured-data';
import { JsonLd } from '@/components/site/json-ld';
import { PlaceLinks } from '@/components/offices/place-links';
import { OfficeSearch } from '@/components/offices/office-search';
import { SourceNote } from '@/components/offices/source-note';
import { RelatedLinks } from '@/components/offices/related-links';

type Params = Promise<{ lang: string; agency: string }>;

export async function generateStaticParams() {
  return AGENCIES.map((a) => ({ agency: a.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, agency: slug } = await params;
  const agency = getAgency(slug);
  if (!isLocale(lang) || !agency) return {};
  const c = OFFICE_COPY[lang];
  const n = officesFor(agency.slug).length;
  return {
    title: c.agencyTitle(agency[lang].plural, n),
    description: c.agencyDescription(agency[lang].plural, n),
    alternates: { canonical: `/${lang}/offices/${slug}`, languages: hreflang({ en: `/en/offices/${slug}`, fil: `/fil/offices/${slug}` }) },
  };
}

async function Body({ params }: { params: Params }) {
  const { lang, agency: slug } = await params;
  const agency = getAgency(slug);
  if (!isLocale(lang) || !agency) notFound();
  const c = OFFICE_COPY[lang];
  const offices = officesFor(agency.slug);
  const title = c.agencyTitle(agency[lang].plural, offices.length);
  const items = offices.map((o) => ({
    id: o.id,
    name: o.name,
    place: getPlace(o.place)?.name ?? '',
    address: o.address,
    href: `/${lang}/offices/${agency.slug}/${o.place}#${o.id}`,
  }));

  return (
    <div className="mx-auto max-w-3xl py-10">
      <JsonLd
        data={graph(
          breadcrumbs(lang, [
            ['AyudaWatch', ''],
            [c.finder, '/offices'],
            [agency[lang].short, `/offices/${agency.slug}`],
          ]),
        )}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href={`/${lang}/offices`} className="py-1 underline decoration-border underline-offset-4 hover:text-foreground">
          {c.finder}
        </Link>
      </nav>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-balance">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{agency[lang].services}</p>
      {agency[lang].note && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{agency[lang].note}</p>}
      {agency.hotline && (
        <p className="mt-4">
          <a href={`tel:${agency.hotline}`} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-primary/40 px-3 font-medium text-primary hover:border-primary">
            <Phone className="size-4" aria-hidden />
            {c.hotline(agency.hotline)}
          </a>
        </p>
      )}

      <div className="mt-8">
        <OfficeSearch items={items} label={c.search} empty={c.noResults} />
      </div>

      <h2 className="mt-10 font-serif text-2xl font-semibold tracking-tight">{c.byPlace}</h2>
      <div className="mt-4">
        <PlaceLinks places={placesWithCounts(agency.slug)} locale={lang} href={(p) => `/${lang}/offices/${agency.slug}/${p}`} />
      </div>

      <RelatedLinks agency={agency} locale={lang} />
      <SourceNote agencies={[agency]} locale={lang} />
    </div>
  );
}

export default function AgencyOfficesPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={null}>
      <Body params={params} />
    </Suspense>
  );
}
