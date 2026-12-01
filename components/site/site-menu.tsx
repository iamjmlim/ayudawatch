'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export type MenuGroup = { heading: string; links: { href: string; label: string }[] };

// The "every page" menu: a panel that drops below the header with all sections grouped by task.
// It closes on navigation, Escape, or a click outside, and returns focus to its button.
export function SiteMenu({ label, closeLabel, groups }: { label: string; closeLabel: string; groups: MenuGroup[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    panelRef.current?.querySelector('a')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="ml-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 border-b-2 border-transparent px-1 text-sm font-medium text-foreground transition-colors hover:border-highlight/60 aria-expanded:border-highlight"
      >
        {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
        {open ? closeLabel : label}
      </button>
      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 border-b border-border bg-background shadow-[0_12px_24px_-12px_rgb(0_0_0/0.25)]"
      >
        <div className="mx-auto grid max-h-[calc(100dvh-9rem)] max-w-5xl gap-x-10 gap-y-7 overflow-y-auto px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {groups.map((g) => (
            <section key={g.heading} aria-label={g.heading}>
              <h2 className="font-serif text-lg font-semibold tracking-tight">{g.heading}</h2>
              <ul className={g.links.length > 5 ? 'mt-2 grid grid-cols-2 gap-x-4 sm:grid-cols-1' : 'mt-2'}>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={pathname === l.href ? 'page' : undefined}
                      className="flex min-h-10 items-center text-[0.9375rem] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
