import data from './offices.json';
import type { Locale } from '../i18n';
export { dialable } from './format.ts';

// Government office finder. The data comes only from each agency's official office list
// (built by scripts/offices/build.mjs); see AGENCIES[].source for the exact pages.

export const OFFICES_CHECKED_ON = '2026-11-30';

export type AgencySlug = 'sss' | 'philhealth' | 'dfa' | 'bir' | 'psa' | 'lto' | 'nbi' | 'gsis' | 'dswd' | 'pagibig';
export type Office = {
  id: string;
  agency: AgencySlug;
  name: string;
  type: string;
  address: string;
  phones: string[];
  emails: { email: string; label?: string }[];
  hours?: string[];
  covers?: string; // area of jurisdiction (BIR RDOs)
  map?: string;
  place: string;
};
export type Place = { slug: string; name: string; group: 'Metro Manila' | 'Luzon' | 'Visayas' | 'Mindanao' };

export const OFFICES = data.offices as Office[];
export const PLACES = data.places as Place[];

type AgencyText = { short: string; plural: string; services: string; note?: string };
export type Agency = {
  slug: AgencySlug;
  name: string;
  checkedOn?: string; // when this agency's list was read, if not OFFICES_CHECKED_ON
  source: { name: string; url: string };
  hotline?: string;
  guides: string[]; // guide slugs worth linking from this agency's pages
  calculators: string[];
  en: AgencyText;
  fil: AgencyText;
};

