import type { Guide } from './types';

// Sources (read 2026-12-02): official pages that carry specific warnings or official channels: NCSC Expanded
// Centenarians Act page, PhilHealth Advisory 2026-0003, PRC home page and LERIS page, NCDA home page, SSS
// home page footer, and DSWD home page contact details. Each point repeats what that agency's page says.
export const avoidScamsGuide: Guide = {
  slug: 'avoid-scams',
  category: 'babala',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'NCSC: Expanded Centenarians Act cash gift', url: 'https://www.ncsc.gov.ph/eca' },
    { name: 'PhilHealth Advisory 2026-0003: Know your rights under YAKAP', url: 'https://www.philhealth.gov.ph/advisories/2026/PA2026-0003.pdf' },
    { name: 'Professional Regulation Commission', url: 'https://www.prc.gov.ph/' },
    { name: 'National Council on Disability Affairs', url: 'https://www.ncda.gov.ph/' },
    { name: 'Social Security System', url: 'https://www.sss.gov.ph/' },
    { name: 'DSWD', url: 'https://www.dswd.gov.ph/' },
  ],
  en: {
    title: 'How to avoid ayuda and government-service scams: what agencies say they never charge for',
    description:
      'Free government services that scammers and fixers charge for, from the agencies’ own warnings: centenarian cash gifts, YAKAP, PRC appointments, PWD IDs and more, with the official hotlines to verify or report.',
    intro:
      'Scammers and fixers often ask for money for services or benefits that are free. These are the specific warnings and official channels the agencies themselves publish. When in doubt, check with the agency directly.',
    sections: [
      {
        heading: 'Things that should cost you nothing',
        points: [
          'Centenarian cash gifts (₱10,000 at 80, 85, 90 and 95; ₱100,000 at 100): the NCSC says no one may collect fees or deduct anything. You must receive the full amount.',
          'YAKAP services in public clinics: PhilHealth says you should not be charged any fee. Private YAKAP clinics may charge at most ₱900 a year.',
          'PRC appointment slots: PRC says they are free. Pay only through the payment channels listed on the PRC website.',
          'The Solo Parent ID and booklet: the law requires them to be issued free.',
        ],
      },
      {
        heading: 'Fake pages and unauthorized collectors',
        points: [
          'The NCDA has warned about unauthorized solicitation using its logo.',
          'PRC says the “PRC Updates” Facebook page is not official, and points people to its official page.',
          'Get forms and apply only through the agency’s own website, app or offices, such as the My.SSS login on sss.gov.ph, Virtual Pag-IBIG, the PhilHealth Member Portal, or DSWD offices.',
        ],
      },
      {
        heading: 'Official channels to verify or report',
        points: [
          'SSS: hotline 1455, email usssaptayo@sss.gov.ph.',
          'PhilHealth: (02) 866-225-88 (24/7), text 0917-127-5987, email actioncenter@philhealth.gov.ph; for YAKAP fees, yakaptugon@philhealth.gov.ph.',
          'DSWD: (632) 8-931-81-01 to 07, email inquiry@dswd.gov.ph, and its grievance portal at i-grs.dswd.gov.ph.',
        ],
      },
    ],
  },
  fil: {
    title: 'Paano iwasan ang scam sa ayuda at serbisyo ng gobyerno: ang sinasabi ng mga ahensya na hindi nila sinisingil',
    description:
      'Mga libreng serbisyo ng gobyerno na sinisingil ng scammer at fixer, mula sa sariling babala ng mga ahensya: cash gift ng centenarian, YAKAP, PRC appointment, PWD ID at iba pa, kasama ang opisyal na hotline para mag-verify o mag-report.',
    intro:
      'Madalas humingi ng pera ang mga scammer at fixer para sa serbisyo o benepisyong libre naman. Ito ang mga partikular na babala at opisyal na channel na inilalathala mismo ng mga ahensya. Kung may duda, magtanong mismo sa ahensya.',
    sections: [
      {
        heading: 'Mga bagay na dapat walang bayad',
        points: [
          'Cash gift ng centenarian (₱10,000 sa 80, 85, 90 at 95; ₱100,000 sa 100): ayon sa NCSC, bawal maningil o magbawas. Dapat buo ang matanggap mo.',
          'Serbisyo ng YAKAP sa pampublikong clinic: ayon sa PhilHealth, hindi ka dapat singilin. Hanggang ₱900 lang kada taon ang puwedeng singilin ng pribadong YAKAP clinic.',
          'Appointment slot sa PRC: ayon sa PRC, libre ito. Magbayad lang sa mga payment channel na nakalista sa website ng PRC.',
          'Solo Parent ID at booklet: itinatakda ng batas na libre ang pag-isyu nito.',
        ],
      },
      {
        heading: 'Pekeng page at hindi awtorisadong maniningil',
        points: [
          'Nagbabala ang NCDA tungkol sa hindi awtorisadong paghingi ng pera gamit ang logo nito.',
          'Ayon sa PRC, hindi opisyal ang Facebook page na “PRC Updates”, at itinuturo nito ang opisyal na page.',
          'Kumuha ng form at mag-apply lang sa sariling website, app o opisina ng ahensya, gaya ng My.SSS login sa sss.gov.ph, Virtual Pag-IBIG, PhilHealth Member Portal, o mga opisina ng DSWD.',
        ],
      },
      {
        heading: 'Opisyal na channel para mag-verify o mag-report',
        points: [
          'SSS: hotline 1455, email usssaptayo@sss.gov.ph.',
          'PhilHealth: (02) 866-225-88 (24/7), text 0917-127-5987, email actioncenter@philhealth.gov.ph; para sa bayad sa YAKAP, yakaptugon@philhealth.gov.ph.',
          'DSWD: (632) 8-931-81-01 hanggang 07, email inquiry@dswd.gov.ph, at grievance portal sa i-grs.dswd.gov.ph.',
        ],
      },
    ],
  },
};
