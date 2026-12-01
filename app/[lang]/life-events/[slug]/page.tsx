import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookOpen, Calculator, CalendarClock, MapPin, Table2 } from 'lucide-react';
import { hreflang } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';
import { LIFE_COPY, LIFE_EVENTS, getLifeEvent, type LifeLink } from '@/lib/life-events';
import { getGuide } from '@/lib/guides';
import { getCalculator } from '@/lib/calculators';
import { getTable } from '@/lib/tables';
import { getAgency } from '@/lib/offices';
import { OFFICE_COPY } from '@/lib/offices/copy';
import { breadcrumbs, graph } from '@/lib/structured-data';
import { JsonLd } from '@/components/site/json-ld';

type Params = Promise<{ lang: string; slug: string }>;

export async function generateStaticParams() {
  return LIFE_EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const e = getLifeEvent(slug);
  if (!isLocale(lang) || !e) return {};
  return {
    title: e[lang].title,
    description: e[lang].description,
    alternates: { canonical: `/${lang}/life-events/${slug}`, languages: hreflang({ en: `/en/life-events/${slug}`, fil: `/fil/life-events/${slug}` }) },
  };
}

/** Turns a link into its URL, title, label and icon, using the linked page's own title. */
function resolveLink(l: LifeLink, lang: Locale) {
  const c = LIFE_COPY[lang];
  if (l.kind === 'guide') {
    const g = getGuide(l.slug);
    return g && { href: `/${lang}/guides/${g.slug}`, title: g[lang].title, label: c.guide, Icon: BookOpen };
  }
  if (l.kind === 'calculator') {
    const k = getCalculator(l.slug);
    return k && { href: `/${lang}/calculators/${k.slug}`, title: k[lang].title, label: c.calculator, Icon: Calculator };
  }
  if (l.kind === 'table') {
    const t = getTable(l.slug);
    return t && { href: `/${lang}/tables/${t.slug}`, title: t[lang].title, label: c.table, Icon: Table2 };
  }
  if (l.kind === 'page') return { href: `/${lang}${l.path}`, title: l.title[lang], label: c.page, Icon: CalendarClock };
  const a = getAgency(l.agency);
  return a && { href: `/${lang}/offices/${a.slug}`, title: OFFICE_COPY[lang].findNearest(a[lang].short), label: c.offices, Icon: MapPin };
}

async function Body({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const e = getLifeEvent(slug);
  if (!isLocale(lang) || !e) notFound();
  const c = LIFE_COPY[lang];
  const text = e[lang];
  return (
    <article className="mx-auto max-w-2xl py-10">
      <JsonLd
        data={graph(
          breadcrumbs(lang, [
            ['AyudaWatch', ''],
            [c.nav, '/life-events'],
            [text.short, `/life-events/${slug}`],
          ]),
        )}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href={`/${lang}/life-events`} className="py-1 underline decoration-border underline-offset-4 hover:text-foreground">
          {c.nav}
        </Link>
      </nav>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-balance">{text.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{text.intro}</p>

      <ol className="mt-10 space-y-10">
        {text.steps.map((s, i) => (
          <li key={s.heading} className="grid grid-cols-[2rem_1fr] gap-x-4">
            <span aria-hidden className="flex size-8 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
              {i + 1}
            </span>
            <div>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-balance">{s.heading}</h2>
              <p className="mt-2 leading-relaxed text-pretty">{s.text}</p>
              <ul className="mt-4 grid gap-2">
                {s.links.map((l) => {
                  const r = resolveLink(l, lang);
                  if (!r) return null;
                  return (
                    <li key={r.href}>
                      <Link href={r.href} className="flex min-h-11 items-start gap-3 rounded-lg border border-border px-4 py-3 hover:border-primary/40 hover:bg-paper">
                        <r.Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                        <span>
                          <span className="block text-xs font-semibold tracking-wide text-muted-foreground uppercase">{r.label}</span>
                          <span className="font-medium text-primary">{r.title}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

export default function LifeEventPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={null}>
      <Body params={params} />
    </Suspense>
  );
}
