import type { Guide } from './types';

// Sources (read 2026-12-01): Pag-IBIG Multi-Purpose Loan page (qualifications, requirements, Q&A: uses, amount,
// application, 1.4583% monthly interest, payment, renewal) and the Pag-IBIG Calamity Loan page (5.95% a year,
// 90 days from the declaration, 3-month grace period, valid IDs, proof of income). Every figure below is on those pages.
export const pagibigMplGuide: Guide = {
  slug: 'pagibig-multi-purpose-loan',
  category: 'pabahay',
  checkedOn: '2026-12-01',
  sources: [
    { name: 'Pag-IBIG Fund: Multi-Purpose Loan', url: 'https://www.pagibigfund.gov.ph/member_cashloans_mpl.html' },
    { name: 'Pag-IBIG Fund: Calamity Loan', url: 'https://www.pagibigfund.gov.ph/member_cashloans_calamity.html' },
  ],
  en: {
    title: 'Pag-IBIG Multi-Purpose Loan and Calamity Loan: who qualifies, how much, interest and how to apply',
    description:
      'Borrow up to 90% of your Pag-IBIG Regular Savings: the Multi-Purpose Loan (1.4583% a month) and Calamity Loan (5.95% a year), who qualifies, requirements, payment terms and renewal, from Pag-IBIG Fund.',
    intro:
      'Pag-IBIG Fund members can borrow against their savings through two cash loans: the Multi-Purpose Loan (MPL) for any need, and the Calamity Loan for members in areas under a state of calamity. Here is how both work, from Pag-IBIG’s own pages.',
    sections: [
      {
        heading: 'Who qualifies (both loans)',
        points: [
          'At least 12 monthly savings under the Pag-IBIG Regular Savings program.',
          'Active membership: at least 1 monthly saving within the last 6 months before you apply.',
          'Any existing Multi-Purpose Loan, Calamity Loan or HELPs account must not be in default.',
          'Proof of income.',
        ],
        note: 'For the Calamity Loan, you must also live or work in an area declared under a state of calamity by the local or national government, and apply within 90 days of the declaration.',
      },
      {
        heading: 'How much you can borrow',
        text: 'Up to 90% of your total Pag-IBIG Regular Savings: your monthly savings, your employer’s contributions and the dividends earned. If you still have an MPL, Calamity Loan or HELPs balance, you receive the difference between that 90% and your outstanding balance.',
      },
      {
        heading: 'Interest and payment',
        points: [
          'Multi-Purpose Loan: 1.4583% a month.',
          'Calamity Loan: 5.95% a year, with a 3-month grace period.',
          'Both are paid in 12, 24 or 36 monthly installments. The MPL comes with a deferred first payment.',
          'Employed members pay through salary deduction. Self-employed members and OFWs pay through Virtual Pag-IBIG or accredited collecting partners.',
        ],
        note: 'Pag-IBIG says loans can be released in as fast as 3 days.',
      },
      {
        heading: 'What to prepare',
        points: [
          'Accomplished loan application form (Multi-Purpose Loan or Calamity Loan).',
          'One valid ID, such as the National ID, passport, driver’s license, PRC ID, SSS card, postal ID, voter’s ID, TIN ID or Senior Citizen card.',
          'Proof of income. Employed: the “Certificate of Net Pay” part of the form filled out by your employer, or your latest 1-month payslip authenticated by the company. Self-employed and OFWs have their own lists on the Pag-IBIG page, such as an ITR, 12 months of bank statements, or an employment contract.',
          'A cash card (Loyalty Card Plus or a partner bank’s cash card). If you apply online, a selfie showing your valid ID and cash card.',
        ],
      },
      {
        heading: 'How to apply',
        points: [
          'Online through Virtual Pag-IBIG: upload your form and requirements, or fill out the online form if your employer is enrolled in Virtual Pag-IBIG for Employers.',
          'Over the counter: submit your form and requirements through your employer or at the nearest Pag-IBIG branch.',
        ],
      },
      {
        heading: 'Renewing the Multi-Purpose Loan',
        text: 'You can renew after paying at least 4 monthly amortizations, as long as you still qualify. The remaining balance of your old loan is deducted from the new loan.',
      },
      {
        heading: 'What the MPL can be used for',
        text: 'Pag-IBIG lists medical expenses, minor home improvement, small business capital, tuition and education costs, furniture and appliances, utility and credit card bills, travel, special events, car repair and other needs.',
      },
    ],
  },
  fil: {
    title: 'Pag-IBIG Multi-Purpose Loan at Calamity Loan: sino ang qualified, magkano, interes at paano mag-apply',
    description:
      'Humiram ng hanggang 90% ng iyong Pag-IBIG Regular Savings: ang Multi-Purpose Loan (1.4583% kada buwan) at Calamity Loan (5.95% kada taon), sino ang qualified, requirements, pagbabayad at renewal, mula sa Pag-IBIG Fund.',
    intro:
      'Puwedeng humiram ang mga miyembro ng Pag-IBIG Fund gamit ang kanilang ipon sa dalawang cash loan: ang Multi-Purpose Loan (MPL) para sa kahit anong pangangailangan, at ang Calamity Loan para sa mga miyembrong nasa lugar na may state of calamity. Narito kung paano gumagana ang dalawa, mula sa sariling pahina ng Pag-IBIG.',
    sections: [
      {
        heading: 'Sino ang qualified (sa dalawang loan)',
        points: [
          'Hindi bababa sa 12 buwanang hulog sa Pag-IBIG Regular Savings.',
          'Aktibong miyembro: may hindi bababa sa 1 buwanang hulog sa loob ng huling 6 na buwan bago mag-apply.',
          'Hindi dapat naka-default ang anumang kasalukuyang Multi-Purpose Loan, Calamity Loan o HELPs.',
          'Patunay ng kita.',
        ],
        note: 'Para sa Calamity Loan, dapat ka ring nakatira o nagtatrabaho sa lugar na idineklarang nasa state of calamity ng lokal o pambansang pamahalaan, at mag-apply sa loob ng 90 araw mula sa deklarasyon.',
      },
      {
        heading: 'Magkano ang mahihiram',
        text: 'Hanggang 90% ng kabuuang Pag-IBIG Regular Savings mo: ang buwanang hulog mo, ang hulog ng employer mo at ang naipong dibidendo. Kung may balanse ka pang MPL, Calamity Loan o HELPs, ang matatanggap mo ay ang diperensya ng 90% at ng balanse mo.',
      },
      {
        heading: 'Interes at pagbabayad',
        points: [
          'Multi-Purpose Loan: 1.4583% kada buwan.',
          'Calamity Loan: 5.95% kada taon, may 3 buwang grace period.',
          'Binabayaran ang dalawa nang 12, 24 o 36 na buwanang hulog. May deferred first payment ang MPL.',
          'Ang empleyado ay nagbabayad sa salary deduction. Ang self-employed at OFW ay nagbabayad sa Virtual Pag-IBIG o sa mga accredited collecting partner.',
        ],
        note: 'Ayon sa Pag-IBIG, puwedeng mailabas ang loan sa loob ng 3 araw.',
      },
      {
        heading: 'Ano ang ihahanda',
        points: [
          'Nasagutang loan application form (Multi-Purpose Loan o Calamity Loan).',
          'Isang valid ID, gaya ng National ID, passport, driver’s license, PRC ID, SSS card, postal ID, voter’s ID, TIN ID o Senior Citizen card.',
          'Patunay ng kita. Empleyado: ang “Certificate of Net Pay” sa form na sasagutan ng employer, o ang pinakahuling 1 buwang payslip na pinatunayan ng kompanya. May sariling listahan ang self-employed at OFW sa pahina ng Pag-IBIG, gaya ng ITR, 12 buwang bank statement, o employment contract.',
          'Cash card (Loyalty Card Plus o cash card ng partner bank). Kung online mag-a-apply, selfie na hawak ang valid ID at cash card.',
        ],
      },
      {
        heading: 'Paano mag-apply',
        points: [
          'Online sa Virtual Pag-IBIG: i-upload ang form at requirements, o sagutan ang online form kung naka-enroll ang employer mo sa Virtual Pag-IBIG for Employers.',
          'Over the counter: isumite ang form at requirements sa employer mo o sa pinakamalapit na sangay ng Pag-IBIG.',
        ],
      },
      {
        heading: 'Pag-renew ng Multi-Purpose Loan',
        text: 'Puwede kang mag-renew pagkatapos magbayad ng hindi bababa sa 4 na buwanang hulog, basta qualified ka pa rin. Ibabawas sa bagong loan ang natitirang balanse ng luma.',
      },
      {
        heading: 'Saan puwedeng gamitin ang MPL',
        text: 'Inililista ng Pag-IBIG ang gastusin sa ospital, maliit na pagpapaayos ng bahay, puhunan sa maliit na negosyo, matrikula at gastusin sa pag-aaral, muwebles at appliances, bayarin sa kuryente, tubig at credit card, bakasyon, espesyal na okasyon, pagpapaayos ng sasakyan at iba pang pangangailangan.',
      },
    ],
  },
};
