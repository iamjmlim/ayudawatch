import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import type { Agency } from '@/lib/offices';
import { OFFICE_COPY } from '@/lib/offices/copy';
import { getGuide } from '@/lib/guides';
import { getCalculator } from '@/lib/calculators';

/** Guides and calculators related to an agency, as plain links. */
export function RelatedLinks({ agency, locale }: { agency: Agency; locale: Locale }) {
  const c = OFFICE_COPY[locale];
  const links = [
    ...agency.guides.flatMap((s) => {
      const g = getGuide(s);
      return g ? [{ href: `/${locale}/guides/${g.slug}`, title: g[locale].title }] : [];
    }),
    ...agency.calculators.flatMap((s) => {
      const k = getCalculator(s);
      return k ? [{ href: `/${locale}/calculators/${k.slug}`, title: k[locale].title }] : [];
    }),
  ];
  if (!links.length) return null;
  return (
    <section className="mt-10">
      <h2 className="font-serif text-2xl font-semibold tracking-tight">{c.related}</h2>
      <ul className="mt-3 space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-10 items-center font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
              {l.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
