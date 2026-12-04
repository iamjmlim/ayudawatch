// Posts newly published stories to the AyudaWatch Facebook Page, and removes
// posts whose story was later unpublished (corrections).
//
//   npm run facebook              -> post / remove for real
//   npm run facebook -- --dry-run -> print what it would post, touch nothing
//   npm run facebook -- --dry-run --guide -> preview the next weekly guide post
//
// Once a week (FB_GUIDE_DAY, default 1 = Monday, from FB_GUIDE_HOUR = 9 AM PHT)
// it posts one evergreen guide instead of a story, rotating through all guides.
//
// Settings (env):
//   FB_PAGE_ID, FB_PAGE_TOKEN   required; without them this step does nothing
//   SITE_URL                    public site address used in links
//   FB_DAILY_LIMIT=12           max posts per day (Philippine time)
//   FB_MIN_GAP_MINUTES=60       minimum time between posts
//   FB_LANG=fil                 post language (fil | en)

import { check, getDb } from './lib/db.ts';
import { firstSentences } from '../lib/excerpt.ts';
import { GUIDES } from '../lib/guides/index.ts';
import { CALCULATORS } from '../lib/calculators.ts';
import { LIFE_EVENTS } from '../lib/life-events.ts';

const DRY_RUN = process.argv.includes('--dry-run');
const PAGE_ID = process.env.FB_PAGE_ID;
const TOKEN = process.env.FB_PAGE_TOKEN;
const SITE_URL = (process.env.SITE_URL || 'https://ayudawatch.com').replace(/\/$/, '');
const DAILY_LIMIT = Number(process.env.FB_DAILY_LIMIT ?? 12);
const MIN_GAP_MINUTES = Number(process.env.FB_MIN_GAP_MINUTES ?? 60);
const LANG = process.env.FB_LANG === 'en' ? 'en' : 'fil';
const FRESH_HOURS = 6; // only post stories published in the last 6 hours
const GUIDE_DAY = Number(process.env.FB_GUIDE_DAY ?? 1); // weekday for the weekly guide post, 0 = Sunday (Philippine time)
const GUIDE_HOUR = Number(process.env.FB_GUIDE_HOUR ?? 9); // earliest hour for it, Philippine time
const FORCE_GUIDE = process.argv.includes('--guide'); // with --dry-run: preview the next guide post now
const GRAPH = 'https://graph.facebook.com';

const db = getDb();

class FacebookError extends Error {
  readonly code: number | null;
  constructor(message: string, code: number | null) {
    super(message);
    this.code = code;
  }
  // 190 = token expired/invalid, 10/200-299 = missing permission: needs your attention.
  get needsAttention() {
    return this.code === 190 || this.code === 10 || (this.code !== null && this.code >= 200 && this.code < 300);
  }
}

async function graph(method: 'POST' | 'DELETE', path: string, params: Record<string, string>) {
  const body = new URLSearchParams({ ...params, access_token: TOKEN! });
  const res = await fetch(`${GRAPH}/${path}`, { method, body, signal: AbortSignal.timeout(30_000) });
  const data = (await res.json().catch(() => ({}))) as { id?: string; success?: boolean; error?: { message: string; code: number } };
  if (!res.ok || data.error) {
    throw new FacebookError(`Facebook ${res.status}: ${data.error?.message ?? 'unknown error'}`, data.error?.code ?? null);
  }
  return data;
}

function philippineDayStart(): string {
  const now = new Date();
  const ph = new Date(now.getTime() + 8 * 3_600_000);
  ph.setUTCHours(0, 0, 0, 0);
  return new Date(ph.getTime() - 8 * 3_600_000).toISOString();
}

type Row = {
  id: string;
  slug: string;
  importance: number;
  published_at: string;
  summaries: { lang: string; headline: string; summary: string }[];
  articles: { removed_at: string | null; sources: { name: string } | null }[];
};

function postText(row: Row): { message: string; link: string } | null {
  const s = row.summaries.find((x) => x.lang === LANG) ?? row.summaries.find((x) => x.lang === 'en');
  if (!s) return null;
  const outlets = [...new Set(row.articles.filter((a) => !a.removed_at).map((a) => a.sources?.name).filter(Boolean))];
  const n = outlets.length;
  const reported = LANG === 'fil' ? `Iniulat ng ${n} outlet: ${outlets.join(', ')}` : `Reported by ${n} outlets: ${outlets.join(', ')}`;
  const cta = LANG === 'fil' ? 'Basahin ang buod at ang mga orihinal na ulat:' : 'Read the summary and the original reports:';
  const link = `${SITE_URL}/${s.lang}/story/${row.slug}`;
  return { message: `${s.headline}\n\n${firstSentences(s.summary, 1)}\n\n${reported}\n\n${cta} ${link}`, link };
}

