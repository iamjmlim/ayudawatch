import Link from 'next/link';
import { Banknote, CalendarClock, Calculator, House, ListChecks, MapPin, Signpost, Wallet } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

// A row of shortcuts to the site's tools, shown above the news on the home page.
// The three most-searched tools come right after the office finder.
const LINKS = [
  { path: '/offices', Icon: MapPin, en: 'Find an office', fil: 'Hanapin ang opisina' },
  { path: '/calculators/pagibig-housing-loan', Icon: House, en: 'Pag-IBIG housing loan', fil: 'Pag-IBIG housing loan' },
  { path: '/calculators/sss-salary-loan', Icon: Banknote, en: 'SSS salary loan', fil: 'SSS salary loan' },
  { path: '/guides/minimum-wage', Icon: Wallet, en: 'Minimum wage', fil: 'Minimum wage' },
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
