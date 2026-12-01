// Short vertical videos for TikTok, Facebook Reels and YouTube Shorts.
// Every number here is taken from the site's verified content (calculator explainers,
// holiday list from Proclamation No. 1427, SSS maternity guide); nothing is new.
//
// Slide kinds:
//   hook   { kicker, title, sub? }        opening slide, big title
//   big    { title, value, sub? }         one big number or formula
//   list   { title, items: [main, sub?] } up to 4 rows
//   cta    { title, sub }                 closing slide with the site address
// `secs` sets how long a slide stays on screen.

export const VIDEOS = [
  {
    // From DOLE Labor Advisory No. 12, s. 2025 and Proclamation No. 1006 (the holiday pay guide and calculator).
    slug: 'holiday-pay-december',
    link: 'ayudawatch.com/fil/calculators/holiday-pay',
    caption:
      'Magkano ang sahod mo sa Pasko at Rizal Day? 🎄 200% sa regular holiday, 130% sa special day. Libreng holiday pay calculator sa ayudawatch.com #holidaypay #Pasko #sahod #DOLE',
    slides: [
      { kind: 'hook', kicker: 'HOLIDAY PAY DISYEMBRE', title: 'Magkano ang sahod mo sa Pasko?', sub: 'Dis 24, 25, 30 at 31', secs: 3 },
      {
        kind: 'list',
        title: 'Mga holiday ngayong Disyembre',
        items: [
          ['Dis 24 · Bisperas ng Pasko', 'special non-working day'],
          ['Dis 25 · Pasko', 'regular holiday'],
          ['Dis 30 · Araw ni Rizal', 'regular holiday'],
          ['Dis 31 · Huling Araw ng Taon', 'special non-working day'],
        ],
        secs: 5,
      },
      {
        kind: 'list',
        title: 'Kung nagtrabaho ka',
        items: [
          ['Regular holiday', '200% ng arawang sahod'],
          ['Special non-working day', '130% ng arawang sahod'],
          ['Regular holiday na rest day mo rin', '260% ng arawang sahod'],
        ],
        secs: 5,
      },
      { kind: 'big', title: 'Halimbawa', value: '₱800 × 200% = ₱1,600', sub: '8 oras na trabaho sa Pasko, kung ₱800 ang arawang sahod mo', secs: 4 },
      {
        kind: 'list',
        title: 'Kung hindi ka nagtrabaho',
        items: [
          ['Regular holiday: 100%', 'kung pumasok o naka-paid leave ka sa araw ng trabaho bago nito'],
          ['Special day: “no work, no pay”', 'maliban kung iba ang patakaran ng kompanya'],
        ],
        secs: 5,
      },
      { kind: 'cta', title: 'Kuwentahin ang sa’yo', sub: 'Libreng holiday pay calculator', secs: 4 },
    ],
  },
  {
    slug: 'thirteenth-month',
    link: 'ayudawatch.com/fil/calculators/thirteenth-month',
    caption:
      'Magkano ang 13th month pay mo? 💸 Formula: kabuuang basic pay mula Enero–Disyembre ÷ 12. Deadline: Disyembre 24, 2026. Libreng calculator sa ayudawatch.com #13thmonthpay #13thmonth #sahod #trabaho #DOLE',
    slides: [
      { kind: 'hook', kicker: '13TH MONTH PAY 2026', title: 'Magkano ang 13th month mo?', sub: 'Deadline: Disyembre 24', secs: 3 },
      { kind: 'big', title: 'Ang formula', value: 'Kabuuang basic pay (Enero–Disyembre) ÷ 12', secs: 4 },
      {
        kind: 'list',
        title: 'Mga halimbawa',
        items: [
          ['₱18,000/buwan, buong taon', '= ₱18,000'],
          ['₱18,000/buwan, nag-resign ng Setyembre', '9 buwan → ₱13,500'],
          ['₱20,000/buwan, natanggap ng Oktubre', '3 buwan → ₱5,000'],
        ],
        secs: 5,
      },
      {
        kind: 'list',
        title: 'Dapat mong malaman',
        items: [
          ['Walang tax hanggang ₱90,000', 'kasama ang ibang bonus (TRAIN law)'],
          ['Hindi kasama ang OT at holiday pay', 'maliban kung nasa kontrata'],
          ['Nag-resign? May pro-rated ka pa rin', ''],
        ],
        secs: 5,
      },
      { kind: 'cta', title: 'Kuwentahin ang sa’yo', sub: 'Libreng 13th month calculator', secs: 4 },
    ],
  },
  {
    slug: 'long-weekends-2027',
    link: 'ayudawatch.com/fil/holidays/2027',
    caption:
      '7 long weekend sa 2027! 🗓️ Mula sa opisyal na Proclamation No. 1427. Kumpletong listahan at holiday pay rates sa ayudawatch.com #longweekend #holidays2027 #bakasyon #Pilipinas',
    slides: [
      { kind: 'hook', kicker: 'HOLIDAYS 2027', title: '7 long weekend sa 2027', sub: 'I-plan na ang bakasyon!', secs: 3 },
      {
        kind: 'list',
        title: 'Unang kalahati ng taon',
        items: [
          ['Dis 30, 2026 – Ene 3', '5 araw · Rizal Day at Bagong Taon'],
          ['Marso 25–28', '4 araw · Semana Santa'],
          ['Abril 9–11', '3 araw · Araw ng Kagitingan'],
        ],
        secs: 5,
      },
      {
        kind: 'list',
        title: 'Ikalawang kalahati',
        items: [
          ['Agosto 28–30', '3 araw · Araw ng mga Bayani'],
          ['Okt 30 – Nob 2', '4 araw · Undas'],
          ['Disyembre 24–26', '3 araw · Pasko'],
          ['Dis 30, 2027 – Ene 2, 2028', '4 araw · Rizal Day at Bagong Taon'],
        ],
        secs: 6,
      },
      { kind: 'big', title: 'Opisyal ang mga petsa', value: 'Proclamation No. 1427, s. 2026', sub: 'Kasama ang regular holiday, special non-working day at weekend', secs: 4 },
      { kind: 'cta', title: 'Kumpletong listahan', sub: 'At ang holiday pay rates', secs: 4 },
    ],
  },
  {
    slug: 'sss-maternity',
    link: 'ayudawatch.com/fil/calculators/sss-maternity',
    caption:
      'SSS Maternity Benefit 2026: hanggang ₱70,000 para sa 105 araw 🤱 Sino ang qualified at paano kinukuwenta. Libreng calculator sa ayudawatch.com #SSS #maternitybenefit #nanay #SSSmaternity',
    slides: [
      { kind: 'hook', kicker: 'SSS MATERNITY 2026', title: 'Hanggang ₱70,000 ang maternity mo', sub: 'Paano kinukuwenta?', secs: 3 },
      {
        kind: 'list',
        title: 'Pinakamataas na benepisyo',
        items: [
          ['Live birth · 105 araw', 'hanggang ₱70,000'],
          ['Solo parent · 120 araw', 'hanggang ₱80,000'],
          ['Miscarriage / ETP · 60 araw', 'hanggang ₱40,000'],
        ],
        secs: 5,
      },
      {
        kind: 'list',
        title: 'Sino ang qualified',
        items: [
          ['Kahit 3 buwanang hulog', 'sa 12 buwan bago ang semester ng panganganak'],
          ['Para sa bawat pagbubuntis', 'anuman ang civil status'],
          ['Abisuhan ang employer o SSS', 'tungkol sa pagbubuntis mo'],
        ],
        secs: 5,
      },
      { kind: 'big', title: 'Halimbawa', value: '₱96,000 ÷ 180 × 105 = ₱56,000', sub: 'Kabuuan ng 6 na pinakamataas na monthly salary credit ÷ 180, beses 105 araw', secs: 5 },
      { kind: 'cta', title: 'Kuwentahin ang sa’yo', sub: 'Libreng SSS maternity calculator', secs: 4 },
    ],
  },
  {
    // From the NBI clearance guide (NBI "How to Apply for NBI Clearance" page, read 2026-11-30).
    slug: 'nbi-clearance',
    link: 'ayudawatch.com/fil/guides/nbi-clearance',
    caption:
      'NBI clearance: ₱130 lang, at libre sa first-time jobseeker 🪪 Paano mag-apply online at ano ang dadalhin. Buong gabay sa ayudawatch.com #NBIclearance #trabaho #requirements',
    slides: [
      { kind: 'hook', kicker: 'NBI CLEARANCE', title: 'Paano kumuha ng NBI clearance?', sub: 'Online muna, saka sa branch', secs: 3 },
      { kind: 'big', title: 'Bayad', value: '₱130', sub: 'dagdag ang e-payment service charge na karaniwang ₱25–₱30', secs: 4 },
      {
        kind: 'list',
        title: 'Mga hakbang',
        items: [
          ['Magparehistro sa clearance.nbi.gov.ph', 'gamit ang aktibong mobile number at email'],
          ['Pumili ng branch, petsa at oras', 'saka magbayad (GCash, Maya, 7-Eleven, atbp.)'],
          ['Pumunta sa branch', 'kuha ng litrato, fingerprint at pirma'],
        ],
        secs: 5,
      },
      {
        kind: 'list',
        title: 'Ano ang dadalhin',
        items: [
          ['Reference number o QR code', 'naka-print o nasa phone'],
          ['Patunay ng bayad', 'kapag “PAID” na ang status'],
          ['2 valid government ID', 'orihinal at hindi expired'],
        ],
        secs: 5,
      },
      { kind: 'big', title: 'First-time jobseeker?', value: 'LIBRE', sub: 'sa ilalim ng R.A. 11261, may barangay certificate at oath of undertaking', secs: 4 },
      { kind: 'cta', title: 'Basahin ang buong gabay', sub: 'NBI clearance: requirements at renewal', secs: 4 },
    ],
  },
  {
    // From the passport guide (DFA requirement pages, FAQs and courtesy lane page, read 2026-11-30).
    slug: 'passport',
    link: 'ayudawatch.com/fil/guides/passport-requirements',
    caption:
      'Passport requirements 2026: ₱950 regular, ₱1,200 expedited ✈️ Ano ang dadalhin, gaano katagal at sino ang puwede sa courtesy lane. Buong gabay sa ayudawatch.com #passport #DFA #requirements',
    slides: [
      { kind: 'hook', kicker: 'DFA PASSPORT', title: 'Magkano at ano ang dadalhin?', sub: 'Bago at renewal, 18 pataas', secs: 3 },
      {
        kind: 'list',
        title: 'Bayad',
        items: [
          ['Regular · ₱950', 'mga 10 working days sa Metro Manila, 12 sa labas'],
          ['Expedited · ₱1,200', 'mga 5 working days sa Metro Manila, 7 sa labas'],
        ],
        secs: 5,
      },
      {
        kind: 'list',
        title: 'Bagong passport',
        items: [
          ['Online appointment', 'sa passport.gov.ph'],
          ['PSA birth certificate', 'orihinal at photocopy'],
          ['1 valid ID', 'gaya ng PhilID, UMID o driver’s license'],
        ],
        secs: 5,
      },
      {
        kind: 'list',
        title: 'Walang appointment? Courtesy lane',
        items: [
          ['Senior citizen at PWD', 'may isang kasama'],
          ['Buntis at batang 7 pababa', 'kasama ang magulang'],
          ['Solo parent at OFW', 'may patunay'],
        ],
        secs: 5,
      },
      { kind: 'big', title: 'Bisa ng passport', value: '10 taon', sub: '5 taon kung wala pang 18 nang mag-apply', secs: 4 },
      { kind: 'cta', title: 'Basahin ang buong gabay', sub: 'Passport: requirements, bayad at renewal', secs: 4 },
    ],
  },
  {
    // From the Pag-IBIG housing loan guide and calculator (Pag-IBIG Regular and Affordable Housing Loan pages,
    // read 2026-12-02). Monthly figures computed with lib/housing-loan.ts, principal and interest only.
    slug: 'pagibig-housing-loan',
    link: 'ayudawatch.com/fil/calculators/pagibig-housing-loan',
    caption:
      'Magkano ang hulog sa ₱1M na bahay sa Pag-IBIG? 🏠 Mga ₱5,067 kada buwan sa 4.5% promo rate, 30 taon. Libreng housing loan calculator sa ayudawatch.com #PagIBIG #housingloan #bahay',
    slides: [
      { kind: 'hook', kicker: 'PAG-IBIG HOUSING LOAN 2026', title: 'Magkano ang hulog sa ₱1M na bahay?', sub: 'Sa 4.5% na promo rate', secs: 3 },
      { kind: 'big', title: 'Promo rate hanggang Dis 31, 2026', value: '4.5%', sub: 'sa loan hanggang ₱4.9M, unang 3 taon (5.75% kung lampas ₱4.9M)', secs: 4 },
      {
        kind: 'list',
        title: 'Buwanang hulog sa 4.5%',
        items: [
          ['₱1,000,000 · 30 taon', 'mga ₱5,067 kada buwan'],
          ['₱2,000,000 · 30 taon', 'mga ₱10,134 kada buwan'],
          ['₱3,000,000 · 20 taon', 'mga ₱18,979 kada buwan'],
        ],
        secs: 5,
      },
      {
        kind: 'list',
        title: 'Sino ang qualified',
        items: [
          ['24 na buwanang hulog sa Pag-IBIG', 'puwedeng bayaran nang bagsakan ang kulang'],
          ['Hanggang 65 taong gulang pag-apply', 'at 70 pagtatapos ng loan'],
          ['Hanggang ₱10 milyon', 'babayaran nang hanggang 30 taon'],
        ],
        secs: 5,
      },
      { kind: 'big', title: 'Mababa ang kita?', value: '3%', sub: 'Affordable Housing Loan para sa socialized na bahay, unang 5 taon', secs: 4 },
      { kind: 'cta', title: 'Kuwentahin ang sa’yo', sub: 'Libreng Pag-IBIG housing loan calculator', secs: 4 },
    ],
  },
  {
    // From the minimum wage guide (NWPC summary dated Nov 6, 2026 and the NWPC home page, read 2026-12-02).
    // Only rates that do not change before mid-January 2027 are shown.
    slug: 'minimum-wage',
    link: 'ayudawatch.com/fil/guides/minimum-wage',
    caption:
      'Magkano ang minimum wage sa lugar mo? 💼 ₱755 sa NCR, ₱582 sa Metro Cebu, ₱540 sa Davao. Lahat ng rehiyon at sahod ng kasambahay sa ayudawatch.com #minimumwage #sahod #trabaho',
    slides: [
      { kind: 'hook', kicker: 'MINIMUM WAGE 2026', title: 'Magkano ang minimum wage sa lugar mo?', sub: 'Arawang sahod ayon sa rehiyon', secs: 3 },
      {
        kind: 'list',
        title: 'Luzon',
        items: [
          ['NCR', '₱755 kada araw'],
          ['CALABARZON', '₱550 hanggang ₱645'],
          ['Central Luzon', '₱560 hanggang ₱600 (non-agriculture)'],
        ],
        secs: 5,
      },
      {
        kind: 'list',
        title: 'Visayas at Mindanao',
        items: [
          ['Metro Cebu', '₱582 kada araw'],
          ['Western Visayas', '₱565 hanggang ₱590'],
          ['Davao Region', '₱540 (non-agriculture)'],
        ],
        secs: 5,
      },
      { kind: 'big', title: 'Kasambahay sa NCR', value: '₱7,800', sub: 'minimum na sahod kada buwan', secs: 4 },
      {
        kind: 'list',
        title: 'Tandaan',
        items: [
          ['Rehiyon kung saan ka nagtatrabaho', 'hindi kung saan ka nakatira'],
          ['Iba-iba ang rate', 'ayon sa laki ng negosyo at kung agrikultura'],
        ],
        secs: 5,
      },
      { kind: 'cta', title: 'Tingnan ang lahat ng rehiyon', sub: 'Minimum wage sa 17 rehiyon', secs: 4 },
    ],
  },
];
