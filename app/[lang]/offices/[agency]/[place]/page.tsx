import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone } from 'lucide-react';
import { hreflang } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';
import { AGENCIES, getAgency, getPlace, officesFor, placesWithCounts } from '@/lib/offices';
import { OFFICE_COPY } from '@/lib/offices/copy';
import { breadcrumbs, graph, officeList } from '@/lib/structured-data';
import { JsonLd } from '@/components/site/json-ld';
import { OfficeCard } from '@/components/offices/office-card';
import { SourceNote } from '@/components/offices/source-note';
import { RelatedLinks } from '@/components/offices/related-links';

type Params = Promise<{ lang: string; agency: string; place: string }>;

// Every agency + place pair that has offices.
export async function generateStaticParams() {
  return AGENCIES.flatMap((a) => placesWithCounts(a.slug).map((p) => ({ agency: a.slug, place: p.slug })));
}

function resolve(agencySlug: string, placeSlug: string) {
  const agency = getAgency(agencySlug);
  const place = getPlace(placeSlug);
  if (!agency || !place) return null;
  const offices = officesFor(agency.slug, place.slug);
  return offices.length ? { agency, place, offices } : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, agency: a, place: p } = await params;
  const r = resolve(a, p);
  if (!isLocale(lang) || !r) return {};
  const c = OFFICE_COPY[lang];
  const path = `/offices/${a}/${p}`;
  return {
    title: c.placeAgencyTitle(r.agency[lang].plural, r.place.name),
    description: c.placeAgencyDescription(r.agency[lang].plural, r.place.name, r.offices.length),
    alternates: { canonical: `/${lang}${path}`, languages: hreflang({ en: `/en${path}`, fil: `/fil${path}` }) },
  };
}

async function Body({ params }: { params: Params }) {
  const { lang, agency: a, place: p } = await params;
  const r = resolve(a, p);
  if (!isLocale(lang) || !r) notFound();
  const { agency, place, offices } = r;
  const c = OFFICE_COPY[lang];
  const path = `/offices/${agency.slug}/${place.slug}`;
  const others = AGENCIES.filter((x) => x.slug !== agency.slug && officesFor(x.slug, place.slug).length);

  return (
    <div className="mx-auto max-w-3xl py-10">
      <JsonLd
        data={graph(
          breadcrumbs(lang, [
            ['AyudaWatch', ''],
            [c.finder, '/offices'],
            [agency[lang].short, `/offices/${agency.slug}`],
            [place.name, path],
          ]),
          officeList(lang, path, offices, place.name),
        )}
      />
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-2 text-sm text-muted-foreground">
        <Link href={`/${lang}/offices`} className="py-1 underline decoration-border underline-offset-4 hover:text-foreground">
          {c.finder}
        </Link>
        <span aria-hidden>›</span>
        <Link href={`/${lang}/offices/${agency.slug}`} className="py-1 underline decoration-border underline-offset-4 hover:text-foreground">
          {agency[lang].short}
        </Link>
      </nav>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-balance">{c.placeAgencyTitle(agency[lang].plural, place.name)}</h1>
      <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
        {c.offices(offices.length)} · {agency[lang].services}
      </p>
      {agency.hotline && (
        <p className="mt-4">
          <a href={`tel:${agency.hotline}`} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-primary/40 px-3 font-medium text-primary hover:border-primary">
            <Phone className="size-4" aria-hidden />
            {c.hotline(agency.hotline)}
          </a>
        </p>
      )}

      <ul className="mt-8 grid gap-4">
        {offices.map((o) => (
          <li key={o.id}>
            <OfficeCard office={o} locale={lang} headingLevel="h2" />
          </li>
        ))}
      </ul>

      <SourceNote agencies={[agency]} locale={lang} />

      {others.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl font-semibold tracking-tight">{c.otherAgencies(place.name)}</h2>
          <ul className="mt-3 space-y-1">
            {others.map((x) => (
              <li key={x.slug}>
                <Link href={`/${lang}/offices/${x.slug}/${place.slug}`} className="inline-flex min-h-10 items-center font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                  {c.placeAgencyTitle(x[lang].plural, place.name).split(':')[0]} ({officesFor(x.slug, place.slug).length})
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-6">
        <Link href={`/${lang}/offices/${agency.slug}`} className="inline-flex min-h-10 items-center font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
          {c.seeAll(agency[lang].plural)}
        </Link>
      </p>

      <RelatedLinks agency={agency} locale={lang} />
    </div>
  );
}

export default function AgencyPlaceOfficesPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={null}>
      <Body params={params} />
    </Suspense>
  );
}
