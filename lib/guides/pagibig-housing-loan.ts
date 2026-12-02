import type { Guide } from './types';
import { HOUSING_LOAN_CHECKED_ON } from '../housing-loan.ts';

// Sources (read 2026-12-02): Pag-IBIG Regular Housing Loan page (FAQs and rate images "until December 31,
// 2026"), Affordable Housing Loan page, and its "Purchase a house and lot or residential unit" page
// (loan application requirements).
export const pagibigHousingLoanGuide: Guide = {
  slug: 'pagibig-housing-loan',
  category: 'pabahay',
  checkedOn: HOUSING_LOAN_CHECKED_ON,
  sources: [
    { name: 'Pag-IBIG Fund: Regular Housing Loan', url: 'https://www.pagibigfund.gov.ph/Availmentofnewloan.html' },
    { name: 'Pag-IBIG Fund: Affordable Housing Loan', url: 'https://www.pagibigfund.gov.ph/AffordableHousingLoan.html' },
    {
      name: 'Pag-IBIG Fund: Loan application requirements (house and lot or residential unit)',
      url: 'https://www.pagibigfund.gov.ph/member_homeloans_affordablehousingloan_residentialunit.html',
    },
  ],
  en: {
    title: 'Pag-IBIG housing loan 2026: requirements, interest rates, how much you can borrow',
    description:
      'Who qualifies for a Pag-IBIG housing loan, the 4.5% and 5.75% promo rates and regular rates until December 2026, the 3% Affordable Housing Loan, loan limits and terms, and the documents to prepare.',
    intro:
      'The Pag-IBIG housing loan lets members borrow up to ₱10 million to buy, build, renovate or refinance a home, payable for up to 30 years. Here is who qualifies, the current rates and what to prepare, from Pag-IBIG’s own pages.',
    faqs: [
      { q: 'What is the Pag-IBIG housing loan interest rate in 2026?', a: 'Until December 31, 2026, the promo rate is 4.5% for loans up to ₱4.9 million and 5.75% for loans over ₱4.9 million to ₱10 million, for the first 3 years. Regular rates run from 6.5% (5-year repricing) to 9.75% (30-year repricing).' },
      { q: 'How much can I borrow from Pag-IBIG for a house?', a: 'Up to ₱10 million. Pag-IBIG lends the lowest of your actual need, the amount you apply for, what your income can pay, and the loan-to-appraised-value limit of the property.' },
      { q: 'How many Pag-IBIG contributions do I need for a housing loan?', a: 'At least 24 monthly savings for the regular housing loan, and at least 12 for the Affordable Housing Loan. Missing months can be paid in a lump sum.' },
      { q: 'How long can I pay a Pag-IBIG housing loan?', a: 'Up to 30 years, but the loan must end by the time the main borrower turns 70.' },
    ],
    sections: [
      {
        heading: 'Who qualifies',
        points: [
          'At least 24 monthly Pag-IBIG savings. You may pay the missing months in a lump sum.',
          'No older than 65 when you apply and no older than 70 when the loan ends.',
          'Legal capacity to buy and mortgage property, and you pass Pag-IBIG’s background, credit and employment or business checks.',
          'No Pag-IBIG short-term loan in arrears, and no past Pag-IBIG housing loan that was foreclosed, cancelled, bought back for default or settled by dacion en pago.',
        ],
      },
      {
        heading: 'What you can use it for',
        points: [
          'Buy a residential lot (up to 1,000 square meters), a house and lot, a townhouse or a condominium unit, new or pre-owned.',
          'Build or finish a house on a lot you or a relative own, or improve your home.',
          'Refinance an existing housing loan, if you have paid it on time for the last 6 months.',
        ],
      },
      {
        heading: 'Interest rates until December 31, 2026',
        points: [
          'Promo: 4.5% for loans up to ₱4.9 million, and 5.75% for loans over ₱4.9 million up to ₱10 million, for the first 3 years of the loan.',
          'Regular rates depend on how long the rate stays fixed (the repricing period): 6.5% for 5 years, 7.125% for 10, 7.75% for 15, 8.5% for 20, 9.125% for 25 and 9.75% for 30 years.',
        ],
      },
      {
        heading: 'How much you can borrow and for how long',
        text: 'Up to ₱10 million per member, and you may add up to two co-borrowers. Pag-IBIG lends the lowest of: your actual need, the amount you ask for, what your income can pay, and the loan-to-appraised-value limit of the property.',
        note: 'The longest term is 30 years, but it cannot go past the year the main borrower turns 70.',
      },
      {
        heading: 'Affordable Housing Loan: 3% for socialized homes',
        points: [
          'A 3% yearly rate for the first 5 years on socialized home loans: below ₱950,000 for a house and lot, or ₱1.8 million for a condominium unit.',
          'For members earning less than ₱47,855.82 a month in NCR, or less than ₱34,685.82 outside NCR. OFWs can qualify whatever their income.',
          'Requires at least 12 monthly savings, and up to 100% of the value can be borrowed, so no equity is needed.',
          'Example from Pag-IBIG: ₱950,000 for 30 years is about ₱4,005.24 a month, before insurance.',
        ],
        note: 'If your income is still within the limit after 5 years, the 3% rate continues for another 3 years.',
      },
      {
        heading: 'Documents to prepare',
        points: [
          'Two copies of the Housing Loan Application Form, with a recent 1x1 photo of each borrower.',
          'Proof of income. Employees: a Certificate of Employment and Compensation, the latest ITR with BIR Form 2316, or one payslip from the last 3 months. Self-employed: an ITR, audited financial statements or other proof of business income. OFWs: an employment contract or certificate of employment and compensation from the last 12 months.',
          'One Philippine government ID with signature for the borrower, co-borrower and their spouses, such as the National ID, passport, driver’s license, PRC ID, NBI or police clearance, postal ID, voter’s ID or TIN ID.',
        ],
        note: 'The property documents depend on what you are buying or building. Pag-IBIG lists them on each loan purpose page.',
      },
      {
        heading: 'How to apply and pay',
        points: [
          'Submit the form and documents at any Pag-IBIG branch, through the accredited developer you are buying from, or start online on Virtual Pag-IBIG under “Apply for a Housing Loan”.',
          'Pay through salary deduction, post-dated checks, auto-debit, Virtual Pag-IBIG or accredited payment partners.',
          'When the loan is released, one month’s amortization is set aside as a Housing Loan Reserve Payment. It does not replace your first payment; any unused amount goes to your last payment.',
          'The loan is covered by mortgage or sales redemption insurance and fire insurance.',
        ],
      },
    ],
  },
  fil: {
    title: 'Pag-IBIG housing loan 2026: requirements, interest rate, magkano ang mahihiram',
    description:
      'Sino ang qualified sa Pag-IBIG housing loan, ang 4.5% at 5.75% na promo rate at regular rate hanggang Disyembre 2026, ang 3% Affordable Housing Loan, limit at tagal ng loan, at mga dokumentong ihahanda.',
    intro:
      'Sa Pag-IBIG housing loan, puwedeng humiram ang miyembro nang hanggang ₱10 milyon para bumili, magpatayo, magpaayos o mag-refinance ng bahay, na babayaran nang hanggang 30 taon. Narito kung sino ang qualified, ang kasalukuyang rate at ang ihahanda, mula sa sariling pahina ng Pag-IBIG.',
    faqs: [
      { q: 'Magkano ang interes ng Pag-IBIG housing loan sa 2026?', a: 'Hanggang Disyembre 31, 2026, ang promo rate ay 4.5% sa loan hanggang ₱4.9 milyon at 5.75% sa loan na lampas ₱4.9 milyon hanggang ₱10 milyon, sa unang 3 taon. Ang regular na rate ay mula 6.5% (5-taong repricing) hanggang 9.75% (30-taong repricing).' },
      { q: 'Magkano ang puwedeng hiramin sa Pag-IBIG para sa bahay?', a: 'Hanggang ₱10 milyon. Ipapautang ng Pag-IBIG ang pinakamababa sa aktuwal mong pangangailangan, halagang ina-apply mo, kayang bayaran ng kita mo, at loan-to-appraised-value na limit ng property.' },
      { q: 'Ilang hulog sa Pag-IBIG ang kailangan para sa housing loan?', a: 'Hindi bababa sa 24 na buwanang hulog sa regular na housing loan, at 12 sa Affordable Housing Loan. Puwedeng bayaran nang bagsakan ang kulang na buwan.' },
      { q: 'Gaano katagal puwedeng bayaran ang Pag-IBIG housing loan?', a: 'Hanggang 30 taon, pero dapat matapos ang loan bago mag-70 ang pangunahing borrower.' },
    ],
    sections: [
      {
        heading: 'Sino ang qualified',
        points: [
          'Hindi bababa sa 24 na buwanang hulog sa Pag-IBIG. Puwedeng bayaran nang bagsakan ang kulang na buwan.',
          'Hindi lampas 65 taong gulang pag-apply at hindi lampas 70 pagtatapos ng loan.',
          'May legal na kakayahang bumili at magsangla ng property, at pasado sa background, credit at employment o business check ng Pag-IBIG.',
          'Walang atrasadong short-term loan sa Pag-IBIG, at walang dating Pag-IBIG housing loan na na-foreclose, nakansela, nabawi dahil sa default o nabayaran sa dacion en pago.',
        ],
      },
      {
        heading: 'Saan puwedeng gamitin',
        points: [
          'Pagbili ng residential lot (hanggang 1,000 metro kuwadrado), bahay at lupa, townhouse o condominium unit, bago man o pre-owned.',
          'Pagpapatayo o pagtatapos ng bahay sa lupang pag-aari mo o ng kamag-anak, o pagpapaayos ng bahay.',
          'Pag-refinance ng kasalukuyang housing loan, kung nakapagbayad ka nang nasa oras sa huling 6 na buwan.',
        ],
      },
      {
        heading: 'Interest rate hanggang Disyembre 31, 2026',
        points: [
          'Promo: 4.5% sa loan hanggang ₱4.9 milyon, at 5.75% sa loan na lampas ₱4.9 milyon hanggang ₱10 milyon, sa unang 3 taon ng loan.',
          'Nakadepende ang regular na rate sa kung gaano katagal nakapirmi ito (repricing period): 6.5% sa 5 taon, 7.125% sa 10, 7.75% sa 15, 8.5% sa 20, 9.125% sa 25 at 9.75% sa 30 taon.',
        ],
      },
      {
        heading: 'Magkano at gaano katagal',
        text: 'Hanggang ₱10 milyon kada miyembro, at puwedeng magdagdag ng hanggang dalawang co-borrower. Ipapautang ng Pag-IBIG ang pinakamababa sa: aktuwal mong pangangailangan, halagang hinihingi mo, kayang bayaran ng kita mo, at loan-to-appraised-value na limit ng property.',
        note: '30 taon ang pinakamahabang termino, pero hindi ito puwedeng lumampas sa taong magiging 70 ang pangunahing borrower.',
      },
      {
        heading: 'Affordable Housing Loan: 3% para sa socialized na bahay',
        points: [
          '3% kada taon sa unang 5 taon para sa socialized home loan: mas mababa sa ₱950,000 para sa bahay at lupa, o ₱1.8 milyon para sa condominium unit.',
          'Para sa miyembrong kumikita ng mas mababa sa ₱47,855.82 kada buwan sa NCR, o mas mababa sa ₱34,685.82 sa labas ng NCR. Puwede ang OFW anuman ang kita.',
          'Kailangan ng hindi bababa sa 12 buwanang hulog, at puwedeng hiramin hanggang 100% ng halaga, kaya walang kailangang equity.',
          'Halimbawa mula sa Pag-IBIG: ₱950,000 sa 30 taon ay mga ₱4,005.24 kada buwan, bago ang insurance.',
        ],
        note: 'Kung pasok pa rin sa limit ang kita mo pagkatapos ng 5 taon, tuloy ang 3% nang 3 taon pa.',
      },
      {
        heading: 'Mga dokumentong ihahanda',
        points: [
          'Dalawang kopya ng Housing Loan Application Form, may bagong 1x1 na litrato ng bawat borrower.',
          'Patunay ng kita. Empleyado: Certificate of Employment and Compensation, pinakabagong ITR kasama ang BIR Form 2316, o isang payslip sa huling 3 buwan. Self-employed: ITR, audited financial statement o iba pang patunay ng kita sa negosyo. OFW: employment contract o certificate of employment and compensation sa huling 12 buwan.',
          'Isang government ID na may pirma ng borrower, co-borrower at kanilang asawa, gaya ng National ID, passport, driver’s license, PRC ID, NBI o police clearance, postal ID, voter’s ID o TIN ID.',
        ],
        note: 'Nakadepende ang dokumento ng property sa bibilhin o ipapatayo mo. Nakalista ang mga ito sa pahina ng bawat loan purpose ng Pag-IBIG.',
      },
      {
        heading: 'Paano mag-apply at magbayad',
        points: [
          'Isumite ang form at dokumento sa kahit anong Pag-IBIG branch, sa accredited developer na bibilhan mo, o magsimula online sa Virtual Pag-IBIG sa “Apply for a Housing Loan”.',
          'Magbayad sa salary deduction, post-dated check, auto-debit, Virtual Pag-IBIG o accredited payment partner.',
          'Pag-release ng loan, itatabi ang isang buwang hulog bilang Housing Loan Reserve Payment. Hindi nito pinapalitan ang unang hulog mo; ang hindi nagamit ay mapupunta sa huling hulog.',
          'May mortgage o sales redemption insurance at fire insurance ang loan.',
        ],
      },
    ],
  },
};
