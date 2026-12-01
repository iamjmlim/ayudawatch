'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ChevronRight, Search } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import type { SearchGroup, SearchRow } from '@/lib/search-index';

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const COPY = {
  en: {
    label: 'Search AyudaWatch',
    placeholder: 'e.g. SSS maternity, NBI Cebu, passport',
    loading: 'Loading…',
    error: 'Search could not load. Check your connection and try again.',
    none: (q: string) => `Nothing found for “${q}”. Try fewer or different words.`,
    hint: 'Search guides, calculators, deadlines and over 1,000 government offices.',
    groups: { guide: 'Guides and checklists', tool: 'Calculators and tables', page: 'Pages', office: 'Government offices' } as Record<SearchGroup, string>,
    more: (n: number) => `${n} more offices. Add a city or province to narrow the list.`,
    count: (n: number) => (n === 1 ? '1 result' : `${n} results`),
  },
  fil: {
    label: 'Maghanap sa AyudaWatch',
    placeholder: 'hal. SSS maternity, NBI Cebu, passport',
    loading: 'Naglo-load…',
    error: 'Hindi ma-load ang search. Tingnan ang koneksyon at subukan ulit.',
    none: (q: string) => `Walang nakita para sa “${q}”. Subukan ang mas kaunti o ibang salita.`,
    hint: 'Maghanap ng gabay, calculator, deadline at mahigit 1,000 opisina ng gobyerno.',
    groups: { guide: 'Mga gabay at checklist', tool: 'Mga calculator at table', page: 'Mga pahina', office: 'Mga opisina ng gobyerno' } as Record<SearchGroup, string>,
    more: (n: number) => `${n} pang opisina. Magdagdag ng lungsod o probinsya para paliitin ang listahan.`,
    count: (n: number) => `${n} resulta`,
  },
};

const ORDER: SearchGroup[] = ['guide', 'tool', 'page', 'office'];
const OFFICE_LIMIT = 15;

export function SiteSearch({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const id = useId();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [rows, setRows] = useState<SearchRow[] | null>(null);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    fetch(`/api/search-index/${locale}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setRows)
      .catch(() => setFailed(true));
  }, [locale]);

  // Keep the query in the address bar so a search can be shared or reopened.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (q.trim()) url.searchParams.set('q', q.trim());
    else url.searchParams.delete('q');
    window.history.replaceState(null, '', url);
  }, [q]);

  const index = useMemo(() => rows?.map((r) => ({ r, title: fold(r.t), rest: fold(r.s) })) ?? [], [rows]);
  const words = fold(q).split(/\s+/).filter(Boolean);
  const results = useMemo(() => {
    if (!words.length) return [];
    return index
      .filter(({ title, rest }) => words.every((w) => title.includes(w) || rest.includes(w)))
      .map(({ r, title }) => ({ r, score: words.filter((w) => title.includes(w)).length * 2 + (title.startsWith(words[0]) ? 1 : 0) }))
      .sort((a, b) => b.score - a.score)
      .map(({ r }) => r);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, q]);

  const grouped = ORDER.map((g) => ({ g, items: results.filter((r) => r.g === g) })).filter((x) => x.items.length);

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="grid grid-cols-[minmax(0,1fr)] gap-2">
        <label htmlFor={id} className="sr-only">
          {c.label}
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            ref={inputRef}
            id={id}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={c.placeholder}
            enterKeyHint="search"
            autoComplete="off"
            className="h-13 w-full min-w-0 rounded-lg border border-input bg-card pr-4 pl-11 text-lg outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
          />
        </div>
      </form>

      <div aria-live="polite" className="mt-6">
        {failed ? (
          <p className="text-muted-foreground">{c.error}</p>
        ) : !words.length ? (
          <p className="text-muted-foreground">{c.hint}</p>
        ) : !rows ? (
          <p className="text-muted-foreground">{c.loading}</p>
        ) : results.length === 0 ? (
          <p className="text-muted-foreground">{c.none(q.trim())}</p>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">{c.count(results.length)}</p>
            {grouped.map(({ g, items }) => {
              const shown = g === 'office' ? items.slice(0, OFFICE_LIMIT) : items;
              return (
                <section key={g} className="mt-6" aria-labelledby={`${id}-${g}`}>
                  <h2 id={`${id}-${g}`} className="border-b border-border pb-2 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                    {c.groups[g]}
                  </h2>
                  <ul className="divide-y divide-border">
                    {shown.map((r) => (
                      <li key={r.h}>
                        <Link href={r.h} className="group flex min-h-14 items-center gap-3 py-3">
                          <span className="min-w-0 flex-1">
                            <span className="block font-medium text-primary underline decoration-primary/0 underline-offset-4 group-hover:decoration-primary">{r.t}</span>
                            {r.s && <span className="mt-0.5 line-clamp-2 block text-sm leading-relaxed text-muted-foreground">{r.s}</span>}
                          </span>
                          <ChevronRight className="size-4 shrink-0 text-primary" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {items.length > shown.length && <p className="mt-2 text-sm text-muted-foreground">{c.more(items.length - shown.length)}</p>}
                </section>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
