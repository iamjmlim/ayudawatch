import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { hreflang } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';
import { breadcrumbs, graph } from '@/lib/structured-data';
import { JsonLd } from '@/components/site/json-ld';
import { SssUpcoming } from '@/components/deadlines/sss-upcoming';

// Payment and filing deadlines for individuals. Sources, read 2026-12-01:
// - SSS self-employed rule: https://www.sss.gov.ph/self-employed/
// - SSS land-based OFW schedule: https://www.sss.gov.ph/ofw-member/
// - BIR individual returns: BIR Tax Reminder calendar (https://www.bir.gov.ph/Tax-Reminder), 2026 entries;
//   the 2027 calendar was not posted yet.
// - 13th month pay: the site's 13th month guide (DOLE Labor Advisory No. 21, s. 2026).
// PhilHealth and Pag-IBIG are not listed: no current official page stating their deadlines was found.

const CHECKED = '2026-12-01';

const COPY = {
  en: {
    nav: 'Deadlines',
    title: 'Payment and filing deadlines: SSS, BIR and 13th month pay',
    description: 'When to pay SSS contributions as a self-employed member or OFW, when individuals file BIR income tax returns, and the 13th month pay deadline, from the official sources.',
    intro: 'Deadlines for individuals, from each agency’s own pages. Bookmark this page: it shows the next SSS due dates every time you open it.',
    sss: 'SSS contributions (self-employed)',
    sssText: 'Pay monthly or quarterly using a Payment Reference Number (PRN) from My.SSS. The deadline is the last day of the month after the month you are paying for. If that falls on a Saturday, Sunday or a national holiday, you can pay on the next working day.',
    sssNote: 'The dates below already move weekend deadlines to Monday. Check holidays on the SSS website.',
    ofw: 'SSS contributions (land-based OFWs)',
    ofwRows: [
      ['January to September', 'December 31 of the same year'],
      ['October to December', 'January 31 of the following year'],
    ],
    ofwNote: 'If the deadline falls on a weekend or a Philippine holiday, you can pay on the next working day.',
    bir: 'BIR income tax returns (individuals)',
    birRows: [
      ['Annual income tax return (BIR Forms 1700, 1701, 1701-MS, 1701A)', 'April 15, for the previous year'],
      ['Quarterly income tax return (BIR Form 1701Q), 1st quarter', 'May 15'],
      ['Quarterly income tax return, 2nd quarter', 'August 15'],
      ['Quarterly income tax return, 3rd quarter', 'November 15'],
    ],
    birNote: 'From the BIR Tax Reminder calendar for 2026. The 2027 calendar has not been posted yet; check it for the exact dates.',
    thirteenth: '13th month pay',
    thirteenthText: 'For 2026, employers must pay 13th month pay on or before December 24, 2026.',
    thirteenthLink: 'How 13th month pay is computed',
    others: 'PhilHealth and Pag-IBIG deadlines are not listed yet: we have not found a current official page stating them.',
    checked: 'Checked against the official pages on December 1, 2026',
    sources: 'Official sources',
    happen: 'Payment for',
    due: 'Deadline',
  },
  fil: {
    nav: 'Mga deadline',
    title: 'Mga deadline sa pagbabayad at pag-file: SSS, BIR at 13th month pay',
    description: 'Kailan magbabayad ng hulog sa SSS bilang self-employed o OFW, kailan magfa-file ng income tax return sa BIR, at ang deadline ng 13th month pay, mula sa mga opisyal na source.',
    intro: 'Mga deadline para sa indibidwal, mula sa sariling pahina ng bawat ahensya. I-bookmark ang pahinang ito: ipinapakita nito ang susunod na deadline sa SSS tuwing bubuksan mo.',
    sss: 'Hulog sa SSS (self-employed)',
    sssText: 'Magbayad buwan-buwan o kada quarter gamit ang Payment Reference Number (PRN) mula sa My.SSS. Ang deadline ay ang huling araw ng buwan pagkatapos ng buwang binabayaran mo. Kapag tumapat ito sa Sabado, Linggo o national holiday, puwedeng magbayad sa susunod na working day.',
    sssNote: 'Inilipat na sa Lunes ang mga deadline na tumapat sa weekend sa ibaba. Tingnan ang mga holiday sa website ng SSS.',
    ofw: 'Hulog sa SSS (land-based OFW)',
    ofwRows: [
      ['Enero hanggang Setyembre', 'Disyembre 31 ng parehong taon'],
      ['Oktubre hanggang Disyembre', 'Enero 31 ng susunod na taon'],
    ],
    ofwNote: 'Kapag tumapat sa weekend o holiday sa Pilipinas ang deadline, puwedeng magbayad sa susunod na working day.',
    bir: 'Income tax return sa BIR (indibidwal)',
    birRows: [
      ['Annual income tax return (BIR Form 1700, 1701, 1701-MS, 1701A)', 'Abril 15, para sa nakaraang taon'],
      ['Quarterly income tax return (BIR Form 1701Q), 1st quarter', 'Mayo 15'],
      ['Quarterly income tax return, 2nd quarter', 'Agosto 15'],
      ['Quarterly income tax return, 3rd quarter', 'Nobyembre 15'],
    ],
    birNote: 'Mula sa Tax Reminder calendar ng BIR para sa 2026. Hindi pa naipo-post ang calendar para sa 2027; tingnan ito para sa eksaktong petsa.',
    thirteenth: '13th month pay',
    thirteenthText: 'Para sa 2026, dapat ibigay ng employer ang 13th month pay sa o bago ang Disyembre 24, 2026.',
    thirteenthLink: 'Paano kinukuwenta ang 13th month pay',
    others: 'Hindi pa nakalista ang deadline ng PhilHealth at Pag-IBIG: wala pa kaming nakitang kasalukuyang opisyal na pahina na nagsasabi nito.',
    checked: 'Sinuri laban sa mga opisyal na pahina noong Disyembre 1, 2026',
    sources: 'Mga opisyal na source',
    happen: 'Bayad para sa',
    due: 'Deadline',
  },
} satisfies Record<Locale, unknown>;

