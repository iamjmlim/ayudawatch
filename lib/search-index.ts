import type { Locale } from './i18n';
import { GUIDES } from './guides';
import { CALCULATORS } from './calculators';
import { TABLES } from './tables';
import { LIFE_EVENTS } from './life-events';
import { AGENCIES, OFFICES, getAgency, getPlace, placesWithCounts } from './offices';
import { OFFICE_COPY } from './offices/copy';

// The site-wide search index: everything a reader might look for, as compact rows.
// g = group, t = title, s = subtitle (also searched), h = link.
export type SearchGroup = 'guide' | 'tool' | 'page' | 'office';
export type SearchRow = { g: SearchGroup; t: string; s: string; h: string };

export function buildSearchIndex(lang: Locale): SearchRow[] {
  const p = (path: string) => `/${lang}${path}`;
  const fil = lang === 'fil';
  const rows: SearchRow[] = [];

  for (const g of GUIDES) rows.push({ g: 'guide', t: g[lang].title, s: g[lang].description, h: p(`/guides/${g.slug}`) });
  for (const e of LIFE_EVENTS) rows.push({ g: 'guide', t: e[lang].title, s: e[lang].description, h: p(`/life-events/${e.slug}`) });

  for (const c of CALCULATORS) rows.push({ g: 'tool', t: c[lang].title, s: c[lang].description, h: p(`/calculators/${c.slug}`) });
  for (const t of TABLES) rows.push({ g: 'tool', t: t[lang].title, s: t[lang].description, h: p(`/tables/${t.slug}`) });

  const pages: [string, string, string][] = [
    ['/deadlines', fil ? 'Mga deadline: SSS, PhilHealth, BIR at 13th month pay' : 'Deadlines: SSS, PhilHealth, BIR and 13th month pay', fil ? 'Kailan magbabayad at magfa-file' : 'When to pay and file'],
    ['/which-benefits', fil ? 'Anong benepisyo ang puwede sa akin?' : 'Which benefits can I get?', fil ? 'Checker ng benepisyo' : 'Benefit checker'],
    ['/walang-pasok', fil ? 'Walang pasok: suspensyon ng klase at trabaho' : 'Walang pasok: class and work suspensions', fil ? 'Suspensyon ng klase' : 'Class suspensions'],
    ['/holidays/2026', fil ? 'Mga holiday sa 2026' : 'Philippine holidays 2026', fil ? 'Regular at special na holiday' : 'Regular and special holidays, long weekends'],
    ['/holidays/2027', fil ? 'Mga holiday sa 2027' : 'Philippine holidays 2027', fil ? 'Regular at special na holiday' : 'Regular and special holidays, long weekends'],
    ['/offices', OFFICE_COPY[lang].indexTitle, OFFICE_COPY[lang].finder],
    ['/contact', fil ? 'Makipag-ugnayan sa AyudaWatch' : 'Contact AyudaWatch', ''],
    ['/about', fil ? 'Paano gumagana ang AyudaWatch' : 'How AyudaWatch works', ''],
  ];
  for (const [path, t, s] of pages) rows.push({ g: 'page', t, s, h: p(path) });

  // Offices: each agency's list, each place's list, then every office (agency and place in the subtitle,
  // so "NBI Cebu" or "SSS Makati" finds them).
  for (const a of AGENCIES) rows.push({ g: 'office', t: a[lang].plural.charAt(0).toUpperCase() + a[lang].plural.slice(1), s: OFFICE_COPY[lang].finder, h: p(`/offices/${a.slug}`) });
  for (const pl of placesWithCounts()) rows.push({ g: 'office', t: OFFICE_COPY[lang].placeTitle(pl.name).split(':')[0], s: OFFICE_COPY[lang].offices(pl.count), h: p(`/offices/in/${pl.slug}`) });
  for (const o of OFFICES) {
    const a = getAgency(o.agency);
    const pl = getPlace(o.place);
    rows.push({ g: 'office', t: o.name, s: [pl?.name, o.address, a?.name].filter(Boolean).join(' · '), h: p(`/offices/${o.agency}/${o.place}#${o.id}`) });
  }
  return rows;
}
