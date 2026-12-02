import type { Guide } from './types';

// Sources (read 2026-12-02): NWPC "Summary of Current Regional Daily Minimum Wage Rates, Non-Agriculture,
// Agriculture and Other Wage Categories" (PDF dated November 6, 2026) and the NWPC home page's daily
// minimum wage and domestic worker sections (newer wage orders for Regions I and II, and kasambahay rates).
// Rates are the ones in force on December 2, 2026; scheduled increases are noted.
export const minimumWageGuide: Guide = {
  slug: 'minimum-wage',
  category: 'trabaho',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'NWPC: Summary of current regional daily minimum wage rates', url: 'https://nwpc.dole.gov.ph/?page_id=2439' },
    { name: 'National Wages and Productivity Commission (NWPC)', url: 'https://nwpc.dole.gov.ph/' },
  ],
  en: {
    title: 'Minimum wage in the Philippines 2026, per region (daily rates and kasambahay pay)',
    description:
      'The current daily minimum wage in every region, from NCR’s ₱755 to BARMM, with the wage order behind each rate, scheduled increases, and the monthly minimum pay for kasambahay.',
    intro:
      'Each region’s wage board sets its own minimum wage, so pay differs from NCR to Mindanao. These are the daily rates in force as of December 2, 2026, from the National Wages and Productivity Commission (NWPC).',
    faqs: [
      { q: 'What is the minimum wage in NCR in 2026?', a: '₱755 a day since September 26, 2026 (Wage Order NCR-28). It is ₱718 for agriculture, retail and service businesses with 15 or fewer workers, and manufacturing with fewer than 10 workers.' },
      { q: 'What is the minimum wage in Cebu?', a: '₱582 a day in Expanded Metro Cebu and ₱542 in the rest of Central Visayas (Wage Order ROVII-27, since October 14, 2026).' },
      { q: 'Which region’s minimum wage applies to me?', a: 'The region where you work, not where you live.' },
      { q: 'How much is the minimum pay for kasambahay?', a: '₱7,800 a month in NCR. Other regions range from ₱5,500 to ₱7,500 a month.' },
      { q: 'What if my employer pays below the minimum wage?', a: 'You can ask DOLE for help. Each region’s wage order lists the exact categories and any exemptions.' },
    ],
    sections: [
      {
        heading: 'Luzon',
        points: [
          'NCR: ₱755 a day; ₱718 for agriculture, retail and service businesses with 15 or fewer workers, and manufacturing with fewer than 10 workers (Wage Order NCR-28, since September 26, 2026).',
          'CAR: ₱505 (CAR-24, since December 30, 2025).',
          'Region I (Ilocos): ₱505 for non-agriculture businesses with 10 or more workers; ₱480 for smaller ones and agriculture (RB 1-24). A new order, RB I-25, takes effect December 14, 2026: ₱505 to ₱545.',
          'Region II (Cagayan Valley): ₱500 (RTWPB 2-24). A new order takes effect December 16, 2026: ₱520 to ₱530, then ₱530 to ₱540 from May 1, 2027.',
          'Region III (Central Luzon): ₱560 to ₱600 for non-agriculture; ₱515 to ₱590 for agriculture and retail or service (RBIII-26, rates since April 16, 2026).',
          'Region IV-A (CALABARZON): ₱550 to ₱645; ₱550 for agriculture and retail or service with up to 10 workers (IVA-23, since October 26, 2026).',
          'Region IV-B (MIMAROPA): ₱455 (RB-MIMAROPA-13, since January 1, 2026).',
          'Region V (Bicol): ₱480 (RBV-23, since December 1, 2026).',
        ],
      },
      {
        heading: 'Visayas',
        points: [
          'Region VI (Western Visayas): ₱565 to ₱590 for non-agriculture (₱590 for businesses with more than 10 workers); ₱565 for agriculture (RBVI-30, since November 20, 2026).',
          'Region VII (Central Visayas): ₱582 in Expanded Metro Cebu (Cebu, Mandaue, Lapu-Lapu, Talisay, Danao, Carcar and Naga cities, and Compostela, Consolacion, Cordova, Liloan, Minglanilla and San Fernando); ₱542 elsewhere (ROVII-27, since October 14, 2026).',
          'Region VIII (Eastern Visayas): ₱470 for non-agriculture and retail or service with more than 10 workers; ₱440 for smaller retail or service, cottage industries and agriculture (RB VIII-25, rates since June 1, 2026).',
        ],
      },
      {
        heading: 'Mindanao',
        points: [
          'Region IX (Zamboanga Peninsula): ₱464 for non-agriculture; ₱451 to ₱464 for agriculture and retail or service with 1 to 9 workers (RIX-24, rates since June 1, 2026).',
          'Region X (Northern Mindanao): ₱500 in Cagayan de Oro, Iligan, Malaybalay, Valencia, Gingoog, El Salvador, Ozamiz and nearby towns; ₱485 elsewhere and for retail or service with up to 10 workers (RX-24, rates since May 1, 2026).',
          'Region XI (Davao): ₱540 for non-agriculture; ₱525 for agriculture (RB XI-24, rates since September 1, 2026).',
          'Region XII (SOCCSKSARGEN): ₱476 for non-agriculture, retail and service; ₱459 for agriculture (RB XII-26, since November 22, 2026). These rise to ₱501 and ₱484 on January 1, 2027.',
          'Caraga: ₱475 (RXIII-20, rates since May 1, 2026).',
          'BARMM: ₱436 to ₱461 for non-agriculture; ₱426 to ₱436 for agriculture, depending on the area. The higher rates apply in Cotabato, Lamitan and Marawi cities (BARMM-05, rates since December 1, 2026).',
        ],
      },
      {
        heading: 'Kasambahay (household workers): monthly minimum',
        points: [
          'NCR ₱7,800; CALABARZON and Central Visayas ₱7,500; MIMAROPA and Western Visayas ₱7,000.',
          'CAR ₱6,600; Central Luzon, Northern Mindanao, Davao and Caraga ₱6,500; SOCCSKSARGEN ₱6,450; Bicol ₱6,000.',
          'Eastern Visayas ₱5,800 to ₱6,400; Zamboanga Peninsula ₱5,500 to ₱6,000; BARMM ₱5,500.',
          'Ilocos rises to ₱7,150 from December 14, 2026, and Cagayan Valley to ₱7,000 from December 16, 2026.',
        ],
      },
      {
        heading: 'What to know',
        points: [
          'These are daily rates for private-sector workers. Your region is where you work, not where you live.',
          'Each region’s wage order lists the exact categories and any exemptions. If your employer pays less than the minimum, you can ask DOLE for help.',
        ],
        note: 'Wage boards issue new orders often. Check the date at the top of this page; we update it when the NWPC publishes a new summary.',
      },
    ],
  },
  fil: {
    title: 'Minimum wage sa Pilipinas 2026, kada rehiyon (arawang rate at sahod ng kasambahay)',
    description:
      'Ang kasalukuyang arawang minimum wage sa bawat rehiyon, mula ₱755 sa NCR hanggang BARMM, kasama ang wage order ng bawat rate, mga nakatakdang dagdag, at ang buwanang minimum na sahod ng kasambahay.',
    intro:
      'May sariling wage board ang bawat rehiyon, kaya iba-iba ang minimum wage mula NCR hanggang Mindanao. Ito ang mga arawang rate na umiiral noong Disyembre 2, 2026, mula sa National Wages and Productivity Commission (NWPC).',
    faqs: [
      { q: 'Magkano ang minimum wage sa NCR sa 2026?', a: '₱755 kada araw mula Setyembre 26, 2026 (Wage Order NCR-28). ₱718 para sa agrikultura, retail at service na may 15 o mas kaunting manggagawa, at manufacturing na may mas mababa sa 10 manggagawa.' },
      { q: 'Magkano ang minimum wage sa Cebu?', a: '₱582 kada araw sa Expanded Metro Cebu at ₱542 sa iba pang bahagi ng Central Visayas (Wage Order ROVII-27, mula Oktubre 14, 2026).' },
      { q: 'Aling rehiyon ang minimum wage na sakop ko?', a: 'Ang rehiyon kung saan ka nagtatrabaho, hindi kung saan ka nakatira.' },
      { q: 'Magkano ang minimum na sahod ng kasambahay?', a: '₱7,800 kada buwan sa NCR. Sa ibang rehiyon, mula ₱5,500 hanggang ₱7,500 kada buwan.' },
      { q: 'Paano kung mas mababa sa minimum wage ang bayad ng employer ko?', a: 'Puwede kang humingi ng tulong sa DOLE. Nakalista sa wage order ng bawat rehiyon ang eksaktong kategorya at anumang exemption.' },
    ],
    sections: [
      {
        heading: 'Luzon',
        points: [
          'NCR: ₱755 kada araw; ₱718 para sa agrikultura, retail at service na may 15 o mas kaunting manggagawa, at manufacturing na may mas mababa sa 10 manggagawa (Wage Order NCR-28, mula Setyembre 26, 2026).',
          'CAR: ₱505 (CAR-24, mula Disyembre 30, 2025).',
          'Region I (Ilocos): ₱505 para sa non-agriculture na may 10 o higit pang manggagawa; ₱480 para sa mas maliit at agrikultura (RB 1-24). Magkakabisa sa Disyembre 14, 2026 ang bagong order na RB I-25: ₱505 hanggang ₱545.',
          'Region II (Cagayan Valley): ₱500 (RTWPB 2-24). Magkakabisa sa Disyembre 16, 2026 ang bagong order: ₱520 hanggang ₱530, saka ₱530 hanggang ₱540 mula Mayo 1, 2027.',
          'Region III (Central Luzon): ₱560 hanggang ₱600 sa non-agriculture; ₱515 hanggang ₱590 sa agrikultura at retail o service (RBIII-26, mga rate mula Abril 16, 2026).',
          'Region IV-A (CALABARZON): ₱550 hanggang ₱645; ₱550 sa agrikultura at retail o service na may hanggang 10 manggagawa (IVA-23, mula Oktubre 26, 2026).',
          'Region IV-B (MIMAROPA): ₱455 (RB-MIMAROPA-13, mula Enero 1, 2026).',
          'Region V (Bicol): ₱480 (RBV-23, mula Disyembre 1, 2026).',
        ],
      },
      {
        heading: 'Visayas',
        points: [
          'Region VI (Western Visayas): ₱565 hanggang ₱590 sa non-agriculture (₱590 sa may higit 10 manggagawa); ₱565 sa agrikultura (RBVI-30, mula Nobyembre 20, 2026).',
          'Region VII (Central Visayas): ₱582 sa Expanded Metro Cebu (mga lungsod ng Cebu, Mandaue, Lapu-Lapu, Talisay, Danao, Carcar at Naga, at Compostela, Consolacion, Cordova, Liloan, Minglanilla at San Fernando); ₱542 sa ibang lugar (ROVII-27, mula Oktubre 14, 2026).',
          'Region VIII (Eastern Visayas): ₱470 sa non-agriculture at retail o service na may higit 10 manggagawa; ₱440 sa mas maliit na retail o service, cottage industry at agrikultura (RB VIII-25, mga rate mula Hunyo 1, 2026).',
        ],
      },
      {
        heading: 'Mindanao',
        points: [
          'Region IX (Zamboanga Peninsula): ₱464 sa non-agriculture; ₱451 hanggang ₱464 sa agrikultura at retail o service na may 1 hanggang 9 manggagawa (RIX-24, mga rate mula Hunyo 1, 2026).',
          'Region X (Northern Mindanao): ₱500 sa Cagayan de Oro, Iligan, Malaybalay, Valencia, Gingoog, El Salvador, Ozamiz at mga kalapit na bayan; ₱485 sa ibang lugar at sa retail o service na may hanggang 10 manggagawa (RX-24, mga rate mula Mayo 1, 2026).',
          'Region XI (Davao): ₱540 sa non-agriculture; ₱525 sa agrikultura (RB XI-24, mga rate mula Setyembre 1, 2026).',
          'Region XII (SOCCSKSARGEN): ₱476 sa non-agriculture, retail at service; ₱459 sa agrikultura (RB XII-26, mula Nobyembre 22, 2026). Tataas ito sa ₱501 at ₱484 sa Enero 1, 2027.',
          'Caraga: ₱475 (RXIII-20, mga rate mula Mayo 1, 2026).',
          'BARMM: ₱436 hanggang ₱461 sa non-agriculture; ₱426 hanggang ₱436 sa agrikultura, depende sa lugar. Ang mas mataas na rate ay sa mga lungsod ng Cotabato, Lamitan at Marawi (BARMM-05, mga rate mula Disyembre 1, 2026).',
        ],
      },
      {
        heading: 'Kasambahay: buwanang minimum',
        points: [
          'NCR ₱7,800; CALABARZON at Central Visayas ₱7,500; MIMAROPA at Western Visayas ₱7,000.',
          'CAR ₱6,600; Central Luzon, Northern Mindanao, Davao at Caraga ₱6,500; SOCCSKSARGEN ₱6,450; Bicol ₱6,000.',
          'Eastern Visayas ₱5,800 hanggang ₱6,400; Zamboanga Peninsula ₱5,500 hanggang ₱6,000; BARMM ₱5,500.',
          'Tataas sa ₱7,150 ang Ilocos mula Disyembre 14, 2026, at sa ₱7,000 ang Cagayan Valley mula Disyembre 16, 2026.',
        ],
      },
      {
        heading: 'Mga dapat malaman',
        points: [
          'Arawang rate ito para sa mga manggagawa sa pribadong sektor. Ang rehiyon mo ay kung saan ka nagtatrabaho, hindi kung saan ka nakatira.',
          'Nakalista sa wage order ng bawat rehiyon ang eksaktong kategorya at anumang exemption. Kung mas mababa sa minimum ang bayad ng employer mo, puwede kang humingi ng tulong sa DOLE.',
        ],
        note: 'Madalas maglabas ng bagong order ang mga wage board. Tingnan ang petsa sa itaas ng pahinang ito; ina-update namin ito kapag naglabas ang NWPC ng bagong summary.',
      },
    ],
  },
};
