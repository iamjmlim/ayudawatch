import Link from 'next/link';
import { Search } from 'lucide-react';
import { CATEGORY_SLUGS, getDictionary, type Locale } from '@/lib/i18n';
import { getActiveCategories } from '@/lib/news';
import { LangSwitch } from './lang-switch';
import { ThemeToggle } from './theme-toggle';
import { SectionNav } from './section-nav';
import { SiteMenu, type MenuGroup } from './site-menu';
import { OFFICE_COPY } from '@/lib/offices/copy';
import { AGENCIES } from '@/lib/offices';
import { LIFE_COPY } from '@/lib/life-events';

const MENU_COPY = {
  en: {
    menu: 'Menu',
    close: 'Close',
    search: 'Search',
    news: 'News',
    tools: 'Guides and tools',
    offices: 'Government offices',
    site: 'About AyudaWatch',
    deadlines: 'Deadlines',
    tables: 'Contribution tables',
    holidays: (y: number) => `Holidays ${y}`,
    allOffices: 'All offices',
    contact: 'Contact',
    privacy: 'Privacy',
  },
  fil: {
    menu: 'Menu',
    close: 'Isara',
    search: 'Maghanap',
    news: 'Balita',
    tools: 'Mga gabay at tool',
    offices: 'Mga opisina ng gobyerno',
    site: 'Tungkol sa AyudaWatch',
    deadlines: 'Mga deadline',
    tables: 'Mga contribution table',
    holidays: (y: number) => `Mga holiday ${y}`,
    allOffices: 'Lahat ng opisina',
    contact: 'Makipag-ugnayan',
    privacy: 'Privacy',
  },
};

export async function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const m = MENU_COPY[locale];
  const active = new Set(await getActiveCategories().catch(() => [...CATEGORY_SLUGS]));
  const p = (path: string) => `/${locale}${path}`;

  // The tabs: the places people go most. Everything else is one tap away in the menu.
  const items = [
    { href: p(''), label: t.navTop },
    { href: p('/guides'), label: t.guides },
    { href: p('/life-events'), label: LIFE_COPY[locale].nav },
    { href: p('/calculators'), label: t.calculators },
    { href: p('/offices'), label: OFFICE_COPY[locale].nav },
    { href: p('/deadlines'), label: m.deadlines },
    { href: p('/walang-pasok'), label: t.suspensions },
  ];

  // Every section, grouped by what the reader is trying to do. News topics only appear when they have recent stories.
  const groups: MenuGroup[] = [
    {
      heading: m.tools,
      links: [
        { href: p('/guides'), label: t.guides },
        { href: p('/life-events'), label: LIFE_COPY[locale].nav },
        { href: p('/which-benefits'), label: t.checkerTitle },
        { href: p('/calculators'), label: t.calculatorsTitle },
        { href: p('/calculators#contribution-tables'), label: m.tables },
        { href: p('/deadlines'), label: m.deadlines },
        { href: p('/holidays/2026'), label: m.holidays(2026) },
        { href: p('/holidays/2027'), label: m.holidays(2027) },
      ],
    },
    {
      heading: m.offices,
      links: [{ href: p('/offices'), label: m.allOffices }, ...AGENCIES.map((a) => ({ href: p(`/offices/${a.slug}`), label: a[locale].short }))],
    },
    {
      heading: m.news,
      links: [
        { href: p(''), label: t.navTop },
        { href: p('/walang-pasok'), label: t.suspensions },
        ...CATEGORY_SLUGS.filter((c) => active.has(c)).map((c) => ({ href: p(`/${c}`), label: t.categories[c] })),
      ],
    },
    {
      heading: m.site,
      links: [
        { href: p('/about'), label: t.about },
        { href: p('/corrections'), label: t.corrections },
        { href: p('/contact'), label: m.contact },
        { href: p('/privacy'), label: m.privacy },
      ],
    },
  ];

  return (
    <header className="relative border-b border-border bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 pt-4 pb-2 sm:px-6 sm:pt-5">
        <Link href={p('')} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
          <span className="font-serif text-3xl leading-none font-semibold tracking-tight sm:text-4xl">
            Ayuda<span className="text-primary">Watch</span>
          </span>
          <span className="mt-1 text-[0.8125rem] text-muted-foreground sm:mt-0 sm:text-sm">{t.tagline}</span>
        </Link>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href={p('/search')}
            aria-label={m.search}
            title={m.search}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <Search className="size-5" aria-hidden />
          </Link>
          <ThemeToggle label={t.themeToggle} />
          <LangSwitch label={t.switchLanguage} ariaLabel={t.switchLanguageLabel} />
        </div>
      </div>
      <div className="mx-auto flex max-w-5xl items-stretch pr-4 sm:pr-6">
        <SectionNav items={items} label={t.navLabel} />
        <SiteMenu label={m.menu} closeLabel={m.close} groups={groups} />
      </div>
    </header>
  );
}
