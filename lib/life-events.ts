import type { Locale } from './i18n';
import type { AgencySlug } from './offices';

// "What to do when…" pages. They only arrange and link the site's own guides, calculators, tables and
// office pages; every fact lives on (and is sourced by) the linked page. The few facts stated here are
// repeated from those guides' official sources, noted beside them.

export type LifeLink =
  | { kind: 'guide'; slug: string }
  | { kind: 'calculator'; slug: string }
  | { kind: 'table'; slug: string }
  | { kind: 'offices'; agency: AgencySlug }
  | { kind: 'page'; path: string; title: Record<Locale, string> };

export type LifeStep = { heading: string; text: string; links: LifeLink[] };
type LifeText = { title: string; short: string; description: string; intro: string; steps: LifeStep[] };
export type LifeEvent = { slug: string; en: LifeText; fil: LifeText };

export const LIFE_EVENTS: LifeEvent[] = [
  {
    slug: 'first-job',
    en: {
      title: 'Starting your first job: the government IDs, clearances and numbers you need',
      short: 'Starting your first job',
      description: 'A checklist for first-time workers in the Philippines: PSA birth certificate, National ID, NBI and police clearance, TIN, SSS, PhilHealth and Pag-IBIG, and how your pay is computed.',
      intro: 'Getting your first job means getting a stack of documents and government numbers. Here is the order that usually makes sense, with a guide for each step.',
      steps: [
        { heading: 'Get your basic documents', text: 'Most applications start with your PSA birth certificate and a valid ID. The National ID is free to register for and works as proof of identity.', links: [{ kind: 'guide', slug: 'psa-birth-certificate' }, { kind: 'guide', slug: 'national-id-registration' }] },
        // Free once for first-time jobseekers under R.A. 11261: NBI how-to page and PNP how-to guide.
        { heading: 'Get your clearances', text: 'Employers often ask for an NBI clearance, a police clearance, or both. First-time jobseekers can get them free under R.A. 11261 with a barangay certificate.', links: [{ kind: 'guide', slug: 'nbi-clearance' }, { kind: 'guide', slug: 'police-clearance' }] },
        // Within 10 days of employment: BIR Citizen's Charter 2026.
        { heading: 'Get your TIN', text: 'The BIR requires new hires to register within 10 days of being hired. Your employer can register you online.', links: [{ kind: 'guide', slug: 'tin-registration' }] },
        { heading: 'Register with SSS, PhilHealth and Pag-IBIG', text: 'Get your SS number, PhilHealth PIN and Pag-IBIG MID number. You can apply for the SS number and Pag-IBIG number online; your employer can register you with PhilHealth.', links: [{ kind: 'guide', slug: 'sss-number-registration' }, { kind: 'guide', slug: 'philhealth-registration' }, { kind: 'guide', slug: 'pagibig-registration' }] },
        { heading: 'Know your SSS, PhilHealth and Pag-IBIG contributions', text: 'These are deducted from your pay every month, and your employer adds its own share.', links: [{ kind: 'calculator', slug: 'contributions' }, { kind: 'table', slug: 'sss-contribution-table' }, { kind: 'table', slug: 'philhealth-contribution-table' }, { kind: 'table', slug: 'pagibig-contribution-table' }] },
        { heading: 'Check your pay', text: 'See what you take home after deductions and tax, and how overtime, holidays and your 13th month pay are computed.', links: [{ kind: 'calculator', slug: 'take-home-pay' }, { kind: 'calculator', slug: 'overtime-pay' }, { kind: 'calculator', slug: 'holiday-pay' }, { kind: 'calculator', slug: 'thirteenth-month' }] },
      ],
    },
    fil: {
      title: 'Unang trabaho: ang mga ID, clearance at numero sa gobyerno na kailangan mo',
      short: 'Unang trabaho',
      description: 'Checklist para sa mga first-time worker sa Pilipinas: PSA birth certificate, National ID, NBI at police clearance, TIN, SSS, PhilHealth at Pag-IBIG, at paano kinukuwenta ang sahod.',
      intro: 'Kasama sa unang trabaho ang pag-aayos ng maraming dokumento at numero sa gobyerno. Narito ang karaniwang pagkakasunod-sunod, may gabay sa bawat hakbang.',
      steps: [
        { heading: 'Kunin ang mga pangunahing dokumento', text: 'Karaniwang nagsisimula ang aplikasyon sa PSA birth certificate at valid ID. Libre ang pagpaparehistro sa National ID at patunay ito ng pagkakakilanlan.', links: [{ kind: 'guide', slug: 'psa-birth-certificate' }, { kind: 'guide', slug: 'national-id-registration' }] },
        { heading: 'Kumuha ng clearance', text: 'Madalas humingi ang employer ng NBI clearance, police clearance, o pareho. Libre ito para sa first-time jobseeker sa ilalim ng R.A. 11261, gamit ang barangay certificate.', links: [{ kind: 'guide', slug: 'nbi-clearance' }, { kind: 'guide', slug: 'police-clearance' }] },
        { heading: 'Kumuha ng TIN', text: 'Ayon sa BIR, dapat magparehistro ang bagong hire sa loob ng 10 araw mula nang ma-hire. Puwede kang irehistro online ng employer mo.', links: [{ kind: 'guide', slug: 'tin-registration' }] },
        { heading: 'Mag-register sa SSS, PhilHealth at Pag-IBIG', text: 'Kunin ang SS number, PhilHealth PIN at Pag-IBIG MID number mo. Puwedeng mag-apply online ng SS number at Pag-IBIG number; ang employer mo ang puwedeng magrehistro sa iyo sa PhilHealth.', links: [{ kind: 'guide', slug: 'sss-number-registration' }, { kind: 'guide', slug: 'philhealth-registration' }, { kind: 'guide', slug: 'pagibig-registration' }] },
        { heading: 'Alamin ang hulog sa SSS, PhilHealth at Pag-IBIG', text: 'Ibinabawas ang mga ito sa sahod mo buwan-buwan, at may sariling bahagi rin ang employer mo.', links: [{ kind: 'calculator', slug: 'contributions' }, { kind: 'table', slug: 'sss-contribution-table' }, { kind: 'table', slug: 'philhealth-contribution-table' }, { kind: 'table', slug: 'pagibig-contribution-table' }] },
        { heading: 'Suriin ang sahod mo', text: 'Tingnan ang maiuuwi mo pagkatapos ng kaltas at buwis, at paano kinukuwenta ang overtime, holiday pay at 13th month pay.', links: [{ kind: 'calculator', slug: 'take-home-pay' }, { kind: 'calculator', slug: 'overtime-pay' }, { kind: 'calculator', slug: 'holiday-pay' }, { kind: 'calculator', slug: 'thirteenth-month' }] },
      ],
    },
  },
  {
    slug: 'having-a-baby',
    en: {
      title: 'Having a baby: maternity benefit, birth certificate and your child’s IDs',
      short: 'Having a baby',
      description: 'What to do before and after giving birth in the Philippines: the SSS maternity benefit, getting PSA birth certificates, and registering your child for the National ID and a passport.',
      intro: 'A new baby comes with benefits to claim and documents to get. Here is what to look into, with a guide for each.',
      steps: [
        { heading: 'Claim the SSS maternity benefit', text: 'Check if you qualify and estimate how much you can get.', links: [{ kind: 'guide', slug: 'sss-maternity-benefit' }, { kind: 'calculator', slug: 'sss-maternity' }] },
        { heading: 'Get copies of the birth certificate', text: 'You will need PSA copies of your child’s birth certificate for most applications. Parents can request them.', links: [{ kind: 'guide', slug: 'psa-birth-certificate' }] },
        // National ID from age 1; passport courtesy lane for children 7 and below: PhilSys FAQ and DFA courtesy lane page.
        { heading: 'Your child’s IDs', text: 'Children can be registered for the National ID from age 1. Children 7 and below can use the DFA courtesy lane for passports, with a parent.', links: [{ kind: 'guide', slug: 'national-id-registration' }, { kind: 'guide', slug: 'passport-requirements' }] },
        { heading: 'Find an office', text: 'If you need to go in person, find the nearest branch.', links: [{ kind: 'offices', agency: 'sss' }, { kind: 'offices', agency: 'philhealth' }] },
      ],
    },
    fil: {
      title: 'Pagkakaroon ng baby: maternity benefit, birth certificate at mga ID ng anak',
      short: 'Pagkakaroon ng baby',
      description: 'Ano ang gagawin bago at pagkatapos manganak sa Pilipinas: ang SSS maternity benefit, pagkuha ng PSA birth certificate, at pagpaparehistro ng anak sa National ID at passport.',
      intro: 'Kasama ng bagong baby ang mga benepisyong puwedeng i-claim at mga dokumentong kukunin. Narito ang dapat tingnan, may gabay sa bawat isa.',
      steps: [
        { heading: 'I-claim ang SSS maternity benefit', text: 'Alamin kung qualified ka at tantiyahin kung magkano ang makukuha mo.', links: [{ kind: 'guide', slug: 'sss-maternity-benefit' }, { kind: 'calculator', slug: 'sss-maternity' }] },
        { heading: 'Kumuha ng kopya ng birth certificate', text: 'Kakailanganin mo ang PSA copy ng birth certificate ng anak mo sa karamihan ng aplikasyon. Puwede itong i-request ng magulang.', links: [{ kind: 'guide', slug: 'psa-birth-certificate' }] },
        { heading: 'Mga ID ng anak mo', text: 'Puwedeng iparehistro sa National ID ang bata mula edad 1. Ang batang 7 taon pababa ay puwede sa courtesy lane ng DFA para sa passport, kasama ang magulang.', links: [{ kind: 'guide', slug: 'national-id-registration' }, { kind: 'guide', slug: 'passport-requirements' }] },
        { heading: 'Maghanap ng opisina', text: 'Kung kailangang pumunta nang personal, hanapin ang pinakamalapit na sangay.', links: [{ kind: 'offices', agency: 'sss' }, { kind: 'offices', agency: 'philhealth' }] },
      ],
    },
  },
  {
    slug: 'lost-my-job',
    en: {
      title: 'Lost your job: unemployment benefit, separation pay, loans and what to do next',
      short: 'Lost your job',
      description: 'What to check after losing a job in the Philippines: the SSS unemployment benefit, separation pay, your 13th month pay, SSS loans, staying an SSS member, and clearances for your next job.',
      intro: 'Losing a job is hard. These are the benefits and steps worth checking, with a guide for each.',
      steps: [
        { heading: 'Check the SSS unemployment benefit', text: 'If you lost your job involuntarily, you may qualify for a cash benefit from SSS.', links: [{ kind: 'guide', slug: 'sss-unemployment-benefit' }] },
        { heading: 'Check your separation pay and 13th month pay', text: 'Depending on why your job ended, you may be owed separation pay, and your 13th month pay for the months you worked.', links: [{ kind: 'guide', slug: 'separation-pay' }, { kind: 'calculator', slug: 'separation-pay' }, { kind: 'guide', slug: 'thirteenth-month-pay' }] },
        { heading: 'If you need cash', text: 'SSS members can apply for a salary loan, and Pag-IBIG members for a Multi-Purpose Loan. Both have calamity loans for areas under a state of calamity.', links: [{ kind: 'guide', slug: 'sss-salary-loan' }, { kind: 'guide', slug: 'sss-calamity-loan' }, { kind: 'guide', slug: 'pagibig-multi-purpose-loan' }] },
        { heading: 'Emergency work through TUPAD', text: 'Workers laid off because of retrenchment or a closure may qualify for 10 to 30 days of DOLE emergency community work.', links: [{ kind: 'guide', slug: 'dole-tupad' }] },
        { heading: 'Keep your SSS contributions going', text: 'You can keep paying as a voluntary member to keep your right to full SSS benefits.', links: [{ kind: 'guide', slug: 'sss-voluntary-member' }] },
        { heading: 'Get ready for your next job', text: 'Renew your clearances so they are ready when you apply.', links: [{ kind: 'guide', slug: 'nbi-clearance' }, { kind: 'guide', slug: 'police-clearance' }] },
      ],
    },
    fil: {
      title: 'Nawalan ng trabaho: unemployment benefit, separation pay, loan at ang susunod na gagawin',
      short: 'Nawalan ng trabaho',
      description: 'Ano ang titingnan pagkatapos mawalan ng trabaho sa Pilipinas: SSS unemployment benefit, separation pay, 13th month pay, SSS loan, pananatiling miyembro ng SSS, at mga clearance para sa susunod na trabaho.',
      intro: 'Mahirap mawalan ng trabaho. Ito ang mga benepisyo at hakbang na dapat tingnan, may gabay sa bawat isa.',
      steps: [
        { heading: 'Tingnan ang SSS unemployment benefit', text: 'Kung nawalan ka ng trabaho nang hindi mo kagustuhan, baka qualified ka sa cash benefit ng SSS.', links: [{ kind: 'guide', slug: 'sss-unemployment-benefit' }] },
        { heading: 'Tingnan ang separation pay at 13th month pay', text: 'Depende sa dahilan ng pagkatapos ng trabaho, baka may separation pay ka, at 13th month pay para sa mga buwang nagtrabaho ka.', links: [{ kind: 'guide', slug: 'separation-pay' }, { kind: 'calculator', slug: 'separation-pay' }, { kind: 'guide', slug: 'thirteenth-month-pay' }] },
        { heading: 'Kung kailangan mo ng pera', text: 'Puwedeng mag-apply ng salary loan ang miyembro ng SSS, at Multi-Purpose Loan ang miyembro ng Pag-IBIG. Pareho silang may calamity loan para sa mga lugar na may state of calamity.', links: [{ kind: 'guide', slug: 'sss-salary-loan' }, { kind: 'guide', slug: 'sss-calamity-loan' }, { kind: 'guide', slug: 'pagibig-multi-purpose-loan' }] },
        { heading: 'Emergency na trabaho sa TUPAD', text: 'Ang mga na-lay off dahil sa retrenchment o pagsasara ng kompanya ay puwedeng qualified sa 10 hanggang 30 araw na emergency na trabaho sa komunidad mula sa DOLE.', links: [{ kind: 'guide', slug: 'dole-tupad' }] },
        { heading: 'Ituloy ang hulog sa SSS', text: 'Puwede kang magpatuloy sa paghulog bilang voluntary member para mapanatili ang karapatan mo sa buong benepisyo ng SSS.', links: [{ kind: 'guide', slug: 'sss-voluntary-member' }] },
        { heading: 'Maghanda para sa susunod na trabaho', text: 'I-renew ang mga clearance para handa na kapag nag-apply ka.', links: [{ kind: 'guide', slug: 'nbi-clearance' }, { kind: 'guide', slug: 'police-clearance' }] },
      ],
    },
  },
  {
    slug: 'retiring',
    en: {
      title: 'Retiring: SSS pension, retirement pay and senior citizen benefits',
      short: 'Retiring',
      description: 'What to prepare when you retire in the Philippines: the SSS retirement benefit and pension estimate, retirement pay from your employer, and PhilHealth for senior citizens.',
      intro: 'Retirement brings a few benefits you have to apply for yourself. Here is where to start.',
      steps: [
        { heading: 'Claim your SSS retirement benefit', text: 'Check if you qualify for a monthly pension or a lump sum, and estimate your pension.', links: [{ kind: 'guide', slug: 'sss-retirement-benefit' }, { kind: 'calculator', slug: 'sss-pension' }] },
        { heading: 'Check your retirement pay from your employer', text: 'Private-sector employees who meet the age and service requirements are entitled to retirement pay from their employer.', links: [{ kind: 'guide', slug: 'retirement-pay' }, { kind: 'calculator', slug: 'retirement-pay' }] },
        { heading: 'PhilHealth as a senior citizen', text: 'See how PhilHealth coverage works once you are a senior citizen.', links: [{ kind: 'guide', slug: 'philhealth-senior-citizens' }] },
        { heading: 'Get your senior citizen ID and discounts', text: 'At 60, get your OSCA ID for the 20% discount, express lanes and other benefits. Indigent seniors can get a ₱1,000 monthly social pension.', links: [{ kind: 'guide', slug: 'senior-citizen-benefits' }] },
        { heading: 'Find an office', text: 'If you need to go in person, find the nearest branch.', links: [{ kind: 'offices', agency: 'sss' }, { kind: 'offices', agency: 'philhealth' }] },
      ],
    },
    fil: {
      title: 'Pagreretiro: SSS pension, retirement pay at benepisyo ng senior citizen',
      short: 'Pagreretiro',
      description: 'Ano ang ihahanda sa pagreretiro sa Pilipinas: ang SSS retirement benefit at tantiya ng pension, retirement pay mula sa employer, at PhilHealth para sa senior citizen.',
      intro: 'May ilang benepisyo sa pagreretiro na ikaw mismo ang dapat mag-apply. Narito kung saan magsisimula.',
      steps: [
        { heading: 'I-claim ang SSS retirement benefit', text: 'Alamin kung qualified ka sa buwanang pension o lump sum, at tantiyahin ang pension mo.', links: [{ kind: 'guide', slug: 'sss-retirement-benefit' }, { kind: 'calculator', slug: 'sss-pension' }] },
        { heading: 'Tingnan ang retirement pay mula sa employer', text: 'May karapatan sa retirement pay mula sa employer ang mga empleyado sa pribadong sektor na umabot sa edad at taon ng serbisyong itinakda.', links: [{ kind: 'guide', slug: 'retirement-pay' }, { kind: 'calculator', slug: 'retirement-pay' }] },
        { heading: 'PhilHealth bilang senior citizen', text: 'Alamin kung paano gumagana ang PhilHealth coverage kapag senior citizen ka na.', links: [{ kind: 'guide', slug: 'philhealth-senior-citizens' }] },
        { heading: 'Kumuha ng senior citizen ID at discount', text: 'Pagdating ng 60, kumuha ng OSCA ID para sa 20% discount, express lane at iba pang benepisyo. Puwedeng makatanggap ng ₱1,000 kada buwan na social pension ang mga indigent na senior.', links: [{ kind: 'guide', slug: 'senior-citizen-benefits' }] },
        { heading: 'Maghanap ng opisina', text: 'Kung kailangang pumunta nang personal, hanapin ang pinakamalapit na sangay.', links: [{ kind: 'offices', agency: 'sss' }, { kind: 'offices', agency: 'philhealth' }] },
      ],
    },
  },
  {
    slug: 'death-in-the-family',
    en: {
      title: 'A death in the family: SSS death and funeral benefits and PSA certificates',
      short: 'A death in the family',
      description: 'What families can claim and request after a death in the Philippines: the SSS death benefit, the SSS funeral benefit, and PSA certificates.',
      intro: 'We are sorry for your loss. These are the benefits and documents families usually need, with a guide for each.',
      steps: [
        { heading: 'SSS death benefit', text: 'The spouse and children of an SSS member may receive a monthly pension or a lump sum.', links: [{ kind: 'guide', slug: 'sss-death-benefit' }] },
        { heading: 'SSS funeral benefit', text: 'Whoever paid for the funeral of an SSS member or pensioner can claim this.', links: [{ kind: 'guide', slug: 'sss-funeral-benefit' }] },
        { heading: 'DSWD burial assistance', text: 'Families in crisis can also ask the DSWD for funeral assistance under AICS, once for each family member who died.', links: [{ kind: 'guide', slug: 'dswd-aics' }] },
        // PSA Serbilis lists death certificates at the same prices as birth certificates.
        { heading: 'If you are now raising children alone', text: 'A parent whose spouse died can get a Solo Parent ID, which comes with a ₱1,000 monthly subsidy for low earners, discounts on baby needs and parental leave.', links: [{ kind: 'guide', slug: 'solo-parent' }] },
        { heading: 'PSA certificates', text: 'Claims usually need PSA documents. PSA Serbilis issues death certificates the same way as birth certificates, for immediate family.', links: [{ kind: 'guide', slug: 'psa-birth-certificate' }] },
        { heading: 'Find an office', text: 'If you need to file in person, find the nearest SSS branch.', links: [{ kind: 'offices', agency: 'sss' }] },
      ],
    },
    fil: {
      title: 'May pumanaw sa pamilya: SSS death at funeral benefit at mga PSA certificate',
      short: 'May pumanaw sa pamilya',
      description: 'Ano ang puwedeng i-claim at i-request ng pamilya pagkatapos may pumanaw sa Pilipinas: ang SSS death benefit, SSS funeral benefit at mga PSA certificate.',
      intro: 'Nakikiramay kami. Ito ang mga benepisyo at dokumentong karaniwang kailangan ng pamilya, may gabay sa bawat isa.',
      steps: [
        { heading: 'SSS death benefit', text: 'Puwedeng makatanggap ng buwanang pension o lump sum ang asawa at mga anak ng miyembro ng SSS.', links: [{ kind: 'guide', slug: 'sss-death-benefit' }] },
        { heading: 'SSS funeral benefit', text: 'Ang nagbayad ng libing ng miyembro o pensioner ng SSS ang puwedeng mag-claim nito.', links: [{ kind: 'guide', slug: 'sss-funeral-benefit' }] },
        { heading: 'Burial assistance ng DSWD', text: 'Puwede ring humingi sa DSWD ng funeral assistance sa ilalim ng AICS ang mga pamilyang nasa krisis, isang beses para sa bawat pumanaw na kapamilya.', links: [{ kind: 'guide', slug: 'dswd-aics' }] },
        { heading: 'Kung mag-isa mo nang pinalalaki ang mga anak', text: 'Ang magulang na pumanaw ang asawa ay puwedeng kumuha ng Solo Parent ID, na may ₱1,000 buwanang subsidy para sa mababa ang kita, discount sa pangangailangan ng bata at parental leave.', links: [{ kind: 'guide', slug: 'solo-parent' }] },
        { heading: 'Mga PSA certificate', text: 'Karaniwang kailangan ng PSA documents sa claim. Naglalabas ang PSA Serbilis ng death certificate sa parehong paraan ng birth certificate, para sa immediate family.', links: [{ kind: 'guide', slug: 'psa-birth-certificate' }] },
        { heading: 'Maghanap ng opisina', text: 'Kung kailangang mag-file nang personal, hanapin ang pinakamalapit na sangay ng SSS.', links: [{ kind: 'offices', agency: 'sss' }] },
      ],
    },
  },
  {
    slug: 'working-abroad',
    en: {
      title: 'Working abroad as an OFW: passport, SSS, OWWA, PhilHealth and Pag-IBIG',
      short: 'Working abroad',
      description: 'A checklist for OFWs: getting a passport, staying covered by SSS, what OWWA membership gives you and your family, PhilHealth premiums, and Pag-IBIG savings and loans.',
      intro: 'Working abroad means keeping your government memberships active from far away. Here is what to look into, with a guide for each.',
      steps: [
        { heading: 'Get or renew your passport', text: 'Book a DFA appointment and bring your PSA birth certificate and a valid ID.', links: [{ kind: 'guide', slug: 'passport-requirements' }, { kind: 'offices', agency: 'dfa' }] },
        // Compulsory SSS coverage and the Dec 31 / Jan 31 deadlines: SSS OFW Member page.
        { heading: 'Keep paying SSS', text: 'SSS is compulsory for OFWs. Land-based OFWs pay January to September contributions by December 31, and October to December by January 31.', links: [{ kind: 'guide', slug: 'sss-for-ofws' }] },
        { heading: 'Know your OWWA benefits', text: 'OWWA members and their families can get death, disability, medical, livelihood and education assistance.', links: [{ kind: 'guide', slug: 'owwa-benefits' }] },
        // Overseas Filipinos (except sea-based) are self-paying; all premiums due by Dec 31: PhilHealth Circular PC2026-0011.
        { heading: 'Keep PhilHealth active', text: 'Overseas Filipinos other than sea-based workers pay PhilHealth as self-paying members. All premiums for the year are due by December 31.', links: [{ kind: 'page', path: '/deadlines', title: { en: 'Payment and filing deadlines', fil: 'Mga deadline sa pagbabayad at pag-file' } }] },
        { heading: 'Save and borrow with Pag-IBIG', text: 'Grow your savings with MP2, and borrow against your Pag-IBIG savings when you need cash.', links: [{ kind: 'guide', slug: 'pagibig-mp2' }, { kind: 'guide', slug: 'pagibig-multi-purpose-loan' }] },
      ],
    },
    fil: {
      title: 'Pagtatrabaho sa abroad bilang OFW: passport, SSS, OWWA, PhilHealth at Pag-IBIG',
      short: 'Pagtatrabaho sa abroad',
      description: 'Checklist para sa OFW: pagkuha ng passport, pananatili sa SSS, ano ang naibibigay ng OWWA sa iyo at sa pamilya mo, premium sa PhilHealth, at ipon at loan sa Pag-IBIG.',
      intro: 'Ang pagtatrabaho sa abroad ay nangangahulugang pananatilihing aktibo ang mga membership mo sa gobyerno kahit malayo ka. Narito ang dapat tingnan, may gabay sa bawat isa.',
      steps: [
        { heading: 'Kumuha o mag-renew ng passport', text: 'Mag-book ng appointment sa DFA at dalhin ang PSA birth certificate at isang valid ID.', links: [{ kind: 'guide', slug: 'passport-requirements' }, { kind: 'offices', agency: 'dfa' }] },
        { heading: 'Ituloy ang hulog sa SSS', text: 'Sapilitan ang SSS para sa OFW. Ang land-based na OFW ay nagbabayad ng hulog para sa Enero hanggang Setyembre bago mag-Disyembre 31, at Oktubre hanggang Disyembre bago mag-Enero 31.', links: [{ kind: 'guide', slug: 'sss-for-ofws' }] },
        { heading: 'Alamin ang mga benepisyo ng OWWA', text: 'Puwedeng makakuha ang mga miyembro ng OWWA at kanilang pamilya ng tulong sa pagpanaw, kapansanan, medical, kabuhayan at pag-aaral.', links: [{ kind: 'guide', slug: 'owwa-benefits' }] },
        { heading: 'Panatilihing aktibo ang PhilHealth', text: 'Ang mga overseas Filipino maliban sa sea-based ay nagbabayad sa PhilHealth bilang self-paying member. Dapat bayad na ang lahat ng premium ng taon bago o sa Disyembre 31.', links: [{ kind: 'page', path: '/deadlines', title: { en: 'Payment and filing deadlines', fil: 'Mga deadline sa pagbabayad at pag-file' } }] },
        { heading: 'Mag-ipon at humiram sa Pag-IBIG', text: 'Palaguin ang ipon sa MP2, at humiram gamit ang ipon mo sa Pag-IBIG kapag kailangan mo ng pera.', links: [{ kind: 'guide', slug: 'pagibig-mp2' }, { kind: 'guide', slug: 'pagibig-multi-purpose-loan' }] },
      ],
    },
  },
  {
    slug: 'getting-married',
    en: {
      title: 'Getting married: PSA CENOMAR, marriage certificate and updating your records',
      short: 'Getting married',
      description: 'What to get and update when you marry in the Philippines: the PSA CENOMAR and marriage certificate, changing your surname with Pag-IBIG, SSS and PhilHealth, your passport, and planning a home.',
      intro: 'Getting married comes with documents to request and records to update. Here is what to look into, with a guide for each.',
      steps: [
        // Fees: PSA Serbilis home page.
        { heading: 'Get your PSA documents', text: 'Order a CENOMAR (₱430 delivered) or, after the wedding, your PSA marriage certificate (₱330 delivered) online through PSA Serbilis.', links: [{ kind: 'guide', slug: 'psa-marriage-cenomar' }] },
        // Pag-IBIG membership page: MCIF + PSA marriage certificate + valid ID for change of name due to marriage.
        { heading: 'Update your surname and civil status', text: 'If you take your spouse’s surname, update each agency. Pag-IBIG asks for its Member’s Change of Information Form, a photocopy of the PSA marriage certificate and a valid ID.', links: [{ kind: 'guide', slug: 'pagibig-registration' }, { kind: 'guide', slug: 'sss-number-registration' }, { kind: 'guide', slug: 'philhealth-registration' }] },
        { heading: 'Your passport', text: 'If you want your married name on your passport, check the DFA requirements before booking an appointment.', links: [{ kind: 'guide', slug: 'passport-requirements' }] },
        { heading: 'Plan for a home', text: 'Pag-IBIG members can borrow up to ₱10 million for a house, and may add up to two co-borrowers.', links: [{ kind: 'guide', slug: 'pagibig-housing-loan' }, { kind: 'calculator', slug: 'pagibig-housing-loan' }] },
      ],
    },
    fil: {
      title: 'Pagpapakasal: PSA CENOMAR, marriage certificate at pag-update ng records',
      short: 'Pagpapakasal',
      description: 'Ano ang kukunin at ia-update kapag ikinasal sa Pilipinas: ang PSA CENOMAR at marriage certificate, pagpapalit ng apelyido sa Pag-IBIG, SSS at PhilHealth, ang passport, at pagpaplano ng bahay.',
      intro: 'Kasama sa pagpapakasal ang mga dokumentong ire-request at records na ia-update. Narito ang mga dapat tingnan, may gabay sa bawat isa.',
      steps: [
        { heading: 'Kunin ang mga PSA document', text: 'Mag-order ng CENOMAR (₱430 ide-deliver) o, pagkatapos ng kasal, ng PSA marriage certificate (₱330 ide-deliver) online sa PSA Serbilis.', links: [{ kind: 'guide', slug: 'psa-marriage-cenomar' }] },
        { heading: 'I-update ang apelyido at civil status', text: 'Kung gagamitin mo ang apelyido ng asawa, i-update ang bawat ahensya. Hinihingi ng Pag-IBIG ang Member’s Change of Information Form, photocopy ng PSA marriage certificate at valid ID.', links: [{ kind: 'guide', slug: 'pagibig-registration' }, { kind: 'guide', slug: 'sss-number-registration' }, { kind: 'guide', slug: 'philhealth-registration' }] },
        { heading: 'Ang passport mo', text: 'Kung gusto mong nakalagay ang apelyido sa pagkakasal sa passport, tingnan muna ang requirements ng DFA bago mag-book ng appointment.', links: [{ kind: 'guide', slug: 'passport-requirements' }] },
        { heading: 'Magplano para sa bahay', text: 'Puwedeng humiram ang miyembro ng Pag-IBIG nang hanggang ₱10 milyon para sa bahay, at puwedeng magdagdag ng hanggang dalawang co-borrower.', links: [{ kind: 'guide', slug: 'pagibig-housing-loan' }, { kind: 'calculator', slug: 'pagibig-housing-loan' }] },
      ],
    },
  },
  {
    slug: 'buying-a-house',
    en: {
      title: 'Buying a house with a Pag-IBIG housing loan: rates, requirements and monthly payments',
      short: 'Buying a house',
      description: 'Steps to buy a home with Pag-IBIG: check if you qualify, estimate your monthly amortization, see if the 3% Affordable Housing Loan fits, and prepare your documents.',
      intro: 'For most Filipinos, the Pag-IBIG housing loan is the cheapest way to buy or build a home. Here is what to do, with a guide or tool for each step.',
      steps: [
        { heading: 'Make sure you are a Pag-IBIG member', text: 'You need a Pag-IBIG MID number and contributions on record. You can register online.', links: [{ kind: 'guide', slug: 'pagibig-registration' }] },
        // Regular Housing Loan page: 24 monthly savings, age 65 at application, 70 at maturity.
        { heading: 'Check if you qualify', text: 'You need at least 24 monthly savings (missing months can be paid in a lump sum) and must be no older than 65 when you apply and 70 when the loan ends.', links: [{ kind: 'guide', slug: 'pagibig-housing-loan' }] },
        { heading: 'Estimate your monthly payment', text: 'Try different amounts, terms and the current promo and regular rates.', links: [{ kind: 'calculator', slug: 'pagibig-housing-loan' }] },
        // Affordable Housing Loan page.
        { heading: 'See if the 3% rate applies to you', text: 'Members earning less than ₱47,855.82 a month in NCR, or ₱34,685.82 outside NCR, can get 3% for the first 5 years on socialized homes. OFWs qualify whatever their income.', links: [{ kind: 'guide', slug: 'pagibig-housing-loan' }] },
        { heading: 'Grow your savings while you wait', text: 'MP2 savings earn tax-free dividends and can help with your down payment or other costs.', links: [{ kind: 'guide', slug: 'pagibig-mp2' }, { kind: 'calculator', slug: 'pagibig-mp2' }] },
      ],
    },
    fil: {
      title: 'Pagbili ng bahay gamit ang Pag-IBIG housing loan: rate, requirements at buwanang hulog',
      short: 'Pagbili ng bahay',
      description: 'Mga hakbang sa pagbili ng bahay gamit ang Pag-IBIG: alamin kung qualified ka, tantiyahin ang buwanang hulog, tingnan kung pasok ka sa 3% Affordable Housing Loan, at ihanda ang mga dokumento.',
      intro: 'Para sa karamihan ng Pilipino, ang Pag-IBIG housing loan ang pinakamurang paraan para bumili o magpatayo ng bahay. Narito ang gagawin, may gabay o tool sa bawat hakbang.',
      steps: [
        { heading: 'Siguraduhing miyembro ka ng Pag-IBIG', text: 'Kailangan mo ng Pag-IBIG MID number at nakatalang hulog. Puwedeng mag-register online.', links: [{ kind: 'guide', slug: 'pagibig-registration' }] },
        { heading: 'Alamin kung qualified ka', text: 'Kailangan ng hindi bababa sa 24 na buwanang hulog (puwedeng bayaran nang bagsakan ang kulang) at hindi lampas 65 taong gulang pag-apply at 70 pagtatapos ng loan.', links: [{ kind: 'guide', slug: 'pagibig-housing-loan' }] },
        { heading: 'Tantiyahin ang buwanang hulog', text: 'Subukan ang iba’t ibang halaga, tagal at ang kasalukuyang promo at regular na rate.', links: [{ kind: 'calculator', slug: 'pagibig-housing-loan' }] },
        { heading: 'Tingnan kung pasok ka sa 3%', text: 'Ang mga miyembrong kumikita ng mas mababa sa ₱47,855.82 kada buwan sa NCR, o ₱34,685.82 sa labas ng NCR, ay puwedeng makakuha ng 3% sa unang 5 taon para sa socialized na bahay. Qualified ang OFW anuman ang kita.', links: [{ kind: 'guide', slug: 'pagibig-housing-loan' }] },
        { heading: 'Palaguin ang ipon habang naghihintay', text: 'May tax-free na dibidendo ang MP2 at makakatulong sa down payment o iba pang gastos.', links: [{ kind: 'guide', slug: 'pagibig-mp2' }, { kind: 'calculator', slug: 'pagibig-mp2' }] },
      ],
    },
  },
  {
    slug: 'starting-a-business',
    en: {
      title: 'Starting a small business: DTI business name, permits, TIN and your SSS, PhilHealth and Pag-IBIG',
      short: 'Starting a business',
      description: 'A checklist for new sole proprietors in the Philippines: register your business name with the DTI, get a mayor’s permit, your TIN, and keep your SSS, PhilHealth and Pag-IBIG going as self-employed.',
      intro: 'Starting a business means registering it and keeping your own government contributions going. Here is the usual order, with a guide for each step.',
      steps: [
        // DTI BNRS FAQ: fees and 5-year validity.
        { heading: 'Register your business name with the DTI', text: 'Register online for ₱200 to ₱2,000 depending on coverage, plus ₱30 documentary stamp tax. It is valid for 5 years.', links: [{ kind: 'guide', slug: 'dti-business-name' }] },
        // DTI BNRS FAQ: a business name registration only gives legal identity; a business/mayor's permit is needed to operate.
        { heading: 'Get a business or mayor’s permit', text: 'The DTI registration only gives your business a legal identity. To operate, you still need a business or mayor’s permit from your city or municipal hall.', links: [] },
        { heading: 'Register with the BIR', text: 'You need a TIN to deal with the BIR and other government offices.', links: [{ kind: 'guide', slug: 'tin-registration' }] },
        // SSS compulsory coverage (self-employed), PhilHealth informal economy registration, Pag-IBIG ₱400 for self-employed.
        { heading: 'Keep your SSS, PhilHealth and Pag-IBIG', text: 'SSS is compulsory for the self-employed. Register with PhilHealth at a PhilHealth office as a self-earning member. Self-employed Pag-IBIG members pay ₱400 a month.', links: [{ kind: 'guide', slug: 'sss-number-registration' }, { kind: 'guide', slug: 'philhealth-registration' }, { kind: 'guide', slug: 'pagibig-registration' }] },
        { heading: 'Mark the payment deadlines', text: 'See when self-employed SSS and PhilHealth contributions and BIR returns are due.', links: [{ kind: 'page', path: '/deadlines', title: { en: 'Deadlines: SSS, PhilHealth, BIR', fil: 'Mga deadline: SSS, PhilHealth, BIR' } }] },
      ],
    },
    fil: {
      title: 'Pagsisimula ng maliit na negosyo: DTI business name, permit, TIN at ang SSS, PhilHealth at Pag-IBIG mo',
      short: 'Pagsisimula ng negosyo',
      description: 'Checklist para sa bagong sole proprietor sa Pilipinas: irehistro ang business name sa DTI, kumuha ng mayor’s permit, TIN, at ituloy ang SSS, PhilHealth at Pag-IBIG bilang self-employed.',
      intro: 'Kasama sa pagsisimula ng negosyo ang pagpaparehistro nito at ang pagtuloy ng sarili mong hulog sa gobyerno. Narito ang karaniwang pagkakasunod-sunod, may gabay sa bawat hakbang.',
      steps: [
        { heading: 'Irehistro ang business name sa DTI', text: 'Magrehistro online sa halagang ₱200 hanggang ₱2,000 depende sa saklaw, dagdag ang ₱30 na documentary stamp tax. 5 taon ang bisa nito.', links: [{ kind: 'guide', slug: 'dti-business-name' }] },
        { heading: 'Kumuha ng business o mayor’s permit', text: 'Legal na pagkakakilanlan lang ng negosyo ang ibinibigay ng rehistro sa DTI. Para makapag-operate, kailangan mo pa rin ng business o mayor’s permit mula sa city o municipal hall.', links: [] },
        { heading: 'Magparehistro sa BIR', text: 'Kailangan mo ng TIN sa pakikipag-ugnayan sa BIR at iba pang tanggapan ng gobyerno.', links: [{ kind: 'guide', slug: 'tin-registration' }] },
        { heading: 'Ituloy ang SSS, PhilHealth at Pag-IBIG', text: 'Sapilitan ang SSS sa self-employed. Magparehistro sa PhilHealth sa opisina nito bilang self-earning member. ₱400 kada buwan ang hulog ng self-employed sa Pag-IBIG.', links: [{ kind: 'guide', slug: 'sss-number-registration' }, { kind: 'guide', slug: 'philhealth-registration' }, { kind: 'guide', slug: 'pagibig-registration' }] },
        { heading: 'Tandaan ang mga deadline', text: 'Alamin kung kailan dapat bayaran ang hulog ng self-employed sa SSS at PhilHealth at ang mga return sa BIR.', links: [{ kind: 'page', path: '/deadlines', title: { en: 'Deadlines: SSS, PhilHealth, BIR', fil: 'Mga deadline: SSS, PhilHealth, BIR' } }] },
      ],
    },
  },
  {
    slug: 'going-to-college',
    en: {
      title: 'Going to college: free tuition, TES, Tulong Dunong and DOST scholarships',
      short: 'Going to college',
      description: 'Ways to pay for college in the Philippines: free tuition in state and local colleges, the Tertiary Education Subsidy, the Tulong Dunong grant, the DOST-SEI scholarship, and help for children of solo parents.',
      intro: 'College can cost much less than you think. Here are the government programs that help, with a guide for each.',
      steps: [
        // UniFAST FHE page.
        { heading: 'Study free in a state or local college', text: 'Students in SUCs and CHED-recognized LUCs pay no tuition and no other school fees, if they have no previous undergraduate degree and do not overstay their program.', links: [{ kind: 'guide', slug: 'college-free-tuition' }] },
        // UniFAST TES page.
        { heading: 'Apply for TES or Tulong Dunong', text: 'TES gives ₱20,000 a year in state and local colleges and ₱27,000 in private colleges, prioritizing poorer households. Tulong Dunong gives ₱7,500 a semester to students from households earning up to ₱400,000 a year.', links: [{ kind: 'guide', slug: 'college-free-tuition' }] },
        // DOST-SEI UGS page.
        { heading: 'Take the DOST-SEI scholarship exam', text: 'STEM students, and the top 5% of other strands, can apply in their Grade 12 year and take the qualifying exam.', links: [{ kind: 'guide', slug: 'dost-scholarship' }] },
        // Solo parent IRR Sec. 26.
        { heading: 'Children of solo parents', text: 'DepEd, CHED and TESDA give a full scholarship to one child of a solo parent who meets their qualifications.', links: [{ kind: 'guide', slug: 'solo-parent' }] },
        { heading: 'Prepare your documents', text: 'Schools and scholarships usually ask for your PSA birth certificate and a valid ID.', links: [{ kind: 'guide', slug: 'psa-birth-certificate' }, { kind: 'guide', slug: 'national-id-registration' }] },
      ],
    },
    fil: {
      title: 'Pagpasok sa kolehiyo: libreng tuition, TES, Tulong Dunong at DOST scholarship',
      short: 'Pagpasok sa kolehiyo',
      description: 'Mga paraan para mabayaran ang kolehiyo sa Pilipinas: libreng tuition sa state at local colleges, Tertiary Education Subsidy, Tulong Dunong, DOST-SEI scholarship, at tulong sa anak ng solo parent.',
      intro: 'Puwedeng mas mura ang kolehiyo kaysa inaakala mo. Narito ang mga programa ng gobyerno na makakatulong, may gabay sa bawat isa.',
      steps: [
        { heading: 'Mag-aral nang libre sa state o local college', text: 'Walang binabayarang tuition at iba pang school fees ang mga estudyante sa SUC at CHED-recognized na LUC, kung wala silang naunang undergraduate degree at hindi lumalampas sa tagal ng programa.', links: [{ kind: 'guide', slug: 'college-free-tuition' }] },
        { heading: 'Mag-apply ng TES o Tulong Dunong', text: 'Nagbibigay ang TES ng ₱20,000 kada taon sa state at local colleges at ₱27,000 sa pribado, uunahin ang mas mahihirap na sambahayan. Nagbibigay ang Tulong Dunong ng ₱7,500 kada semestre sa estudyanteng ang sambahayan ay kumikita ng hanggang ₱400,000 kada taon.', links: [{ kind: 'guide', slug: 'college-free-tuition' }] },
        { heading: 'Kumuha ng DOST-SEI scholarship exam', text: 'Puwedeng mag-apply sa Grade 12 ang mga STEM student, at ang top 5% ng ibang strand, at kumuha ng qualifying exam.', links: [{ kind: 'guide', slug: 'dost-scholarship' }] },
        { heading: 'Anak ng solo parent', text: 'Nagbibigay ang DepEd, CHED at TESDA ng full scholarship sa isang anak ng solo parent na pasok sa kanilang qualifications.', links: [{ kind: 'guide', slug: 'solo-parent' }] },
        { heading: 'Ihanda ang mga dokumento', text: 'Karaniwang hinihingi ng paaralan at scholarship ang PSA birth certificate at valid ID.', links: [{ kind: 'guide', slug: 'psa-birth-certificate' }, { kind: 'guide', slug: 'national-id-registration' }] },
      ],
    },
  },
  {
    slug: 'hit-by-a-calamity',
    en: {
      title: 'Hit by a typhoon, flood or other calamity: loans, DSWD aid and replacing documents',
      short: 'Hit by a calamity',
      description: 'What help you can get after a typhoon, flood or other disaster in the Philippines: class suspensions, the SSS calamity loan, DSWD cash relief, GSIS emergency loans, and replacing lost documents.',
      intro: 'After a disaster, several agencies open special help. Here is where to look, with a guide for each.',
      steps: [
        { heading: 'Check class and work suspensions', text: 'See the latest walang pasok announcements from official sources.', links: [{ kind: 'page', path: '/walang-pasok', title: { en: 'Walang pasok today', fil: 'Walang pasok ngayon' } }] },
        { heading: 'Borrow from SSS', text: 'SSS members in areas declared under a state of calamity can apply for the SSS calamity loan.', links: [{ kind: 'guide', slug: 'sss-calamity-loan' }] },
        // DSWD Crisis Intervention FAQs: cash relief documents include a declaration of a state of calamity.
        { heading: 'Ask the DSWD for help', text: 'Under AICS, families in crisis can get cash relief, food and other assistance. A declaration of a state of calamity is one of the accepted documents.', links: [{ kind: 'guide', slug: 'dswd-aics' }] },
        // GSIS "Areas eligible for emergency loan" page.
        { heading: 'Government employees and GSIS pensioners', text: 'Active GSIS members and old-age pensioners in areas under a state of calamity can apply for the GSIS Emergency Loan. GSIS lists the eligible areas on its website.', links: [] },
        { heading: 'Replace lost documents', text: 'Request new copies of your PSA certificates online, and see how to get your National ID.', links: [{ kind: 'guide', slug: 'psa-birth-certificate' }, { kind: 'guide', slug: 'national-id-registration' }] },
      ],
    },
    fil: {
      title: 'Tinamaan ng bagyo, baha o iba pang sakuna: loan, tulong ng DSWD at pagpapalit ng dokumento',
      short: 'Tinamaan ng sakuna',
      description: 'Anong tulong ang makukuha pagkatapos ng bagyo, baha o iba pang sakuna sa Pilipinas: suspensyon ng klase, SSS calamity loan, cash relief ng DSWD, GSIS emergency loan, at pagpapalit ng nawalang dokumento.',
      intro: 'Pagkatapos ng sakuna, nagbubukas ng espesyal na tulong ang iba’t ibang ahensya. Narito kung saan titingin, may gabay sa bawat isa.',
      steps: [
        { heading: 'Tingnan ang suspensyon ng klase at trabaho', text: 'Tingnan ang pinakabagong anunsyo ng walang pasok mula sa opisyal na source.', links: [{ kind: 'page', path: '/walang-pasok', title: { en: 'Walang pasok today', fil: 'Walang pasok ngayon' } }] },
        { heading: 'Humiram sa SSS', text: 'Puwedeng mag-apply ng SSS calamity loan ang mga miyembrong nasa lugar na idineklarang nasa state of calamity.', links: [{ kind: 'guide', slug: 'sss-calamity-loan' }] },
        { heading: 'Humingi ng tulong sa DSWD', text: 'Sa ilalim ng AICS, puwedeng makatanggap ng cash relief, pagkain at iba pang tulong ang mga pamilyang nasa krisis. Kasama sa tinatanggap na dokumento ang deklarasyon ng state of calamity.', links: [{ kind: 'guide', slug: 'dswd-aics' }] },
        { heading: 'Kawani ng gobyerno at GSIS pensioner', text: 'Puwedeng mag-apply ng GSIS Emergency Loan ang mga aktibong miyembro at old-age pensioner ng GSIS na nasa lugar na nasa state of calamity. Nakalista sa website ng GSIS ang mga kwalipikadong lugar.', links: [] },
        { heading: 'Palitan ang nawalang dokumento', text: 'Mag-request online ng bagong kopya ng PSA certificate, at alamin kung paano kumuha ng National ID.', links: [{ kind: 'guide', slug: 'psa-birth-certificate' }, { kind: 'guide', slug: 'national-id-registration' }] },
      ],
    },
  },
];