export const AGENCIES: Agency[] = [
  {
    slug: 'sss',
    name: 'SSS',
    source: {
      name: 'SSS 2026 Citizen’s Charter, Branch Directory',
      url: 'https://www.sss.gov.ph/wp-content/uploads/2026/07/2026-SSS-Citizens-Charter-1st-Edition-External-Services.pdf',
    },
    hotline: '1455',
    guides: ['sss-salary-loan', 'sss-maternity-benefit', 'sss-sickness-benefit', 'sss-retirement-benefit', 'sss-unemployment-benefit', 'sss-calamity-loan'],
    calculators: ['contributions', 'sss-maternity', 'sss-pension'],
    en: {
      short: 'SSS branches',
      plural: 'SSS branches',
      services: 'Membership, contributions, loans and benefit claims. Many services are also available online through My.SSS.',
    },
    fil: {
      short: 'Mga sangay ng SSS',
      plural: 'mga sangay ng SSS',
      services: 'Membership, kontribusyon, loan at claim ng benepisyo. Marami ring serbisyo ang magagawa online sa My.SSS.',
    },
  },
  {
    slug: 'philhealth',
    name: 'PhilHealth',
    source: { name: 'PhilHealth Directory of Offices', url: 'https://www.philhealth.gov.ph/about_us/directory/' },
    guides: ['philhealth-senior-citizens'],
    calculators: ['contributions'],
    en: {
      short: 'PhilHealth offices',
      plural: 'PhilHealth offices',
      services: 'Membership registration, records updates and premium concerns at Local Health Insurance Offices (LHIOs), satellite offices, PhilHealth Express and service desks.',
      note: 'Some service desks open only on certain days; the schedule is shown when PhilHealth lists one.',
    },
    fil: {
      short: 'Mga opisina ng PhilHealth',
      plural: 'mga opisina ng PhilHealth',
      services: 'Pagpaparehistro, pag-update ng rekord at mga usapin sa premium sa mga Local Health Insurance Office (LHIO), satellite office, PhilHealth Express at service desk.',
      note: 'May mga service desk na bukas lang sa ilang araw; ipinapakita ang iskedyul kapag inilista ito ng PhilHealth.',
    },
  },
  {
    slug: 'dfa',
    name: 'DFA',
    source: { name: 'DFA Office of Consular Affairs, Directory of Consular Offices', url: 'https://consular.dfa.gov.ph/directory-co/' },
    guides: ['passport-requirements'],
    calculators: [],
    en: {
      short: 'DFA passport offices',
      plural: 'DFA consular (passport) offices',
      services: 'Passport applications and releasing, and authentication of documents. Many offices list separate emails for passport and authentication concerns.',
    },
    fil: {
      short: 'Mga DFA passport office',
      plural: 'mga DFA consular (passport) office',
      services: 'Pag-apply at pag-release ng passport, at authentication ng mga dokumento. Maraming opisina ang may hiwalay na email para sa passport at authentication.',
    },
  },
  {
    slug: 'bir',
    name: 'BIR',
    checkedOn: '2026-12-01',
    source: { name: 'BIR: Regional/District Offices directory', url: 'https://www.bir.gov.ph/contactus' },
    guides: ['tin-registration'],
    calculators: ['take-home-pay'],
    en: {
      short: 'BIR offices (RDOs)',
      plural: 'BIR Revenue District Offices (RDOs)',
      services: 'TIN registration, TIN cards, registration updates and tax concerns. You are registered with the RDO that covers where you live or work; each office’s area is listed below.',
      note: 'The email shown is the one the BIR lists for taxpayer registration matters.',
    },
    fil: {
      short: 'Mga opisina ng BIR (RDO)',
      plural: 'mga BIR Revenue District Office (RDO)',
      services: 'Pagpaparehistro ng TIN, TIN card, pag-update ng rehistro at mga usapin sa buwis. Nakarehistro ka sa RDO na sakop ang tinitirhan o pinagtatrabahuhan mo; nakalista sa ibaba ang sakop ng bawat opisina.',
      note: 'Ang email na nakalagay ay ang inilista ng BIR para sa mga usapin sa taxpayer registration.',
    },
  },
  {
    slug: 'psa',
    name: 'PSA',
    checkedOn: '2026-12-01',
    source: { name: 'PSA: Civil Registry System (CRS) outlets directory', url: 'https://psa.gov.ph/directory/census-serbilis-center-metro-manila' },
    guides: ['psa-birth-certificate'],
    calculators: [],
    en: {
      short: 'PSA CRS outlets',
      plural: 'PSA Civil Registry System (CRS) outlets',
      services: 'PSA Civil Registry System outlets, for walk-in requests of PSA civil registry documents such as birth certificates. You can also order online through PSA Serbilis and have it delivered.',
    },
    fil: {
      short: 'Mga PSA CRS outlet',
      plural: 'mga PSA Civil Registry System (CRS) outlet',
      services: 'Mga Civil Registry System outlet ng PSA, para sa walk-in na pag-request ng mga civil registry document ng PSA gaya ng birth certificate. Puwede ring mag-order online sa PSA Serbilis at ipadeliver.',
    },
  },
  {
    slug: 'lto',
    name: 'LTO',
    checkedOn: '2026-12-01',
    source: { name: 'LTO: Directory of regional and district offices', url: 'https://lto.gov.ph/directory/' },
    guides: ['drivers-license'],
    calculators: [],
    en: {
      short: 'LTO offices',
      plural: 'LTO district, extension and licensing offices',
      services: 'Driver’s licenses, permits and vehicle registration. The list includes district offices, extension offices, licensing centers and driver’s license renewal offices (DLROs). Call ahead to check which services an office offers.',
      note: 'The LTO directory hides its email addresses, so only phone numbers are shown.',
    },
    fil: {
      short: 'Mga opisina ng LTO',
      plural: 'mga district, extension at licensing office ng LTO',
      services: 'Driver’s license, permit at rehistro ng sasakyan. Kasama sa listahan ang mga district office, extension office, licensing center at driver’s license renewal office (DLRO). Tumawag muna para malaman kung anong serbisyo ang mayroon sa opisina.',
      note: 'Nakatago ang mga email sa directory ng LTO, kaya numero ng telepono lang ang nakalagay.',
    },
  },
  {
    slug: 'nbi',
    name: 'NBI',
    checkedOn: '2026-12-01',
    source: { name: 'NBI: Clearance Office Locator', url: 'https://nbi.gov.ph/clearance-office-locator/' },
    guides: ['nbi-clearance'],
    calculators: [],
    en: {
      short: 'NBI clearance centers',
      plural: 'NBI clearance centers',
      services: 'NBI clearance processing. Apply and pay online at clearance.nbi.gov.ph first, then choose one of these sites for your appointment.',
      note: 'The NBI map lists addresses only, not phone numbers.',
    },
    fil: {
      short: 'Mga NBI clearance center',
      plural: 'mga NBI clearance center',
      services: 'Pagproseso ng NBI clearance. Mag-apply at magbayad muna online sa clearance.nbi.gov.ph, saka pumili ng isa sa mga lugar na ito para sa appointment mo.',
      note: 'Address lang ang nakalista sa mapa ng NBI, walang numero ng telepono.',
    },
  },
  {
    slug: 'gsis',
    name: 'GSIS',
    checkedOn: '2026-12-02',
    source: { name: 'GSIS: Contact Us, list of all branches and extension offices', url: 'https://www.gsis.gov.ph/contact-gsis/' },
    guides: ['gsis-mpl-flex'],
    calculators: [],
    en: {
      short: 'GSIS offices',
      plural: 'GSIS branches and extension offices',
      services: 'Membership, loans, retirement and other benefits for government employees and GSIS pensioners. Many transactions can also be done on the GSIS Touch app or at a GWAPS kiosk.',
      note: 'GSIS last updated this list on June 16, 2025. Some offices list only mobile numbers.',
    },
    fil: {
      short: 'Mga opisina ng GSIS',
      plural: 'mga sangay at extension office ng GSIS',
      services: 'Membership, loan, pagreretiro at iba pang benepisyo ng mga kawani ng gobyerno at GSIS pensioner. Marami ring transaksyon ang puwedeng gawin sa GSIS Touch app o sa GWAPS kiosk.',
      note: 'Huling in-update ng GSIS ang listahang ito noong Hunyo 16, 2025. Mobile number lang ang nakalista sa ilang opisina.',
    },
  },
  {
    slug: 'dswd',
    name: 'DSWD',
    checkedOn: '2026-12-02',
    source: { name: 'DSWD: Field Offices directory', url: 'https://www.dswd.gov.ph/directory-fo/' },
    guides: ['dswd-aics', '4ps-pantawid'],
    calculators: [],
    en: {
      short: 'DSWD field offices',
      plural: 'DSWD regional field offices',
      services: 'AICS crisis assistance, 4Ps, social pension and other DSWD programs. There is one field office per region; BARMM has its own ministry instead. Ask the field office about satellite and SWAD offices nearer you.',
      note: 'The DSWD directory repeats one Caraga phone line from another office, so it is left out.',
    },
    fil: {
      short: 'Mga DSWD field office',
      plural: 'mga regional field office ng DSWD',
      services: 'AICS na tulong sa krisis, 4Ps, social pension at iba pang programa ng DSWD. May isang field office sa bawat rehiyon; may sariling ministry ang BARMM. Itanong sa field office ang mga satellite at SWAD office na mas malapit sa iyo.',
      note: 'Inulit ng directory ng DSWD ang numero ng ibang opisina sa Caraga, kaya hindi ito isinama.',
    },
  },
  {
    slug: 'pagibig',
    name: 'Pag-IBIG',
    checkedOn: '2026-12-02',
    source: { name: 'Pag-IBIG Fund: Branch locator', url: 'https://www.pagibigfund.gov.ph/branches.html' },
    guides: ['pagibig-registration', 'pagibig-housing-loan', 'pagibig-multi-purpose-loan', 'pagibig-mp2'],
    calculators: ['pagibig-housing-loan', 'pagibig-mp2'],
    en: {
      short: 'Pag-IBIG branches',
      plural: 'Pag-IBIG branches and service offices',
      services: 'Membership, savings, MP2, housing and cash loans. The list includes full branches, member services offices, service desks and business hubs; smaller offices may not offer every service, so call ahead. Many transactions can also be done on Virtual Pag-IBIG.',
      note: 'Many offices share the Pag-IBIG hotline, (02) 8-422-3000. Mall branches are open Tuesday to Saturday; housing business centers Monday to Friday.',
    },
    fil: {
      short: 'Mga sangay ng Pag-IBIG',
      plural: 'mga sangay at service office ng Pag-IBIG',
      services: 'Membership, ipon, MP2, housing at cash loan. Kasama sa listahan ang mga buong sangay, member services office, service desk at business hub; baka hindi lahat ng serbisyo ay mayroon sa maliliit na opisina, kaya tumawag muna. Marami ring transaksyon ang puwedeng gawin sa Virtual Pag-IBIG.',
      note: 'Marami sa mga opisina ang gumagamit ng hotline ng Pag-IBIG, (02) 8-422-3000. Bukas Martes hanggang Sabado ang mall branches; Lunes hanggang Biyernes ang housing business centers.',
    },
  },
];

