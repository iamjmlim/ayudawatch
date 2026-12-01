import Link from 'next/link';
import { CalendarClock, Calculator, ListChecks, MapPin, Signpost } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

// A row of shortcuts to the site's tools, shown above the news on the home page.
const LINKS = [
  { path: '/offices', Icon: MapPin, en: 'Find an office', fil: 'Hanapin ang opisina' },
  { path: '/deadlines', Icon: CalendarClock, en: 'Deadlines', fil: 'Mga deadline' },
  { path: '/life-events', Icon: Signpost, en: 'Life events', fil: 'Mga yugto ng buhay' },
  { path: '/calculators', Icon: Calculator, en: 'Calculators', fil: 'Mga calculator' },
  { path: '/which-benefits', Icon: ListChecks, en: 'Which benefits?', fil: 'Anong benepisyo?' },
] as const;

export function QuickLinks({ locale }: { locale: Locale }) {
  return (
    <nav aria-label={locale === 'fil' ? 'Mga shortcut' : 'Shortcuts'} className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
      <ul className="flex w-max gap-2 py-4 sm:w-auto sm:flex-wrap">
        {LINKS.map(({ path, Icon, en, fil }) => (
          <li key={path}>
            <Link
              href={`/${locale}${path}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium whitespace-nowrap hover:border-primary/50 hover:text-primary"
            >
              <Icon className="size-4 text-primary" aria-hidden />
              {locale === 'fil' ? fil : en}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
