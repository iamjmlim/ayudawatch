import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { hreflang } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';
import { AGENCIES, getPlace, officesFor, placesWithCounts } from '@/lib/offices';
import { OFFICE_COPY } from '@/lib/offices/copy';
import { breadcrumbs, graph, officeList } from '@/lib/structured-data';
import { JsonLd } from '@/components/site/json-ld';
import { OfficeCard } from '@/components/offices/office-card';
import { SourceNote } from '@/components/offices/source-note';

type Params = Promise<{ lang: string; place: string }>;

export async function generateStaticParams() {
  return placesWithCounts().map((p) => ({ place: p.slug }));
}

function resolve(slug: string) {
  const place = getPlace(slug);
  if (!place) return null;
  const offices = officesFor(undefined, place.slug);
  return offices.length ? { place, offices } : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, place: p } = await params;
  const r = resolve(p);
  if (!isLocale(lang) || !r) return {};
  const c = OFFICE_COPY[lang];
  const path = `/offices/in/${p}`;
  return {
    title: c.placeTitle(r.place.name),
    description: c.placeDescription(r.place.name),
    alternates: { canonical: `/${lang}${path}`, languages: hreflang({ en: `/en${path}`, fil: `/fil${path}` }) },
  };
}

async function Body({ params }: { params: Params }) {
  const { lang, place: p } = await params;
  const r = resolve(p);
  if (!isLocale(lang) || !r) notFound();
  const { place, offices } = r;
  const c = OFFICE_COPY[lang];
  const path = `/offices/in/${place.slug}`;
  const sections = AGENCIES.map((agency) => ({ agency, offices: offices.filter((o) => o.agency === agency.slug) })).filter((s) => s.offices.length);

  return (
    <div className="mx-auto max-w-3xl py-10">
      <JsonLd
        data={graph(
          breadcrumbs(lang, [
            ['AyudaWatch', ''],
            [c.finder, '/offices'],
            [place.name, path],
          ]),
          officeList(lang, path, offices, place.name),
        )}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href={`/${lang}/offices`} className="py-1 underline decoration-border underline-offset-4 hover:text-foreground">
          {c.finder}
        </Link>
      </nav>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-balance">{c.placeTitle(place.name)}</h1>

      {sections.length > 1 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {sections.map(({ agency, offices: list }) => (
            <li key={agency.slug}>
              <a href={`#${agency.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-border px-4 text-sm font-medium hover:border-primary hover:text-primary">
                {agency[lang].short} ({list.length})
              </a>
            </li>
          ))}
        </ul>
      )}

      {sections.map(({ agency, offices: list }) => (
        <section key={agency.slug} id={agency.slug} className="mt-10 scroll-mt-20">
          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            <Link href={`/${lang}/offices/${agency.slug}/${place.slug}`} className="hover:text-primary">
              {c.placeAgencyTitle(agency[lang].plural, place.name).split(':')[0]}
            </Link>
          </h2>
          <ul className="mt-4 grid gap-4">
            {list.map((o) => (
              <li key={o.id}>
                <OfficeCard office={o} locale={lang} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <SourceNote agencies={sections.map((s) => s.agency)} locale={lang} />
    </div>
  );
}

export default function PlaceOfficesPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={null}>
      <Body params={params} />
    </Suspense>
  );
}
