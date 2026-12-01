'use client';

import { useId, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { LinkCard } from './link-card';

type Item = { href: string; title: string; description: string };
export type GuideGroup = { id: string; heading: string; items: Item[] };

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// All guides, grouped by topic, with an instant search (every typed word must match) and jump links to each topic.
export function GuideFinder({ groups, label, empty, topicsLabel }: { groups: GuideGroup[]; label: string; empty: string; topicsLabel: string }) {
  const id = useId();
  const [q, setQ] = useState('');
  const index = useMemo(() => groups.flatMap((g) => g.items.map((it) => ({ it, text: fold(`${it.title} ${it.description} ${g.heading}`) }))), [groups]);
  const words = fold(q).split(/\s+/).filter(Boolean);
  const results = words.length ? index.filter(({ text }) => words.every((w) => text.includes(w))).map(({ it }) => it) : null;

  return (
    <>
      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-2">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id={id}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-transparent pr-3 pl-9 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
            autoComplete="off"
          />
        </div>
      </div>

      {results ? (
        <div aria-live="polite" className="mt-6">
          {results.length === 0 ? (
            <p className="text-muted-foreground">{empty}</p>
          ) : (
            <ul className="grid gap-3">
              {results.map((r) => (
                <li key={r.href}>
                  <LinkCard href={r.href} title={r.title} description={r.description} />
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <>
          <nav aria-label={topicsLabel} className="mt-5">
            <ul className="flex flex-wrap gap-2">
              {groups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="inline-flex min-h-9 items-center rounded-full border border-border px-3.5 text-sm hover:border-primary/50 hover:text-primary"
                  >
                    {g.heading} <span className="ml-1.5 text-xs text-muted-foreground tabular-nums">{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {groups.map((g) => (
            <section key={g.id} id={g.id} className="mt-10 scroll-mt-20" aria-labelledby={`${g.id}-h`}>
              <h2 id={`${g.id}-h`} className="border-b border-border pb-2 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                {g.heading}
              </h2>
              <ul className="mt-4 grid gap-3">
                {g.items.map((it) => (
                  <li key={it.href}>
                    <LinkCard href={it.href} title={it.title} description={it.description} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      )}
    </>
  );
}
