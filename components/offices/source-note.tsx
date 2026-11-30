import { ExternalLink, ShieldCheck } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import type { Agency } from '@/lib/offices';
import { OFFICES_CHECKED_ON } from '@/lib/offices';
import { OFFICE_COPY } from '@/lib/offices/copy';

// The official list(s) the offices on a page come from, when they were checked, and a reminder to confirm.
export function SourceNote({ agencies, locale }: { agencies: Agency[]; locale: Locale }) {
  const c = OFFICE_COPY[locale];
  const date = new Intl.DateTimeFormat(locale === 'fil' ? 'fil-PH' : 'en-PH', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' }).format(
    new Date(`${OFFICES_CHECKED_ON}T00:00:00Z`),
  );
  return (
    <aside className="mt-6 rounded-lg border border-border bg-paper px-5 py-4 text-sm">
      <p className="flex items-center gap-2 font-semibold">
        <ShieldCheck className="size-4 text-primary" aria-hidden />
        {c.checked(date)}
      </p>
      <ul className="mt-2 space-y-1">
        {agencies.map((a) => (
          <li key={a.slug}>
            <span className="text-muted-foreground">{c.source}: </span>
            <a href={a.source.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
              {a.source.name}
              <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 leading-relaxed text-muted-foreground">{c.verify}</p>
    </aside>
  );
}
