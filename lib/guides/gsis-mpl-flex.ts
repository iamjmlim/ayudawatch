import type { Guide } from './types';

// Source (read 2026-12-02): GSIS "MPL FLEX (Multipurpose Loan Flex)" page. The page gives no interest rate,
// so none is stated here.
export const gsisMplFlexGuide: Guide = {
  slug: 'gsis-mpl-flex',
  category: 'sss-gsis',
  checkedOn: '2026-12-02',
  sources: [{ name: 'GSIS: MPL Flex (Multipurpose Loan Flex)', url: 'https://www.gsis.gov.ph/ginhawa-for-all/mpl-flex-multipurpose-loan-flex/' }],
  en: {
    title: 'GSIS MPL Flex loan: how much government employees can borrow and how to apply',
    description:
      'The GSIS Multipurpose Loan Flex for government employees: borrow up to 14 times your basic monthly salary, choose a 1 to 15-year term, consolidate your old GSIS loans, and apply on GSIS Touch, a kiosk or a branch.',
    intro:
      'MPL Flex is the GSIS multipurpose loan for active members. It pays off your existing GSIS loans (except housing) and gives you extra cash for any purpose. Here is how it works, from the GSIS website.',
    sections: [
      {
        heading: 'How much you can borrow',
        text: 'It depends on how long you have paid GSIS premiums:',
        points: [
          'At least 1 month but less than 20 months: 1 times your basic monthly salary, payable in 1 to 3 years.',
          '20 months to less than 3 years: 3 times, payable in 1 to 6 years.',
          '3 years to less than 5 years: 4 times.',
          '5 years to less than 10 years: 7 times.',
          '10 years to less than 15 years: 10 times, payable in 1 to 15 years.',
          '15 years or more: 14 times.',
        ],
        note: 'You choose your term. A member who qualifies for 10 years, for example, can pick anything from 1 to 9 years instead.',
      },
      {
        heading: 'Who qualifies',
        points: [
          'Not on leave without pay when applying.',
          'At least 1 month of both personal and government share premiums paid.',
          'No pending administrative or criminal case, except a charge for a light offense.',
          'No GSIS Financial Assistance Loan (GFAL) in default, and your agency’s status is not “Suspended”.',
          'Your net take-home pay after the loan stays at or above the amount required by the General Appropriations Act.',
        ],
      },
      {
        heading: 'Loans it pays off',
        text: 'MPL Flex fully pays the balances of your Salary Loan, Restructured and Enhanced Salary Loan, Emergency Loan Assistance, Summer One-Month Salary Loan, Conso-Loan Plus, cash advances, Home Emergency Loan Program, Educational Assistance Loans, Fly PAL Pay Later, Study Now Pay Later and Stock Purchase Loan.',
        note: 'Emergency loans and GFAL accounts in arrears, and any MPL Plus balance, are deducted from your proceeds. First-time borrowers get a one-time waiver of surcharges on overdue GSIS loans.',
      },
      {
        heading: 'How to apply',
        points: [
          'On the GSIS Touch mobile app.',
          'At a GSIS GWAPS kiosk, using your UMID card.',
          'Over the counter at a GSIS branch, with the MPL Flex application form and a photocopy of your UMID card or GSIS eCard.',
        ],
      },
    ],
  },
  fil: {
    title: 'GSIS MPL Flex loan: magkano ang mahihiram ng kawani ng gobyerno at paano mag-apply',
    description:
      'Ang GSIS Multipurpose Loan Flex para sa mga kawani ng gobyerno: humiram nang hanggang 14 na beses ng buwanang basic salary, pumili ng 1 hanggang 15 taong termino, pagsamahin ang mga lumang GSIS loan, at mag-apply sa GSIS Touch, kiosk o branch.',
    intro:
      'Ang MPL Flex ang multipurpose loan ng GSIS para sa mga aktibong miyembro. Binabayaran nito ang mga kasalukuyang GSIS loan mo (maliban sa housing) at may dagdag na pera ka pa para sa kahit anong layunin. Narito kung paano ito gumagana, mula sa website ng GSIS.',
    sections: [
      {
        heading: 'Magkano ang mahihiram',
        text: 'Nakadepende ito sa tagal ng paghuhulog mo ng premium sa GSIS:',
        points: [
          'Hindi bababa sa 1 buwan pero kulang sa 20 buwan: 1 beses ng buwanang basic salary, babayaran sa 1 hanggang 3 taon.',
          '20 buwan hanggang kulang sa 3 taon: 3 beses, babayaran sa 1 hanggang 6 na taon.',
          '3 taon hanggang kulang sa 5 taon: 4 na beses.',
          '5 taon hanggang kulang sa 10 taon: 7 beses.',
          '10 taon hanggang kulang sa 15 taon: 10 beses, babayaran sa 1 hanggang 15 taon.',
          '15 taon o higit pa: 14 na beses.',
        ],
        note: 'Ikaw ang pipili ng termino. Halimbawa, ang qualified sa 10 taon ay puwedeng pumili ng 1 hanggang 9 na taon.',
      },
      {
        heading: 'Sino ang qualified',
        points: [
          'Hindi naka-leave without pay sa oras ng pag-apply.',
          'May kahit 1 buwang naihulog na personal at government share na premium.',
          'Walang nakabinbing administrative o criminal case, maliban sa kaso para sa light offense.',
          'Walang GSIS Financial Assistance Loan (GFAL) na naka-default, at hindi “Suspended” ang status ng ahensya mo.',
          'Hindi bababa ang net take-home pay mo pagkatapos ng loan sa halagang itinakda ng General Appropriations Act.',
        ],
      },
      {
        heading: 'Mga loan na binabayaran nito',
        text: 'Binabayaran nang buo ng MPL Flex ang balanse ng Salary Loan, Restructured at Enhanced Salary Loan, Emergency Loan Assistance, Summer One-Month Salary Loan, Conso-Loan Plus, cash advance, Home Emergency Loan Program, Educational Assistance Loan, Fly PAL Pay Later, Study Now Pay Later at Stock Purchase Loan.',
        note: 'Ibabawas sa proceeds ang atrasadong emergency loan at GFAL, at anumang balanse sa MPL Plus. May isang beses na waiver ng surcharge sa mga atrasadong GSIS loan ang mga unang beses hihiram.',
      },
      {
        heading: 'Paano mag-apply',
        points: [
          'Sa GSIS Touch mobile app.',
          'Sa GWAPS kiosk ng GSIS, gamit ang UMID card mo.',
          'Over the counter sa GSIS branch, dala ang MPL Flex application form at photocopy ng UMID card o GSIS eCard.',
        ],
      },
    ],
  },
};