async function removeUnpublished(stats: { removed: number }) {
  const rows = check(
    await db
      .from('stories')
      .select('id, fb_post_id')
      .eq('status', 'unpublished')
      .not('fb_post_id', 'is', null)
      .is('fb_removed_at', null)
      .limit(10),
    'load unpublished posts',
  ) as { id: string; fb_post_id: string }[];
  for (const r of rows) {
    console.log(`✗ removing Facebook post ${r.fb_post_id} (story unpublished)`);
    if (DRY_RUN) continue;
    try {
      await graph('DELETE', r.fb_post_id, {});
    } catch (err) {
      // Already deleted by hand (code 100) is fine; anything else is re-thrown.
      if (!(err instanceof FacebookError && err.code === 100)) throw err;
    }
    check(await db.from('stories').update({ fb_removed_at: new Date().toISOString() }).eq('id', r.id), 'mark removed');
    stats.removed++;
  }
}

// ---------- weekly evergreen post ----------
// Once a week (default Monday from 9 AM Philippine time) one guide or calculator is
// posted instead of a news story. The rotation alternates guide, calculator, guide…
// and the last item posted is remembered in settings.fb_guide_state.

type GuideState = { last_key?: string; last_slug?: string; last_posted_at?: string; last_post_id?: string };

type Evergreen = { key: string; message: string; link: string };

function guideItem(guide: (typeof GUIDES)[number]): Evergreen {
  const { message, link } = guideText(guide);
  return { key: `guide:${guide.slug}`, message, link };
}

function calculatorItem(calc: (typeof CALCULATORS)[number]): Evergreen {
  const t = calc[LANG];
  const link = `${SITE_URL}/${LANG}/calculators/${calc.slug}`;
  const lines =
    LANG === 'fil'
      ? [`CALCULATOR: ${t.title}`, t.description, `Subukan nang libre: ${link}`, 'Tantiya lamang ito. Hindi ito website ng gobyerno; laging kumpirmahin sa opisyal na ahensya.']
      : [`CALCULATOR: ${t.title}`, t.description, `Try it free: ${link}`, 'Estimates only. Not a government website; always confirm with the official agency.'];
  return { key: `calc:${calc.slug}`, message: lines.join('\n\n'), link };
}

/** The "Philippine holidays <year>" page with its long weekends. */
function holidaysItem(year: string): Evergreen {
  const link = `${SITE_URL}/${LANG}/holidays/${year}`;
  const lines =
    LANG === 'fil'
      ? [
          `MGA HOLIDAY SA ${year}: kumpletong listahan at mga long weekend`,
          `Lahat ng regular holiday at special non-working day sa ${year} mula sa opisyal na proklamasyon, kasama ang mga long weekend na puwedeng planuhin at ang holiday pay rates.`,
          `Tingnan dito: ${link}`,
          'Hindi ito website ng gobyerno. Laging kumpirmahin sa opisyal na ahensya.',
        ]
      : [
          `PHILIPPINE HOLIDAYS ${year}: complete list and long weekends`,
          `Every ${year} regular holiday and special non-working day from the official proclamation, with the long weekends you can plan around and the holiday pay rates.`,
          `See the list: ${link}`,
          'Not a government website. Always confirm with the official agency.',
        ];
  return { key: `page:holidays-${year}`, message: lines.join('\n\n'), link };
}

/** Guides and calculators interleaved: G1, C1, G2, C2, … then the remaining guides.
 *  The holidays page follows the holiday pay calculator. */
function rotation(): Evergreen[] {
  const items: Evergreen[] = [];
  for (let i = 0; i < Math.max(GUIDES.length, CALCULATORS.length); i++) {
    if (GUIDES[i]) items.push(guideItem(GUIDES[i]));
    if (CALCULATORS[i]) items.push(calculatorItem(CALCULATORS[i]));
    if (CALCULATORS[i]?.slug === 'holiday-pay') items.push(holidaysItem('2027'));
  }
  return items;
}

