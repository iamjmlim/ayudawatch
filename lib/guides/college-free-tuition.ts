import type { Guide } from './types';

// Sources (read 2026-12-02): UniFAST pages on Free Higher Education, the Tertiary Education Subsidy (with the
// Tulong Dunong Program section) and UAQTEA. Amounts are as printed on the TES page ("starting fiscal year
// 2023", subject to prioritization and available funds). UniFAST also lists 2026 revised TES and TDP
// guidelines (PDF) that we have not read; check those for application deadlines.
export const collegeFreeTuitionGuide: Guide = {
  slug: 'college-free-tuition',
  category: 'eskwela',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'UniFAST: Free Higher Education', url: 'https://unifast.gov.ph/fhe.html' },
    { name: 'UniFAST: Tertiary Education Subsidy and Tulong Dunong Program', url: 'https://unifast.gov.ph/tes.html' },
    { name: 'UniFAST: Universal Access to Quality Tertiary Education Act', url: 'https://unifast.gov.ph/uaqtea.html' },
  ],
  en: {
    title: 'Free college tuition, TES and Tulong Dunong: who qualifies and how much',
    description:
      'Free tuition and school fees in state and local colleges under R.A. 10931, the Tertiary Education Subsidy (₱20,000 to ₱27,000 a year) and the ₱7,500-per-semester Tulong Dunong grant, with who qualifies and what to submit.',
    intro:
      'Under the Universal Access to Quality Tertiary Education Act (R.A. 10931), students in state and local colleges pay no tuition, and poorer students can get cash subsidies for other costs. Here is what each program gives, from UniFAST, the agency that runs them.',
    sections: [
      {
        heading: 'Free tuition in state and local colleges',
        text: 'Students taking a bachelor’s degree, certificate or similar undergraduate program in a state university or college (SUC) or a CHED-recognized local university or college (LUC) pay no tuition and no other school fees for their enrolled units.',
        points: [
          'Free: tuition and 13 other fees, including admission, athletic, computer, cultural, development, entrance, guidance, handbook, laboratory, library, medical and dental, registration and school ID fees.',
          'You must be a Filipino citizen, meet the school’s admission and retention rules, have no previous undergraduate degree, and not overstay your program (for example, 4 or 5 years plus a 1-year grace period).',
        ],
        note: 'The law also covers state-run technical-vocational institutions.',
      },
      {
        heading: 'Tertiary Education Subsidy (TES)',
        text: 'TES is a grant for priority students in SUCs, LUCs and private colleges, to help with costs beyond tuition. The same 4 eligibility rules apply.',
        points: [
          '₱20,000 a school year for students in SUCs and LUCs.',
          '₱27,000 a school year for students in private colleges.',
          '₱10,000 a school year extra for students with disability (TES-3A).',
          '₱8,000 one-time reimbursement for board or licensure exam takers (TES-3B).',
        ],
        note: 'Grants depend on prioritization and available funds.',
      },
      {
        heading: 'Who gets TES first (school year 2026-2027)',
        steps: [
          'Students in households on the latest Listahanan (or, if it is discontinued, the DSWD-certified 4Ps list), plus dependents of solo parents, Indigenous Peoples and persons with disability, ranked by household income per person.',
          'Then all other students who are children or dependents of active solo parents or members of Indigenous Cultural Communities, also ranked by household income per person.',
        ],
        note: 'Documents: Certificate of Registration or Enrollment, a Certificate of Residency for private colleges in towns without an SUC or LUC, and a PWD ID if applicable.',
      },
      {
        heading: 'Tulong Dunong Program (TDP): ₱7,500 a semester',
        points: [
          'For Filipino students in their first undergraduate degree, in an SUC, LUC or private college.',
          'Combined household gross income of the parents or guardians must not exceed ₱400,000.',
          'You must not already receive TES, a CHED scholarship or another national government student aid.',
          'New applicants submit the TDP-TES application form, a Certificate of Enrollment or Registration showing units, and a Certificate of Indigency signed by the Punong Barangay.',
        ],
        note: 'Ask your school’s scholarship or financial aid office how and when to apply.',
      },
    ],
  },
  fil: {
    title: 'Libreng tuition sa kolehiyo, TES at Tulong Dunong: sino ang qualified at magkano',
    description:
      'Libreng tuition at school fees sa state at local colleges sa ilalim ng R.A. 10931, ang Tertiary Education Subsidy (₱20,000 hanggang ₱27,000 kada taon) at ang ₱7,500 kada semestre na Tulong Dunong, kasama kung sino ang qualified at ano ang isusumite.',
    intro:
      'Sa ilalim ng Universal Access to Quality Tertiary Education Act (R.A. 10931), walang binabayarang tuition ang mga estudyante sa state at local colleges, at puwedeng makakuha ng cash subsidy ang mga mahihirap na estudyante para sa iba pang gastos. Narito ang ibinibigay ng bawat programa, mula sa UniFAST, ang ahensyang nagpapatakbo nito.',
    sections: [
      {
        heading: 'Libreng tuition sa state at local colleges',
        text: 'Ang mga estudyanteng kumukuha ng bachelor’s degree, certificate o katulad na undergraduate program sa state university o college (SUC) o CHED-recognized na local university o college (LUC) ay walang babayarang tuition at iba pang school fees para sa mga naka-enroll na units.',
        points: [
          'Libre: tuition at 13 iba pang bayarin, kasama ang admission, athletic, computer, cultural, development, entrance, guidance, handbook, laboratory, library, medical at dental, registration at school ID fee.',
          'Dapat Pilipino ka, pasok sa admission at retention rules ng paaralan, walang naunang undergraduate degree, at hindi lumalampas sa tagal ng programa (halimbawa, 4 o 5 taon kasama ang 1 taong palugit).',
        ],
        note: 'Sakop din ng batas ang mga state-run na technical-vocational institution.',
      },
      {
        heading: 'Tertiary Education Subsidy (TES)',
        text: 'Ang TES ay grant para sa mga priority na estudyante sa SUC, LUC at pribadong kolehiyo, pantulong sa mga gastos bukod sa tuition. Pareho ang 4 na patakaran sa pagiging qualified.',
        points: [
          '₱20,000 kada school year para sa estudyante sa SUC at LUC.',
          '₱27,000 kada school year para sa estudyante sa pribadong kolehiyo.',
          '₱10,000 kada school year na dagdag para sa estudyanteng may kapansanan (TES-3A).',
          '₱8,000 na isang beses na reimbursement para sa kukuha ng board o licensure exam (TES-3B).',
        ],
        note: 'Nakadepende ang grant sa prioritization at sa available na pondo.',
      },
      {
        heading: 'Sino ang unang makakatanggap ng TES (school year 2026-2027)',
        steps: [
          'Mga estudyante sa sambahayang nasa pinakabagong Listahanan (o, kung itinigil na ito, sa listahan ng 4Ps na sertipikado ng DSWD), kasama ang mga dependent ng solo parent, Indigenous Peoples at PWD, na isinasaayos ayon sa kita kada tao sa bahay.',
          'Saka ang lahat ng iba pang estudyanteng anak o dependent ng aktibong solo parent o kasapi ng Indigenous Cultural Communities, na isinasaayos din ayon sa kita kada tao.',
        ],
        note: 'Mga dokumento: Certificate of Registration o Enrollment, Certificate of Residency para sa pribadong kolehiyo sa bayang walang SUC o LUC, at PWD ID kung mayroon.',
      },
      {
        heading: 'Tulong Dunong Program (TDP): ₱7,500 kada semestre',
        points: [
          'Para sa mga Pilipinong estudyante sa una nilang undergraduate degree, sa SUC, LUC o pribadong kolehiyo.',
          'Hindi dapat lumampas sa ₱400,000 ang pinagsamang gross income ng mga magulang o guardian.',
          'Hindi ka dapat tumatanggap na ng TES, CHED scholarship o iba pang student aid mula sa national government.',
          'Isusumite ng bagong aplikante ang TDP-TES application form, Certificate of Enrollment o Registration na may units, at Certificate of Indigency na pirmado ng Punong Barangay.',
        ],
        note: 'Itanong sa scholarship o financial aid office ng paaralan mo kung paano at kailan mag-apply.',
      },
    ],
  },
};
