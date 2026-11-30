'use client';

import Link from 'next/link';
import { useId, useMemo, useState } from 'react';
import { Search } from 'lucide-react';

export type SearchItem = { id: string; name: string; place: string; address: string; href: string };

// Instant search over an agency's offices: matches every typed word against name, place and address.
export function OfficeSearch({ items, label, empty }: { items: SearchItem[]; label: string; empty: string }) {
  const id = useId();
  const [q, setQ] = useState('');
  const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const index = useMemo(() => items.map((it) => ({ it, text: fold(`${it.name} ${it.place} ${it.address}`) })), [items]);
  const words = fold(q).split(/\s+/).filter(Boolean);
  const results = words.length ? index.filter(({ text }) => words.every((w) => text.includes(w))).map(({ it }) => it) : [];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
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
      {words.length > 0 && (
        <div aria-live="polite">
          {results.length === 0 ? (
            <p className="text-sm text-muted-foreground">{empty}</p>
          ) : (
            <ul className="divide-y divide-border rounded-lg border border-border">
              {results.slice(0, 25).map((r) => (
                <li key={r.id}>
                  <Link href={r.href} className="block px-4 py-3 hover:bg-paper">
                    <span className="block font-medium text-primary">{r.name}</span>
                    <span className="block text-sm text-muted-foreground">
                      {r.place} · {r.address}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