/** A life-event checklist page ("Starting your first job", …). */
function lifeEventItem(slug: string): Evergreen | undefined {
  const e = LIFE_EVENTS.find((x) => x.slug === slug);
  if (!e) return undefined;
  const t = e[LANG];
  const link = `${SITE_URL}/${LANG}/life-events/${slug}`;
  const lines =
    LANG === 'fil'
      ? [`CHECKLIST: ${t.title}`, t.description, `Tingnan ang checklist: ${link}`, 'Hindi ito website ng gobyerno. Laging kumpirmahin sa opisyal na ahensya.']
      : [`CHECKLIST: ${t.title}`, t.description, `See the checklist: ${link}`, 'Not a government website. Always confirm with the official agency.'];
  return { key: `life:${slug}`, message: lines.join('\n\n'), link };
}

/** The office finder for one agency (or all agencies). */
function officesItem(agency?: 'sss' | 'philhealth' | 'dfa' | 'bir' | 'psa' | 'lto' | 'nbi' | 'gsis' | 'dswd' | 'pagibig'): Evergreen {
  const link = `${SITE_URL}/${LANG}/offices${agency ? `/${agency}` : ''}`;
  const name = agency ? { sss: 'SSS', philhealth: 'PhilHealth', dfa: 'DFA', bir: 'BIR', psa: 'PSA', lto: 'LTO', nbi: 'NBI', gsis: 'GSIS', dswd: 'DSWD', pagibig: 'Pag-IBIG' }[agency] : '';
  const lines =
    LANG === 'fil'
      ? [
          agency ? `HANAPIN ANG PINAKAMALAPIT NA ${name} OFFICE` : 'HANAPIN ANG PINAKAMALAPIT NA OPISINA NG SSS, PHILHEALTH, DFA, BIR, PSA, LTO AT NBI',
          'Address, numero ng telepono, email at direksiyon ng bawat opisina, mula sa opisyal na listahan ng ahensya. Hanapin ayon sa lungsod o probinsya mo.',
          `Hanapin dito: ${link}`,
          'Hindi ito website ng gobyerno. Tumawag o mag-email muna bago pumunta.',
        ]
      : [
          agency ? `FIND THE NEAREST ${name} OFFICE` : 'FIND THE NEAREST SSS, PHILHEALTH, DFA, BIR, PSA, LTO AND NBI OFFICES',
          'Addresses, phone numbers, emails and directions for every office, from each agency’s official list. Search by your city or province.',
          `Find yours: ${link}`,
          'Not a government website. Call or email the office before you go.',
        ];
  return { key: `page:offices${agency ? `-${agency}` : ''}`, message: lines.join('\n\n'), link };
}

/** The deadlines page (SSS, PhilHealth, BIR, 13th month pay). */
function deadlinesItem(): Evergreen {
  const link = `${SITE_URL}/${LANG}/deadlines`;
  const lines =
    LANG === 'fil'
      ? [
          'KAILAN ANG DEADLINE MO? SSS, PhilHealth, BIR at 13th month pay',
          'Self-employed sa SSS: huling araw ng buwan pagkatapos ng buwang binabayaran. PhilHealth self-paying: lahat ng premium ng taon bago mag-Disyembre 31. Annual ITR sa BIR: Abril 15. Lahat mula sa opisyal na pahina ng ahensya.',
          `Tingnan ang susunod mong deadline: ${link}`,
          'Hindi ito website ng gobyerno. Laging kumpirmahin sa opisyal na ahensya.',
        ]
      : [
          'WHEN IS YOUR DEADLINE? SSS, PhilHealth, BIR and 13th month pay',
          'SSS self-employed: the last day of the month after the month you pay for. PhilHealth self-paying: all premiums for the year by December 31. BIR annual ITR: April 15. All from the agencies’ own pages.',
          `See your next deadline: ${link}`,
          'Not a government website. Always confirm with the official agency.',
        ];
  return { key: 'page:deadlines', message: lines.join('\n\n'), link };
}

const guideBySlug = (slug: string) => {
  const g = GUIDES.find((x) => x.slug === slug);
  return g && guideItem(g);
};
const calcBySlug = (slug: string) => {
  const c = CALCULATORS.find((x) => x.slug === slug);
  return c && calculatorItem(c);
};

