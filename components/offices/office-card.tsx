import { Clock, ExternalLink, Mail, Map, MapPin, Navigation, Phone } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import { TYPE_NAMES, directionsUrl, dialable, type Office } from '@/lib/offices';

const T = {
  en: { directions: 'Directions', hours: 'Hours', call: 'Call', covers: 'Covers' },
  fil: { directions: 'Direksiyon', hours: 'Oras', call: 'Tawagan', covers: 'Sakop' },
};

// One office: name, type, address, hours, tap-to-call numbers, emails and a directions link.
export function OfficeCard({ office: o, locale, headingLevel = 'h3' }: { office: Office; locale: Locale; headingLevel?: 'h2' | 'h3' }) {
  const t = T[locale];
  const H = headingLevel;
  const calls = o.phones.flatMap(dialable);
  return (
    <article className="rounded-lg border border-border bg-card px-4 py-4 sm:px-5" id={o.id}>
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <H className="font-serif text-lg leading-snug font-semibold sm:text-xl">{o.name}</H>
        <span className="rounded-full bg-paper px-2.5 py-0.5 text-xs font-medium text-muted-foreground">{TYPE_NAMES[o.type]?.[locale] ?? o.type}</span>
      </div>

      <p className="mt-2 flex gap-2 text-sm leading-relaxed">
        <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
        <span>{o.address}</span>
      </p>

      {o.covers && (
        <p className="mt-1.5 flex gap-2 text-sm leading-relaxed">
          <Map className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <span>
            <span className="font-medium">{t.covers}: </span>
            {o.covers}
          </span>
        </p>
      )}

      {o.hours && o.hours.length > 0 && (
        <p className="mt-1.5 flex gap-2 text-sm leading-relaxed">
          <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <span>
            <span className="sr-only">{t.hours}: </span>
            {o.hours.join('; ')}
          </span>
        </p>
      )}

      {o.phones.length > 0 && (
        <p className="mt-1.5 flex gap-2 text-sm leading-relaxed">
          <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <span>{o.phones.join('; ')}</span>
        </p>
      )}

      {o.emails.length > 0 && (
        <ul className="mt-1.5 space-y-1 text-sm">
          {o.emails.map((e) => (
            <li key={e.email} className="flex min-w-0 gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span className="min-w-0">
                {e.label && <span className="text-muted-foreground">{e.label}: </span>}
                <a href={`mailto:${e.email}`} className="break-all text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                  {e.email}
                </a>
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {calls.slice(0, 2).map((c) => (
          <a
            key={c.tel}
            href={`tel:${c.tel}`}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-primary/40 px-3 text-sm font-medium text-primary hover:border-primary"
          >
            <Phone className="size-4" aria-hidden />
            {t.call} {c.label}
          </a>
        ))}
        <a
          href={directionsUrl(o)}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-primary/40 px-3 text-sm font-medium text-primary hover:border-primary"
        >
          <Navigation className="size-4" aria-hidden />
          {t.directions}
          <ExternalLink className="size-3.5" aria-hidden />
        </a>
      </div>
    </article>
  );
}
