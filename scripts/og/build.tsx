// Draws every share card once, before the build, into public/og/<lang>/... (git-ignored).
// Run automatically by `npm run build` (prebuild); by hand: npm run og
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { CALCULATORS } from '@/lib/calculators';
import { GUIDES } from '@/lib/guides';
import { HOLIDAYS_BY_YEAR, longWeekends } from '@/lib/holiday-pay';
import { LOCALES } from '@/lib/i18n';
import { ogCard, ogHome } from '@/lib/og-card';
import { ogImagePath } from '@/lib/og-images';
import { CALCULATOR_HIGHLIGHTS, GUIDE_HIGHLIGHTS, TABLE_HIGHLIGHTS } from '@/lib/share-highlights';
import { TABLES } from '@/lib/tables';

const OUT = join(process.cwd(), 'public');
let count = 0;

async function save(path: string, image: Response) {
  const file = join(OUT, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, Buffer.from(await image.arrayBuffer()));
  count++;
}

for (const lang of LOCALES) {
  const fil = lang === 'fil';
  const L = fil ? 'fil' : 'en';

  await save(ogImagePath(lang), await ogHome(fil));

  for (const g of GUIDES) {
    const text = g[L];
    await save(
      ogImagePath(lang, 'guides', g.slug),
      await ogCard({ kicker: fil ? 'GABAY' : 'GUIDE', title: text.title, subtitle: text.description, fil, highlight: GUIDE_HIGHLIGHTS[g.slug]?.[L] }),
    );
  }

  for (const c of CALCULATORS) {
    const text = c[L];
    await save(
      ogImagePath(lang, 'calculators', c.slug),
      await ogCard({ kicker: fil ? 'LIBRENG CALCULATOR' : 'FREE CALCULATOR', title: text.title, subtitle: text.description, fil, highlight: CALCULATOR_HIGHLIGHTS[c.slug]?.[L] }),
    );
  }

  for (const t of TABLES) {
    await save(
      ogImagePath(lang, 'tables', t.slug),
      await ogCard({ kicker: fil ? 'TALAAN' : 'TABLE', title: t[L].title, fil, highlight: TABLE_HIGHLIGHTS[t.slug]?.[L] }),
    );
  }

  for (const year of Object.keys(HOLIDAYS_BY_YEAR)) {
    const runs = longWeekends(year);
    const day = (iso: string) =>
      new Intl.DateTimeFormat(fil ? 'fil-PH' : 'en-PH', { timeZone: 'UTC', month: 'short', day: 'numeric' }).format(new Date(`${iso}T00:00:00Z`));
    // The three longest breaks, in calendar order.
    const top = [...runs]
      .sort((a, b) => b.days - a.days || a.start.localeCompare(b.start))
      .slice(0, 3)
      .sort((a, b) => a.start.localeCompare(b.start));
    const facts = top.map((r) => `${day(r.start)} – ${day(r.end)} · ${r.days} ${fil ? 'araw' : 'days'}`);
    await save(
      ogImagePath(lang, 'holidays', year),
      await ogCard({
        kicker: fil ? 'MGA HOLIDAY' : 'HOLIDAYS',
        title: fil ? `Mga holiday sa Pilipinas ${year} at mga long weekend` : `Philippine holidays ${year} and long weekends`,
        fil,
        highlight: runs.length ? { big: { value: String(runs.length), label: fil ? `long weekend sa ${year}` : `long weekends in ${year}` }, facts } : undefined,
      }),
    );
  }
}

console.log(`✓ ${count} share cards in public/og`);