// ---------- one-time seasonal posts ----------
// Extra evergreen posts on set dates (Philippine time), on top of the weekly one.
// Each is posted once; posted keys are remembered in settings.fb_special_state.
const SPECIAL_POSTS: { key: string; date: string; hour: number; item: () => Evergreen | undefined }[] = [
  {
    // 13th month pay is due by December 24; searches peak in late November.
    key: 'special:2026-11-27:thirteenth-month',
    date: '2026-11-27',
    hour: 11,
    item: () => {
      const calc = CALCULATORS.find((c) => c.slug === 'thirteenth-month');
      return calc && calculatorItem(calc);
    },
  },
  // Launch posts for the ID guides, life-event checklists and office finder (noon, one a day).
  { key: 'special:2026-12-02:nbi', date: '2026-12-02', hour: 12, item: () => guideBySlug('nbi-clearance') },
  { key: 'special:2026-12-03:passport', date: '2026-12-03', hour: 12, item: () => guideBySlug('passport-requirements') },
  { key: 'special:2026-12-04:first-job', date: '2026-12-04', hour: 12, item: () => lifeEventItem('first-job') },
  { key: 'special:2026-12-05:national-id', date: '2026-12-05', hour: 12, item: () => guideBySlug('national-id-registration') },
  { key: 'special:2026-12-06:offices', date: '2026-12-06', hour: 12, item: () => officesItem() },
  { key: 'special:2026-12-07:police', date: '2026-12-07', hour: 12, item: () => guideBySlug('police-clearance') },
  { key: 'special:2026-12-08:tin', date: '2026-12-08', hour: 12, item: () => guideBySlug('tin-registration') },
  { key: 'special:2026-12-09:psa', date: '2026-12-09', hour: 12, item: () => guideBySlug('psa-birth-certificate') },
  { key: 'special:2026-12-10:license', date: '2026-12-10', hour: 12, item: () => guideBySlug('drivers-license') },
  { key: 'special:2026-12-11:sss-offices', date: '2026-12-11', hour: 12, item: () => officesItem('sss') },
  { key: 'special:2026-12-12:lost-job', date: '2026-12-12', hour: 12, item: () => lifeEventItem('lost-my-job') },
  // Second wave: deadlines page, aid guides and the new office lists (noon, one a day).
  { key: 'special:2026-12-13:deadlines', date: '2026-12-13', hour: 12, item: () => deadlinesItem() },
  { key: 'special:2026-12-14:aics', date: '2026-12-14', hour: 12, item: () => guideBySlug('dswd-aics') },
  { key: 'special:2026-12-15:bir-offices', date: '2026-12-15', hour: 12, item: () => officesItem('bir') },
  { key: 'special:2026-12-16:4ps', date: '2026-12-16', hour: 12, item: () => guideBySlug('4ps-pantawid') },
  { key: 'special:2026-12-17:lto-offices', date: '2026-12-17', hour: 12, item: () => officesItem('lto') },
  { key: 'special:2026-12-18:tupad', date: '2026-12-18', hour: 12, item: () => guideBySlug('dole-tupad') },
  { key: 'special:2026-12-19:psa-offices', date: '2026-12-19', hour: 12, item: () => officesItem('psa') },
  { key: 'special:2026-12-20:senior', date: '2026-12-20', hour: 12, item: () => guideBySlug('senior-citizen-benefits') },
  { key: 'special:2026-12-21:pwd', date: '2026-12-21', hour: 12, item: () => guideBySlug('pwd-id-benefits') },
  { key: 'special:2026-12-22:solo-parent', date: '2026-12-22', hour: 12, item: () => guideBySlug('solo-parent') },
  { key: 'special:2026-12-26:sss-number', date: '2026-12-26', hour: 12, item: () => guideBySlug('sss-number-registration') },
  { key: 'special:2026-12-27:philhealth-reg', date: '2026-12-27', hour: 12, item: () => guideBySlug('philhealth-registration') },
  { key: 'special:2026-12-28:pagibig-reg', date: '2026-12-28', hour: 12, item: () => guideBySlug('pagibig-registration') },
  // New tools, guides and office finders from the Dec 2 batch (noon, one a day; none on New Year's Day).
  { key: 'special:2026-12-29:housing-loan-calc', date: '2026-12-29', hour: 12, item: () => calcBySlug('pagibig-housing-loan') },
  { key: 'special:2026-12-30:minimum-wage', date: '2026-12-30', hour: 12, item: () => guideBySlug('minimum-wage') },
  { key: 'special:2026-12-31:yakap', date: '2026-12-31', hour: 12, item: () => guideBySlug('philhealth-yakap') },
  { key: 'special:2027-01-02:salary-loan-calc', date: '2027-01-02', hour: 12, item: () => calcBySlug('sss-salary-loan') },
  { key: 'special:2027-01-03:pagibig-offices', date: '2027-01-03', hour: 12, item: () => officesItem('pagibig') },
  { key: 'special:2027-01-04:gsis-offices', date: '2027-01-04', hour: 12, item: () => officesItem('gsis') },
  { key: 'special:2027-01-05:dswd-offices', date: '2027-01-05', hour: 12, item: () => officesItem('dswd') },
];

