import type { Guide } from './types';

// Sources (read 2026-12-02): SSS "New Pension Loan Program" pages for retiree and survivor pensioners.
// An older "Pension Loan" page on sss.gov.ph still shows a ₱200,000 limit and a waived service fee; we
// follow the newer program pages. The repayment term for the 12-times option is not shown by SSS.
export const sssPensionLoanGuide: Guide = {
  slug: 'sss-pension-loan',
  category: 'sss-gsis',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'SSS: New Pension Loan Program for retiree pensioners', url: 'https://www.sss.gov.ph/new-pension-loan-retiree/' },
    { name: 'SSS: New Pension Loan Program for surviving spouse pensioners', url: 'https://www.sss.gov.ph/new-pension-loan-survivor/' },
  ],
  en: {
    title: 'SSS pension loan for pensioners: how much, interest and how to apply',
    description:
      'Who can get an SSS pension loan, how much you can borrow (up to ₱300,000 for retirees and ₱150,000 for surviving spouses), the 10% interest and 2% service fee, and how to apply on My.SSS.',
    intro:
      'The SSS Pension Loan lets retirement and surviving spouse pensioners borrow against their monthly pension, without giving up an ATM card as collateral. Here is how it works, from the SSS pages for the New Pension Loan Program.',
    sections: [
      {
        heading: 'Who qualifies (retiree pensioners)',
        points: [
          'Registered on the SSS website with updated contact information and an enrolled disbursement account.',
          'No older than 85 at the end of the month the loan term ends. For example, the oldest you can be when you borrow is 84 years and 4 months for a 6-month term, or 82 years and 10 months for a 24-month term.',
          'No deductions from your monthly pension and no advance pension under the SSS Calamity Loan package.',
          'Receiving your pension for at least one month, with “Active” status, and not disqualified for fraud.',
        ],
      },
      {
        heading: 'How much you can borrow',
        points: [
          '3 times your aggregate monthly pension, payable in 6 months.',
          '6 times, payable in 12 months.',
          '9 times, payable in 24 months.',
          'Up to 12 times, with a maximum loan of ₱300,000.',
        ],
        note: 'The dependent’s pension is not counted. After the monthly deduction, your take-home pension must stay at 40% or more of your aggregate monthly pension, or SSS lowers the loan amount.',
      },
      {
        heading: 'Surviving spouse pensioners',
        text: 'Surviving spouse pensioners can borrow 50% of their aggregate monthly pension times 3, 6, 9 or 12, up to ₱150,000. They must be at least 18 when applying, no older than 85 when the loan ends, and the sole payee of the death benefit, with the same other conditions as retirees.',
      },
      {
        heading: 'Interest, fees and repayment',
        points: [
          '10% interest a year on the diminishing balance. Pro-rated interest is deducted in advance.',
          'A 2% service fee, bank fees and a one-time credit life insurance premium are deducted from the proceeds.',
          'The monthly payment is deducted from your pension, starting the second month after the loan is granted. For example, a loan granted in January starts being deducted in March.',
          'You can borrow again only after the current loan is fully paid.',
        ],
      },
      {
        heading: 'How to apply',
        steps: [
          'Log in to My.SSS and go to Loans, then Pension Loan.',
          'Choose your disbursement account and the loan amount.',
          'Read and accept the terms, then click Submit. SSS emails a confirmation.',
        ],
        note: 'The money is sent to your existing pensioner disbursement account.',
      },
    ],
  },
  fil: {
    title: 'SSS pension loan para sa pensioner: magkano, interes at paano mag-apply',
    description:
      'Sino ang puwedeng mag-SSS pension loan, magkano ang mahihiram (hanggang ₱300,000 sa retiree at ₱150,000 sa surviving spouse), ang 10% na interes at 2% na service fee, at paano mag-apply sa My.SSS.',
    intro:
      'Sa SSS Pension Loan, puwedeng humiram ang mga retirement at surviving spouse pensioner gamit ang buwanang pension nila, nang hindi isinasanla ang ATM card. Narito kung paano ito gumagana, mula sa pahina ng SSS para sa New Pension Loan Program.',
    sections: [
      {
        heading: 'Sino ang qualified (retiree pensioner)',
        points: [
          'Naka-register sa website ng SSS na may updated na contact information at naka-enroll na disbursement account.',
          'Hindi lampas 85 taong gulang sa katapusan ng buwan ng pagtatapos ng loan. Halimbawa, 84 taon at 4 na buwan ang pinakamatandang edad para sa 6 na buwang termino, o 82 taon at 10 buwan para sa 24 na buwang termino.',
          'Walang kaltas sa buwanang pension at walang advance pension sa SSS Calamity Loan package.',
          'Tumatanggap na ng pension nang kahit isang buwan, “Active” ang status, at hindi diskwalipikado dahil sa fraud.',
        ],
      },
      {
        heading: 'Magkano ang mahihiram',
        points: [
          '3 beses ng aggregate monthly pension mo, babayaran sa 6 na buwan.',
          '6 na beses, babayaran sa 12 buwan.',
          '9 na beses, babayaran sa 24 na buwan.',
          'Hanggang 12 beses, at ₱300,000 ang pinakamalaking loan.',
        ],
        note: 'Hindi kasama ang pension ng dependent. Pagkatapos ng buwanang kaltas, dapat 40% o higit pa ng aggregate monthly pension ang matitira sa iyo, kung hindi ay babawasan ng SSS ang halaga ng loan.',
      },
      {
        heading: 'Surviving spouse pensioner',
        text: 'Puwedeng humiram ang surviving spouse pensioner ng 50% ng aggregate monthly pension nila na pinarami ng 3, 6, 9 o 12, hanggang ₱150,000. Dapat hindi bababa sa 18 taong gulang pag-apply, hindi lampas 85 pagtatapos ng loan, at nag-iisang tumatanggap ng death benefit, kasama ang iba pang kondisyon ng retiree.',
      },
      {
        heading: 'Interes, bayarin at pagbabayad',
        points: [
          '10% na interes kada taon sa lumiliit na balanse. Ibinabawas nang maaga ang pro-rated na interes.',
          'Ibinabawas sa proceeds ang 2% na service fee, bank fee at isang beses na credit life insurance premium.',
          'Ikinakaltas sa pension ang buwanang hulog, simula sa ikalawang buwan matapos maaprubahan ang loan. Halimbawa, ang loan na naaprubahan noong Enero ay magsisimulang ikaltas sa Marso.',
          'Puwede lang ulit humiram kapag bayad na nang buo ang kasalukuyang loan.',
        ],
      },
      {
        heading: 'Paano mag-apply',
        steps: [
          'Mag-log in sa My.SSS at pumunta sa Loans, saka Pension Loan.',
          'Piliin ang disbursement account at halaga ng loan.',
          'Basahin at tanggapin ang terms, saka i-click ang Submit. Magpapadala ang SSS ng kumpirmasyon sa email.',
        ],
        note: 'Ipapadala ang pera sa kasalukuyang pensioner disbursement account mo.',
      },
    ],
  },
};
