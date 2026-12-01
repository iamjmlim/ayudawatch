import type { Guide } from './types';

// Sources (read 2026-12-02): PhilHealth YAKAP page; "Frequently Asked Questions on PhilHealth YAKAP" (as of
// July 31, 2025, PDF); Advisory PA2026-0003 (member rights, signed January 8, 2026); Advisory PA2025-0065
// (clinic transfer guidelines). The number of medicines on the GAMOT list has changed between issuances,
// so no count is given.
export const philhealthYakapGuide: Guide = {
  slug: 'philhealth-yakap',
  category: 'philhealth',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'PhilHealth: YAKAP (Yaman ng Kalusugan Program)', url: 'https://www.philhealth.gov.ph/yakap/' },
    { name: 'PhilHealth: Frequently Asked Questions on PhilHealth YAKAP', url: 'https://www.philhealth.gov.ph/yakap/yakap-faqs-31-july-2025.pdf' },
    { name: 'PhilHealth Advisory 2026-0003: Know your rights under YAKAP', url: 'https://www.philhealth.gov.ph/advisories/2026/PA2026-0003.pdf' },
    { name: 'PhilHealth Advisory 2025-0065: YAKAP clinic transfer guidelines', url: 'https://www.philhealth.gov.ph/advisories/2025/PA2025-0065.pdf' },
  ],
  en: {
    title: 'PhilHealth YAKAP: free check-ups, lab tests, cancer screening and up to ₱20,000 of medicines a year',
    description:
      'What PhilHealth YAKAP (formerly Konsulta) gives every member and dependent: free check-ups and lab tests at your YAKAP clinic, free cancer screening on referral, up to ₱20,000 of free medicines a year, and how to register.',
    intro:
      'PhilHealth YAKAP (Yaman ng Kalusugan Program) is the expanded version of Konsulta. It gives every Filipino, member or dependent, free primary care at a YAKAP clinic they choose. Here is what it covers and how to use it, from PhilHealth.',
    sections: [
      {
        heading: 'What you get',
        points: [
          'Free check-ups at your YAKAP clinic, with follow-ups as your doctor decides.',
          'Laboratory tests, at the clinic or its partner laboratory, based on your doctor’s recommendation.',
          'Cancer screening on referral from your YAKAP doctor: mammogram, breast ultrasound, low-dose chest CT scan, alpha fetoprotein, liver ultrasound and colonoscopy. The screening facility should not charge you.',
          'Free prescribed medicines from accredited GAMOT pharmacies, up to ₱20,000 a year for each member and a separate ₱20,000 for each dependent.',
        ],
      },
      {
        heading: 'Is it really free?',
        points: [
          'Public YAKAP clinics should not charge any fee for covered services.',
          'Private YAKAP clinics may charge a co-payment of up to ₱900 per member per year. After that, covered services should cost nothing more for the year.',
          'Medicines beyond the ₱20,000 yearly limit, or branded medicines priced above PhilHealth’s set price, are paid by you.',
        ],
      },
      {
        heading: 'How to register',
        steps: [
          'Make sure you have a PhilHealth Identification Number (PIN).',
          'Choose a YAKAP clinic from the list on the eGovPH app or PhilHealth website, and register through eGovPH, the PhilHealth Member Portal, a PhilHealth office or the clinic itself.',
          'Register your dependents too, at the same clinic or one nearer to them.',
          'Go to your YAKAP clinic for your first consultation (first patient encounter).',
        ],
      },
      {
        heading: 'Getting your free medicines',
        points: [
          'Only your YAKAP clinic doctor can prescribe them, through the GAMOT app.',
          'At an accredited GAMOT pharmacy, show the prescription or give the code, with any government-issued ID. You can use different accredited pharmacies.',
          'Maintenance medicines can be prescribed for up to 3 months, but the pharmacy gives one month at a time.',
          'A representative can claim for you with an authorization letter, your valid ID and their own valid ID.',
        ],
      },
      {
        heading: 'Changing your YAKAP clinic',
        points: [
          'If you have not had your first consultation yet, you can transfer any time of the year.',
          'If you have, you can transfer only from October to December, and the change takes effect on January 1.',
          'Go to any PhilHealth office for member verification. Bring a valid government ID and the PhilHealth Konsulta Registration Form if the verification cannot be done.',
        ],
      },
      {
        heading: 'If you are charged or turned away',
        text: 'Report it to the PhilHealth Corporate Action Center: call (02) 866-225-88, text 0917-127-5987, or email yakaptugon@philhealth.gov.ph.',
      },
    ],
  },
  fil: {
    title: 'PhilHealth YAKAP: libreng check-up, laboratoryo, cancer screening at hanggang ₱20,000 na gamot kada taon',
    description:
      'Ano ang ibinibigay ng PhilHealth YAKAP (dating Konsulta) sa bawat miyembro at dependent: libreng check-up at laboratoryo sa YAKAP clinic, libreng cancer screening kapag may referral, hanggang ₱20,000 na libreng gamot kada taon, at paano magparehistro.',
    intro:
      'Ang PhilHealth YAKAP (Yaman ng Kalusugan Program) ay ang pinalawak na Konsulta. Binibigyan nito ang bawat Pilipino, miyembro man o dependent, ng libreng primary care sa YAKAP clinic na pipiliin nila. Narito ang sakop nito at paano gamitin, mula sa PhilHealth.',
    sections: [
      {
        heading: 'Ano ang makukuha mo',
        points: [
          'Libreng check-up sa YAKAP clinic mo, at follow-up ayon sa desisyon ng doktor.',
          'Laboratoryo, sa clinic o sa partner nitong laboratoryo, ayon sa rekomendasyon ng doktor.',
          'Cancer screening kapag nirefer ng YAKAP doctor mo: mammogram, breast ultrasound, low-dose chest CT scan, alpha fetoprotein, liver ultrasound at colonoscopy. Hindi ka dapat singilin ng screening facility.',
          'Libreng iniresetang gamot mula sa accredited na GAMOT pharmacy, hanggang ₱20,000 kada taon para sa bawat miyembro at hiwalay na ₱20,000 para sa bawat dependent.',
        ],
      },
      {
        heading: 'Talaga bang libre?',
        points: [
          'Hindi dapat maningil ng kahit anong bayad ang pampublikong YAKAP clinic para sa sakop na serbisyo.',
          'Ang pribadong YAKAP clinic ay puwedeng maningil ng co-payment na hanggang ₱900 kada miyembro kada taon. Pagkatapos noon, wala nang dagdag na bayad sa sakop na serbisyo sa taong iyon.',
          'Ikaw ang magbabayad sa gamot na lampas sa ₱20,000 kada taon, o sa branded na gamot na mas mahal sa itinakdang presyo ng PhilHealth.',
        ],
      },
      {
        heading: 'Paano magparehistro',
        steps: [
          'Siguraduhing may PhilHealth Identification Number (PIN) ka.',
          'Pumili ng YAKAP clinic sa listahan sa eGovPH app o website ng PhilHealth, at magparehistro sa eGovPH, PhilHealth Member Portal, opisina ng PhilHealth o sa clinic mismo.',
          'Iparehistro rin ang mga dependent mo, sa parehong clinic o sa mas malapit sa kanila.',
          'Pumunta sa YAKAP clinic para sa unang konsultasyon (first patient encounter).',
        ],
      },
      {
        heading: 'Pagkuha ng libreng gamot',
        points: [
          'Ang doktor lang ng YAKAP clinic mo ang puwedeng magreseta, gamit ang GAMOT app.',
          'Sa accredited na GAMOT pharmacy, ipakita ang reseta o sabihin ang code, kasama ang kahit anong government-issued ID. Puwedeng lumipat-lipat ng accredited na botika.',
          'Puwedeng ireseta ang maintenance na gamot nang hanggang 3 buwan, pero isang buwan lang ang ibibigay ng botika kada punta.',
          'Puwedeng kumuha ang representative gamit ang authorization letter, valid ID mo at sarili niyang valid ID.',
        ],
      },
      {
        heading: 'Paglipat ng YAKAP clinic',
        points: [
          'Kung hindi ka pa nakapagpa-unang konsultasyon, puwede kang lumipat kahit kailan sa taon.',
          'Kung nakapagpa-konsulta ka na, puwede ka lang lumipat mula Oktubre hanggang Disyembre, at magkakabisa ito sa Enero 1.',
          'Pumunta sa kahit anong opisina ng PhilHealth para sa member verification. Magdala ng valid na government ID at PhilHealth Konsulta Registration Form kung hindi magawa ang verification.',
        ],
      },
      {
        heading: 'Kung siningil ka o tinanggihan',
        text: 'I-report sa PhilHealth Corporate Action Center: tumawag sa (02) 866-225-88, mag-text sa 0917-127-5987, o mag-email sa yakaptugon@philhealth.gov.ph.',
      },
    ],
  },
};