type SpecialState = { posted?: string[]; last_posted_at?: string; last_post_id?: string };

async function getSpecialState(): Promise<SpecialState> {
  const row = check(
    await db.from('settings').select('value').eq('key', 'fb_special_state').maybeSingle(),
    'read special post state',
  ) as { value: SpecialState } | null;
  return row?.value ?? {};
}

/** The special post due now (its date, from its hour, Philippine time) that was not posted yet. */
function dueSpecial(state: SpecialState) {
  const ph = new Date(Date.now() + 8 * 3_600_000);
  const today = ph.toISOString().slice(0, 10);
  return SPECIAL_POSTS.find((s) => s.date === today && ph.getUTCHours() >= s.hour && !(state.posted ?? []).includes(s.key));
}

function nextItem(state: GuideState): Evergreen {
  const items = rotation();
  const lastKey = state.last_key ?? (state.last_slug ? `guide:${state.last_slug}` : undefined);
  const i = items.findIndex((it) => it.key === lastKey);
  return items[(i + 1) % items.length]; // i = -1 (none yet) starts at the first item
}

async function getGuideState(): Promise<GuideState> {
  const row = check(
    await db.from('settings').select('value').eq('key', 'fb_guide_state').maybeSingle(),
    'read guide state',
  ) as { value: GuideState } | null;
  return row?.value ?? {};
}

function guideIsDue(state: GuideState): boolean {
  if (FORCE_GUIDE) return true;
  const ph = new Date(Date.now() + 8 * 3_600_000);
  if (ph.getUTCDay() !== GUIDE_DAY || ph.getUTCHours() < GUIDE_HOUR) return false;
  const last = state.last_posted_at ? Date.parse(state.last_posted_at) : 0;
  return Date.now() - last > 6 * 24 * 3_600_000; // at most once a week
}

function guideText(guide: (typeof GUIDES)[number]): { message: string; link: string } {
  const t = guide[LANG];
  const link = `${SITE_URL}/${LANG}/guides/${guide.slug}`;
  const lines =
    LANG === 'fil'
      ? [`GABAY: ${t.title}`, t.description, `Basahin ang buong gabay: ${link}`, 'Hindi ito website ng gobyerno. Laging kumpirmahin sa opisyal na ahensya.']
      : [`GUIDE: ${t.title}`, t.description, `Read the full guide: ${link}`, 'Not a government website. Always confirm with the official agency.'];
  return { message: lines.join('\n\n'), link };
}

// ---------- scheduled Reels ----------
// Short videos rendered by scripts/videos (stored in content/reels) are uploaded as Page Reels on a
// set date and hour (Philippine time), once each. The link goes in the first comment, because links
// in Reel descriptions are not clickable. Posted keys are remembered in settings.fb_reel_state.
//   npm run facebook -- --reel-draft=<key>   uploads that Reel as an unpublished draft (connection test)

type Reel = { key: string; date: string; hour: number; file: string; description: string; comment: string };