const SOURCES = [
  { name: 'SSS: Self-employed members', url: 'https://www.sss.gov.ph/self-employed/' },
  { name: 'SSS: OFW members', url: 'https://www.sss.gov.ph/ofw-member/' },
  { name: 'BIR: Tax Reminder calendar', url: 'https://www.bir.gov.ph/Tax-Reminder' },
];

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const c = COPY[lang];
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: `/${lang}/deadlines`, languages: hreflang({ en: '/en/deadlines', fil: '/fil/deadlines' }) },
  };
}

function Table({ head, rows }: { head: [string, string]; rows: string[][] }) {
  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-paper text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-2 font-medium">{head[0]}</th>
            <th scope="col" className="px-4 py-2 font-medium">{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a} className="border-t border-border">
              <td className="px-4 py-2.5">{a}</td>
              <td className="px-4 py-2.5 font-medium">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

async function Body({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = COPY[lang];
  const h2 = 'mt-10 font-serif text-2xl font-semibold tracking-tight';
  return (
    <article className="mx-auto max-w-2xl py-10">
      <JsonLd data={graph(breadcrumbs(lang, [['AyudaWatch', ''], [c.nav, '/deadlines']]))} />
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-balance">{c.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{c.intro}</p>

      <aside className="mt-6 rounded-lg border border-border bg-paper px-5 py-4 text-sm">
        <p className="flex items-center gap-2 font-semibold">
          <ShieldCheck className="size-4 text-primary" aria-hidden />
          <time dateTime={CHECKED}>{c.checked}</time>
        </p>
        <ul className="mt-2 space-y-1">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                {s.name}
                <ExternalLink className="size-3.5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <h2 className={h2}>{c.sss}</h2>
      <p className="mt-2 leading-relaxed text-pretty">{c.sssText}</p>
      <SssUpcoming locale={lang} />
      <p className="mt-2 text-sm text-muted-foreground">{c.sssNote}</p>

      <h2 className={h2}>{c.ofw}</h2>
      <Table head={[c.happen, c.due]} rows={c.ofwRows} />
      <p className="mt-2 text-sm text-muted-foreground">{c.ofwNote}</p>

      <h2 className={h2}>{c.bir}</h2>
      <Table head={[lang === 'fil' ? 'Return' : 'Return', c.due]} rows={c.birRows} />
      <p className="mt-2 text-sm text-muted-foreground">{c.birNote}</p>

      <h2 className={h2}>{c.thirteenth}</h2>
      <p className="mt-2 leading-relaxed text-pretty">{c.thirteenthText}</p>
      <p className="mt-2">
        <Link href={`/${lang}/guides/thirteenth-month-pay`} className="inline-flex min-h-10 items-center font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
          {c.thirteenthLink}
        </Link>
      </p>

      <p className="mt-10 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">{c.others}</p>
    </article>
  );
}

export default function DeadlinesPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={null}>
      <Body params={params} />
    </Suspense>
  );
}