export const getAgency = (slug: string) => AGENCIES.find((a) => a.slug === slug);
export const getPlace = (slug: string) => PLACES.find((p) => p.slug === slug);
export const officesFor = (agency?: AgencySlug, place?: string) =>
  OFFICES.filter((o) => (!agency || o.agency === agency) && (!place || o.place === place));

/** Places where an agency has offices, with counts, in alphabetical order (Metro Manila first). */
export function placesWithCounts(agency?: AgencySlug) {
  const groupOrder = { 'Metro Manila': 0, Luzon: 1, Visayas: 2, Mindanao: 3 };
  return PLACES.map((p) => ({ ...p, count: officesFor(agency, p.slug).length }))
    .filter((p) => p.count > 0)
    .sort((a, b) => groupOrder[a.group] - groupOrder[b.group] || a.name.localeCompare(b.name));
}

export const GROUP_NAMES: Record<Place['group'], Record<Locale, string>> = {
  'Metro Manila': { en: 'Metro Manila', fil: 'Metro Manila' },
  Luzon: { en: 'Luzon', fil: 'Luzon' },
  Visayas: { en: 'Visayas', fil: 'Visayas' },
  Mindanao: { en: 'Mindanao', fil: 'Mindanao' },
};

export const TYPE_NAMES: Record<string, Record<Locale, string>> = {
  branch: { en: 'Branch', fil: 'Sangay' },
  'regional-office': { en: 'Regional office', fil: 'Regional office' },
  lhio: { en: 'Local Health Insurance Office', fil: 'Local Health Insurance Office' },
  'satellite-office': { en: 'Satellite office', fil: 'Satellite office' },
  'philhealth-express': { en: 'PhilHealth Express', fil: 'PhilHealth Express' },
  'service-desk': { en: 'Service desk', fil: 'Service desk' },
  'business-center': { en: 'Business center', fil: 'Business center' },
  'one-stop-center': { en: 'One-stop processing center', fil: 'One-stop processing center' },
  'branch-office': { en: 'Branch office', fil: 'Branch office' },
  'consular-office': { en: 'Consular office (passport)', fil: 'Consular office (passport)' },
  rdo: { en: 'Revenue District Office', fil: 'Revenue District Office' },
  'crs-outlet': { en: 'CRS outlet', fil: 'CRS outlet' },
  'lto-district': { en: 'District office', fil: 'District office' },
  'lto-extension': { en: 'Extension office', fil: 'Extension office' },
  'lto-licensing': { en: 'Licensing office', fil: 'Licensing office' },
  'gsis-office': { en: 'Branch or extension office', fil: 'Sangay o extension office' },
  'dswd-field-office': { en: 'Regional field office', fil: 'Regional field office' },
  'member-services-office': { en: 'Member services office', fil: 'Member services office' },
  'pagibig-business-hub': { en: 'Business hub (housing)', fil: 'Business hub (housing)' },
  'pagibig-ossco': { en: 'OSSCO', fil: 'OSSCO' },
  'head-office': { en: 'Head office', fil: 'Punong tanggapan' },
  'nbi-clearance-center': { en: 'Clearance center', fil: 'Clearance center' },
  'nbi-district-office': { en: 'District office', fil: 'District office' },
  office: { en: 'Office', fil: 'Opisina' },
};

/** A Google Maps search for the office (the DFA gives its own map link, which is used instead). */
export const directionsUrl = (o: Office) => o.map ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${o.name}, ${o.address}`)}`;