const REELS: Reel[] = [
  {
    key: 'reel:thirteenth-month',
    date: '2026-11-26',
    hour: 19,
    file: 'content/reels/thirteenth-month.mp4',
    description:
      'Magkano ang 13th month pay mo? 💸\nFormula: kabuuang basic pay mula Enero–Disyembre ÷ 12. Walang tax hanggang ₱90,000, at may pro-rated ka pa rin kahit nag-resign ka. Deadline: Disyembre 24!\nLink: ayudawatch.com/fil/calculators/thirteenth-month\n#13thmonthpay #sahod #trabaho',
    comment: `Kuwentahin ang sa'yo: ${SITE_URL}/fil/calculators/thirteenth-month`,
  },
  {
    key: 'reel:sss-maternity',
    date: '2026-12-02',
    hour: 19,
    file: 'content/reels/sss-maternity.mp4',
    description:
      'Hanggang ₱70,000 ang SSS maternity benefit mo 🤱\n105 araw para sa live birth, 120 araw para sa solo parent, 60 araw para sa miscarriage. Kailangan lang ng kahit 3 hulog sa 12 buwan bago ang semester ng panganganak.\nLink: ayudawatch.com/fil/calculators/sss-maternity\n#SSS #maternitybenefit #nanay',
    comment: `Kuwentahin ang sa'yo: ${SITE_URL}/fil/calculators/sss-maternity`,
  },
  {
    key: 'reel:nbi-clearance',
    date: '2026-12-06',
    hour: 19,
    file: 'content/reels/nbi-clearance.mp4',
    description:
      'NBI clearance: ₱130 lang 🪪\nMagparehistro online sa clearance.nbi.gov.ph, pumili ng branch, magbayad, saka dalhin ang 2 valid government ID. LIBRE para sa first-time jobseeker (R.A. 11261).\nLink: ayudawatch.com/fil/guides/nbi-clearance\n#NBIclearance #trabaho #requirements',
    comment: `Buong gabay: ${SITE_URL}/fil/guides/nbi-clearance`,
  },
  {
    // Figures from the Pag-IBIG housing loan guide and calculator (Pag-IBIG pages read 2026-12-02).
    key: 'reel:pagibig-housing-loan',
    date: '2026-12-09',
    hour: 19,
    file: 'content/reels/pagibig-housing-loan.mp4',
    description:
      'Magkano ang hulog sa ₱1M na bahay sa Pag-IBIG? 🏠\nMga ₱5,067 kada buwan sa 4.5% promo rate, 30 taon (bago ang insurance). Promo hanggang Dis 31, 2026 para sa loan hanggang ₱4.9M. Kailangan ng 24 na buwanang hulog.\nLink: ayudawatch.com/fil/calculators/pagibig-housing-loan\n#PagIBIG #housingloan #bahay',
    comment: `Kuwentahin ang hulog mo: ${SITE_URL}/fil/calculators/pagibig-housing-loan`,
  },
  {
    key: 'reel:passport',
    date: '2026-12-13',
    hour: 19,
    file: 'content/reels/passport.mp4',
    description:
      'Magkano ang passport? ✈️\n₱950 regular (mga 10 working days sa Metro Manila), ₱1,200 expedited (mga 5). Kailangan ng online appointment, PSA birth certificate at 1 valid ID. May courtesy lane para sa senior, PWD, buntis at batang 7 pababa.\nLink: ayudawatch.com/fil/guides/passport-requirements\n#passport #DFA #requirements',
    comment: `Buong gabay: ${SITE_URL}/fil/guides/passport-requirements`,
  },
  {
    // Rates from the minimum wage guide (NWPC summary dated Nov 6, 2026); only rates unchanged through mid-January 2027.
    key: 'reel:minimum-wage',
    date: '2026-12-16',
    hour: 19,
    file: 'content/reels/minimum-wage.mp4',
    description:
      'Magkano ang minimum wage sa lugar mo? 💼\n₱755 sa NCR, ₱582 sa Metro Cebu, ₱540 sa Davao (non-agriculture). ₱7,800 kada buwan ang minimum ng kasambahay sa NCR.\nLink: ayudawatch.com/fil/guides/minimum-wage\n#minimumwage #sahod #trabaho',
    comment: `Minimum wage sa bawat rehiyon: ${SITE_URL}/fil/guides/minimum-wage`,
  },
  {
    key: 'reel:holiday-pay-december',
    date: '2026-12-20',
    hour: 19,
    file: 'content/reels/holiday-pay-december.mp4',
    description:
      'Magkano ang sahod mo sa Pasko at Rizal Day? 🎄\n200% kung nagtrabaho ka sa regular holiday (Dis 25 at 30), 130% sa special day (Dis 24 at 31). Hindi nagtrabaho? 100% pa rin sa regular holiday kung pumasok ka bago nito.\nLink: ayudawatch.com/fil/calculators/holiday-pay\n#holidaypay #Pasko #sahod',
    comment: `Kuwentahin ang holiday pay mo: ${SITE_URL}/fil/calculators/holiday-pay`,
  },
  {
    key: 'reel:long-weekends-2027',
    date: '2026-12-26',
    hour: 19,
    file: 'content/reels/long-weekends-2027.mp4',
    description:
      '7 long weekend sa 2027! 🗓️ I-plan na ang bakasyon.\nMula sa opisyal na Proclamation No. 1427. Link: ayudawatch.com/fil/holidays/2027\n#longweekend #holidays2027 #bakasyon',
    comment: `Kumpletong listahan: ${SITE_URL}/fil/holidays/2027`,
  },
];

type ReelState = { posted?: string[]; last_posted_at?: string; last_video_id?: string };

async function getReelState(): Promise<ReelState> {
  const row = check(await db.from('settings').select('value').eq('key', 'fb_reel_state').maybeSingle(), 'read reel state') as {
    value: ReelState;
  } | null;
  return row?.value ?? {};
}

