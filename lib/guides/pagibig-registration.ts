import type { Guide } from './types';

// Sources (read 2026-12-02): Pag-IBIG Fund Membership page, Regular Savings page (contribution FAQs and
// dividend rates), and the Virtual Pag-IBIG "Be a Member" page. The SSS Kasambahay page covers the
// unified kasambahay form. No fee or document list for online registration is stated, so none is given.
export const pagibigRegistrationGuide: Guide = {
  slug: 'pagibig-registration',
  category: 'pabahay',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'Pag-IBIG Fund: Membership', url: 'https://www.pagibigfund.gov.ph/member_membership.html' },
    { name: 'Pag-IBIG Fund: Regular Savings', url: 'https://www.pagibigfund.gov.ph/Membership_RegularSavings.html' },
    { name: 'Virtual Pag-IBIG: Be a Member', url: 'https://www.pagibigfundservices.com/virtualpagibig/Membership.aspx' },
  ],
  en: {
    title: 'How to register with Pag-IBIG online and get your MID number, plus the ₱200 monthly contribution',
    description:
      'How to register with Pag-IBIG Fund through Virtual Pag-IBIG to get your Membership ID (MID) number, how much you contribute each month since February 2024, and how to update or merge your records.',
    intro:
      'Your Pag-IBIG Membership ID (MID) number is what your contributions, savings and loans are recorded under. Here is how to get one online and what you pay each month, from the Pag-IBIG Fund website.',
    sections: [
      {
        heading: 'How to register online',
        steps: [
          'Go to Virtual Pag-IBIG (pagibigfundservices.com/virtualpagibig) and open “Be a Member”.',
          'Choose Register and click Continue to secure your Pag-IBIG MID number.',
          'Read and accept the data privacy consent, then fill out the registration.',
        ],
        note: 'The same “Be a Member” page has a Verify MID No. option, and the Pag-IBIG membership page has a Retrieve MID link if you already registered but lost your number.',
      },
      {
        heading: 'Monthly contribution since February 2024',
        points: [
          'Employees: ₱200 a month, matched by ₱200 from the employer, for ₱400 in total. This is 2% of the ₱10,000 Maximum Fund Salary.',
          'If you earn less than ₱10,000 in a month, you and your employer each pay 2% of what you earned.',
          'Self-employed members: ₱400 a month.',
          'OFW members: ₱200 a month. Seafarers and other OFWs with Philippine employers get a matching ₱200 from the employer.',
        ],
        note: 'You may always pay more than the minimum. Everything you pay goes to your Pag-IBIG Regular Savings.',
      },
      {
        heading: 'What your savings earn',
        text: 'Pag-IBIG Regular Savings earn tax-free annual dividends: 6.62% for 2025, 6.60% for 2024 and 6.55% for 2023. You get your savings and dividends back when your membership matures after 20 years, when you retire, or for other reasons. Your savings also decide how much you can borrow under the Multi-Purpose Loan.',
      },
      {
        heading: 'Updating or merging your records',
        points: [
          'To change your name, birth date, civil status, address, employment or heirs, file a Member’s Change of Information Form (MCIF) with a photocopy of a valid ID, plus the supporting document (for example, a PSA marriage certificate for a change of name after marriage).',
          'If you have more than one MID number, file a Request for Consolidation/Merging of Member’s Records (RCMMR) at any Pag-IBIG branch with a valid ID and a photocopy of your SSS employment history. Pag-IBIG takes 15 to 20 working days and notifies you by SMS or email.',
        ],
        note: 'Bring the original or certified true copy of any photocopy you submit.',
      },
      {
        heading: 'Kasambahay',
        text: 'A kasambahay can register with Pag-IBIG, SSS and PhilHealth at once using the Kasambahay Unified Registration Form at any of the three agencies’ branches.',
      },
    ],
  },
  fil: {
    title: 'Paano mag-register sa Pag-IBIG online at kumuha ng MID number, at ang ₱200 na buwanang hulog',
    description:
      'Paano mag-register sa Pag-IBIG Fund sa Virtual Pag-IBIG para makuha ang Membership ID (MID) number, magkano ang buwanang hulog mula Pebrero 2024, at paano i-update o pagsamahin ang records mo.',
    intro:
      'Sa Pag-IBIG Membership ID (MID) number nakatala ang mga hulog, ipon at loan mo. Narito kung paano ito kunin online at magkano ang hulog kada buwan, mula sa website ng Pag-IBIG Fund.',
    sections: [
      {
        heading: 'Paano mag-register online',
        steps: [
          'Pumunta sa Virtual Pag-IBIG (pagibigfundservices.com/virtualpagibig) at buksan ang “Be a Member”.',
          'Piliin ang Register at i-click ang Continue para makuha ang Pag-IBIG MID number mo.',
          'Basahin at tanggapin ang data privacy consent, saka sagutan ang registration.',
        ],
        note: 'May Verify MID No. din sa parehong “Be a Member” page, at may Retrieve MID link sa membership page ng Pag-IBIG kung naka-register ka na pero nawala ang number mo.',
      },
      {
        heading: 'Buwanang hulog mula Pebrero 2024',
        points: [
          'Empleyado: ₱200 kada buwan, tatapatan ng ₱200 ng employer, kabuuang ₱400. Ito ay 2% ng ₱10,000 na Maximum Fund Salary.',
          'Kung kumita ka ng mas mababa sa ₱10,000 sa isang buwan, 2% ng kinita mo ang hulog mo at ng employer.',
          'Self-employed: ₱400 kada buwan.',
          'OFW: ₱200 kada buwan. Tatapatan ng ₱200 ng employer ang mga seafarer at iba pang OFW na may employer sa Pilipinas.',
        ],
        note: 'Puwede kang maghulog nang higit sa minimum. Lahat ng hulog mo ay napupunta sa Pag-IBIG Regular Savings mo.',
      },
      {
        heading: 'Ang kinikita ng ipon mo',
        text: 'May tax-free na taunang dibidendo ang Pag-IBIG Regular Savings: 6.62% para sa 2025, 6.60% para sa 2024 at 6.55% para sa 2023. Makukuha mo ang ipon at dibidendo kapag nag-mature ang membership pagkatapos ng 20 taon, pagretiro, o sa iba pang dahilan. Ang ipon mo rin ang batayan ng mahihiram mo sa Multi-Purpose Loan.',
      },
      {
        heading: 'Pag-update o pagsasama ng records',
        points: [
          'Para baguhin ang pangalan, birth date, civil status, address, trabaho o tagapagmana, mag-file ng Member’s Change of Information Form (MCIF) kasama ang photocopy ng valid ID at ang supporting document (halimbawa, PSA marriage certificate kung nagbago ang pangalan dahil sa kasal).',
          'Kung higit sa isa ang MID number mo, mag-file ng Request for Consolidation/Merging of Member’s Records (RCMMR) sa kahit anong Pag-IBIG branch kasama ang valid ID at photocopy ng SSS employment history mo. 15 hanggang 20 working days ito at aabisuhan ka sa SMS o email.',
        ],
        note: 'Dalhin ang orihinal o certified true copy ng anumang photocopy na isusumite.',
      },
      {
        heading: 'Kasambahay',
        text: 'Puwedeng mag-register ang kasambahay sa Pag-IBIG, SSS at PhilHealth nang sabay gamit ang Kasambahay Unified Registration Form sa branch ng alinman sa tatlong ahensya.',
      },
    ],
  },
};
