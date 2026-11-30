import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { GROUP_NAMES, type Place } from '@/lib/offices';
import { OFFICE_COPY } from '@/lib/offices/copy';

// Places grouped by Metro Manila / Luzon / Visayas / Mindanao, each linking to its page with an office count.
export function PlaceLinks({ places, locale, href }: { places: (Place & { count: number })[]; locale: Locale; href: (slug: string) => string }) {
  const c = OFFICE_COPY[locale];
  const groups = (['Metro Manila', 'Luzon', 'Visayas', 'Mindanao'] as const).map((g) => ({ g, items: places.filter((p) => p.group === g) })).filter((x) => x.items.length);
  return (
    <div className="grid gap-6">
      {groups.map(({ g, items }) => (
        <section key={g}>
          <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">{GROUP_NAMES[g][locale]}</h3>
          <ul className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))] gap-x-4">
            {items.map((p) => (
              <li key={p.slug}>
                <Link href={href(p.slug)} className="flex min-h-10 items-baseline justify-between gap-2 border-b border-border/60 py-1.5 hover:text-primary">
                  <span className="font-medium text-primary underline decoration-primary/30 underline-offset-4">{p.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{c.offices(p.count)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