/** The Reel due now: its date has come (up to 2 days late, if runs were missed) and its hour has passed. */
function dueReel(state: ReelState): Reel | undefined {
  const ph = new Date(Date.now() + 8 * 3_600_000);
  const today = ph.toISOString().slice(0, 10);
  const twoDaysAgo = new Date(ph.getTime() - 2 * 86_400_000).toISOString().slice(0, 10);
  return REELS.find(
    (r) => !(state.posted ?? []).includes(r.key) && r.date <= today && r.date >= twoDaysAgo && (r.date < today || ph.getUTCHours() >= r.hour),
  );
}

/** Uploads a Reel to the Page (Graph API resumable upload) and returns its video id. */
async function uploadReel(reel: Reel, state: 'PUBLISHED' | 'DRAFT'): Promise<string> {
  const { readFile } = await import('node:fs/promises');
  const data = await readFile(reel.file);
  const start = (await graph('POST', `${PAGE_ID}/video_reels`, { upload_phase: 'start' })) as { video_id?: string; upload_url?: string };
  if (!start.video_id || !start.upload_url) throw new FacebookError('Facebook: Reel upload did not start', null);
  const up = await fetch(start.upload_url, {
    method: 'POST',
    headers: { Authorization: `OAuth ${TOKEN}`, offset: '0', file_size: String(data.length) },
    body: data,
    signal: AbortSignal.timeout(120_000),
  });
  const upBody = (await up.json().catch(() => ({}))) as { success?: boolean; error?: { message: string; code: number } };
  if (!up.ok || !upBody.success) throw new FacebookError(`Facebook ${up.status}: Reel upload failed (${upBody.error?.message ?? 'unknown'})`, upBody.error?.code ?? null);
  await graph('POST', `${PAGE_ID}/video_reels`, {
    upload_phase: 'finish',
    video_id: start.video_id,
    video_state: state,
    description: reel.description,
  });
  return start.video_id;
}

/** Adds the link as the first comment. A missing comment permission must not undo the posted Reel. */
async function commentLink(videoId: string, message: string) {
  try {
    await graph('POST', `${videoId}/comments`, { message });
    console.log('   link comment added');
  } catch (err) {
    console.log(`   could not add the link comment: ${err instanceof Error ? err.message : err}`);
  }
}