export const getLifeEvent = (slug: string) => LIFE_EVENTS.find((e) => e.slug === slug);

export const LIFE_COPY: Record<Locale, { nav: string; title: string; description: string; intro: string; guide: string; calculator: string; table: string; offices: string; page: string }> = {
  en: {
    nav: 'Life events',
    title: 'Government services by life event: first job, marriage, baby, house, business, college, job loss, calamity, retirement',
    description: 'Step-by-step checklists of the government documents, benefits and offices you need for life’s big moments in the Philippines, linked to official-source guides.',
    intro: 'Pick what is happening in your life, and see the government documents, benefits and offices that apply, in order.',
    guide: 'Guide',
    calculator: 'Calculator',
    table: 'Table',
    offices: 'Office finder',
    page: 'Page',
  },
  fil: {
    nav: 'Mga yugto ng buhay',
    title: 'Serbisyo ng gobyerno ayon sa yugto ng buhay: trabaho, kasal, baby, bahay, negosyo, kolehiyo, sakuna, pagreretiro',
    description: 'Mga checklist ng dokumento, benepisyo at opisina ng gobyerno na kailangan sa malalaking yugto ng buhay sa Pilipinas, naka-link sa mga gabay mula sa opisyal na source.',
    intro: 'Piliin kung ano ang nangyayari sa buhay mo, at tingnan ang mga dokumento, benepisyo at opisina ng gobyerno na kailangan, ayon sa pagkakasunod-sunod.',
    guide: 'Gabay',
    calculator: 'Calculator',
    table: 'Table',
    offices: 'Hanapin ang opisina',
    page: 'Pahina',
  },
};