async function main() {
  if ((!PAGE_ID || !TOKEN) && !DRY_RUN) {
    console.log('Facebook not configured (FB_PAGE_ID / FB_PAGE_TOKEN missing). Skipping.');
    return;
  }

  // Connection test: upload one Reel as an unpublished draft, touch nothing else.
  const draftArg = process.argv.find((a) => a.startsWith('--reel-draft='));
  if (draftArg) {
    const reel = REELS.find((r) => r.key === `reel:${draftArg.split('=')[1]}`);
    if (!reel) throw new Error(`Unknown reel: ${draftArg}. Known: ${REELS.map((r) => r.key).join(', ')}`);
    const id = await uploadReel(reel, 'DRAFT');
    console.log(`✓ Draft Reel uploaded (not public): ${id}`);
    return;
  }
  const settings = check(
    await db.from('settings').select('value').eq('key', 'publishing_enabled').maybeSingle(),
    'read settings',
  ) as { value: unknown } | null;
  if (settings && settings.value === false) {
    console.log('Publishing is paused (kill switch). Not posting.');
    return;
  }

  const stats = { posted: 0, removed: 0, postedToday: 0, reason: '' };
  await removeUnpublished(stats);

  // Daily cap and minimum gap between posts.
  const today = check(
    await db.from('stories').select('fb_posted_at').gte('fb_posted_at', philippineDayStart()).order('fb_posted_at', { ascending: false }),
    'count today posts',
  ) as { fb_posted_at: string }[];
  const last = check(
    await db.from('stories').select('fb_posted_at').not('fb_posted_at', 'is', null).order('fb_posted_at', { ascending: false }).limit(1),
    'last post',
  ) as { fb_posted_at: string }[];
  // Guide and special posts count toward the same daily cap and gap as news posts.
  const guideState = await getGuideState();
  const specialState = await getSpecialState();
  const reelState = await getReelState();
  const guideAt = guideState.last_posted_at ?? null;
  const specialAt = specialState.last_posted_at ?? null;
  const reelAt = reelState.last_posted_at ?? null;
  const dayStart = philippineDayStart();
  const postedToday =
    today.length + [guideAt, specialAt, reelAt].filter((d) => d && d >= dayStart).length;
  stats.postedToday = postedToday;
  const lastAt = [last[0]?.fb_posted_at, guideAt, specialAt, reelAt].filter(Boolean).map((d) => Date.parse(d!));
  const minutesSinceLast = lastAt.length ? (Date.now() - Math.max(...lastAt)) / 60_000 : Infinity;

  if (postedToday >= DAILY_LIMIT) stats.reason = `daily limit reached (${postedToday}/${DAILY_LIMIT})`;
  else if (minutesSinceLast < MIN_GAP_MINUTES) stats.reason = `last post ${Math.round(minutesSinceLast)} min ago (gap ${MIN_GAP_MINUTES})`;

  const reel = stats.reason ? undefined : dueReel(reelState);
  if (reel) {
    console.log(`✓ REEL (${reel.key}) from ${reel.file}:\n${reel.description.replace(/^/gm, '   ')}\n   first comment: ${reel.comment}\n`);
    if (!DRY_RUN) {
      const id = await uploadReel(reel, 'PUBLISHED');
      const value: ReelState = { posted: [...(reelState.posted ?? []), reel.key], last_posted_at: new Date().toISOString(), last_video_id: id };
      check(await db.from('settings').upsert({ key: 'fb_reel_state', value }), 'save reel state');
      console.log(`   posted: ${id}`);
      await commentLink(id, reel.comment);
    }
    stats.posted++;
    stats.reason = 'reel posted';
  }

  const special = stats.reason ? undefined : dueSpecial(specialState);
  const specialPost = special?.item();
  if (special && specialPost) {
    console.log(`✓ SPECIAL POST (${special.key}):\n${specialPost.message.replace(/^/gm, '   ')}\n`);
    if (!DRY_RUN) {
      const res = await graph('POST', `${PAGE_ID}/feed`, { message: specialPost.message, link: specialPost.link });
      const value = { posted: [...(specialState.posted ?? []), special.key], last_posted_at: new Date().toISOString(), last_post_id: res.id };
      check(await db.from('settings').upsert({ key: 'fb_special_state', value }), 'save special post state');
      console.log(`   posted: ${res.id}`);
    }
    stats.posted++;
    stats.reason = 'special post posted';
  }

  if (!stats.reason && GUIDES.length + CALCULATORS.length > 0 && guideIsDue(guideState)) {
    const post = nextItem(guideState);
    console.log(`✓ WEEKLY POST (${post.key}):\n${post.message.replace(/^/gm, '   ')}\n`);
    if (!DRY_RUN) {
      const res = await graph('POST', `${PAGE_ID}/feed`, { message: post.message, link: post.link });
      const value: GuideState = { last_key: post.key, last_posted_at: new Date().toISOString(), last_post_id: res.id };
      check(await db.from('settings').upsert({ key: 'fb_guide_state', value }), 'save guide state');
      console.log(`   posted: ${res.id}`);
    }
    stats.posted++;
    stats.reason = 'weekly guide or calculator posted';
  }

  if (!stats.reason) {
    const since = new Date(Date.now() - FRESH_HOURS * 3_600_000).toISOString();
    const candidates = check(
      await db
        .from('stories')
        .select('id, slug, importance, published_at, summaries(lang, headline, summary), articles(removed_at, sources(name))')
        .eq('status', 'published')
        .is('fb_post_id', null)
        .gte('published_at', since)
        .order('importance', { ascending: false })
        .limit(10),
      'load stories to post',
    ) as unknown as Row[];

    // Best-sourced first, same rule as the site's Top stories.
    const ranked = candidates
      .map((r) => ({ r, outlets: new Set(r.articles.filter((a) => !a.removed_at).map((a) => a.sources?.name)).size }))
      .sort((a, b) => b.outlets - a.outlets || b.r.published_at.localeCompare(a.r.published_at));

    const pick = ranked[0]?.r;
    const post = pick ? postText(pick) : null;
    if (!pick || !post) {
      stats.reason = 'no new stories to post';
    } else {
      console.log(`✓ POST (${ranked[0].outlets} outlets):\n${post.message.replace(/^/gm, '   ')}\n`);
      if (!DRY_RUN) {
        const res = await graph('POST', `${PAGE_ID}/feed`, { message: post.message, link: post.link });
        check(
          await db.from('stories').update({ fb_post_id: res.id, fb_posted_at: new Date().toISOString() }).eq('id', pick.id),
          'save post id',
        );
        console.log(`   posted: ${res.id}`);
      }
      stats.posted++;
    }
  }
  console.log(`${DRY_RUN ? 'DRY RUN. ' : ''}Done:`, stats);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  // Token or permission problems need you; anything else is retried next run.
  process.exitCode = err instanceof FacebookError && !err.needsAttention ? 0 : 1;
});
