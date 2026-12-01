import type { Guide } from './types';

// Sources (read 2026-12-02): PhilHealth Members page, formal and informal economy registration pages,
// informal economy member list, and the Services page (Member Portal). The pages list no documents,
// fee or premium rate for registration, so none are given.
export const philhealthRegistrationGuide: Guide = {
  slug: 'philhealth-registration',
  category: 'philhealth',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'PhilHealth: Members', url: 'https://www.philhealth.gov.ph/members/' },
    { name: 'PhilHealth: Registration for employees', url: 'https://www.philhealth.gov.ph/members/formal/registration.php' },
    { name: 'PhilHealth: Registration for the informal economy', url: 'https://www.philhealth.gov.ph/members/informal/registration.php' },
    { name: 'PhilHealth: Online services (Member Portal)', url: 'https://www.philhealth.gov.ph/services/' },
  ],
  en: {
    title: 'How to register with PhilHealth and get your PhilHealth ID number (PIN)',
    description:
      'How employees, self-employed workers, OFWs and other members register with PhilHealth using the PMRF, where to submit it, how to get your Member Data Record and PhilHealth ID, and what the Member Portal does.',
    intro:
      'Every PhilHealth member has a PhilHealth Identification Number (PIN). How you register depends on whether you are employed or paying on your own. Here is the process, from PhilHealth’s own pages.',
    sections: [
      {
        heading: 'Who are PhilHealth members',
        points: [
          'Direct contributors: government and private employees, kasambahay, self-earning individuals and professionals, OFWs, and lifetime members.',
          'Indirect contributors (premiums paid by the government): indigents, 4Ps beneficiaries, senior citizens, persons with disability, solo parents, and children under 21.',
        ],
        note: 'Self-earning members include market vendors, tricycle and pedicab drivers, home-based workers, and professionals such as doctors, lawyers and artists who work outside an employer-employee relationship.',
      },
      {
        heading: 'If you are employed',
        steps: [
          'Fill out 2 copies of the PhilHealth Member Registration Form (PMRF).',
          'Submit the PMRF to your employer’s HR department.',
          'Wait for your Member Data Record (MDR) and PhilHealth ID card from your employer.',
        ],
        note: 'If you already have a PIN, just give it to your new employer so they can include you in their report to PhilHealth.',
      },
      {
        heading: 'If you are self-employed or paying on your own',
        steps: [
          'Go to any PhilHealth Local Health Insurance Office (LHIO) or PhilHealth Express outlet.',
          'Fill out 2 copies of the PMRF and submit them there.',
          'Wait for your Member Data Record (MDR) and PhilHealth ID card.',
          'Pay your premium using your PhilHealth ID number.',
        ],
        note: 'You can pay monthly (by the last working day of the month), quarterly, semi-annually or annually.',
      },
      {
        heading: 'The PhilHealth Member Portal',
        text: 'Once you have a PIN, you can register on the PhilHealth Member Portal (memberinquiry.philhealth.gov.ph) to see your records and contributions, pay your premium online, view or print your MDR, and choose your YAKAP clinic.',
      },
      {
        heading: 'Kasambahay',
        text: 'A kasambahay can register with SSS, PhilHealth and Pag-IBIG at once using the Kasambahay Unified Registration Form, at any of the three agencies’ branches.',
      },
    ],
  },
  fil: {
    title: 'Paano mag-register sa PhilHealth at kumuha ng PhilHealth ID number (PIN)',
    description:
      'Paano mag-register sa PhilHealth ang mga empleyado, self-employed, OFW at iba pang miyembro gamit ang PMRF, saan ito isusumite, paano makuha ang Member Data Record at PhilHealth ID, at ano ang magagawa sa Member Portal.',
    intro:
      'May PhilHealth Identification Number (PIN) ang bawat miyembro ng PhilHealth. Nakadepende ang paraan ng pagpaparehistro kung may employer ka o nagbabayad nang sarili. Narito ang proseso, mula sa sariling pahina ng PhilHealth.',
    sections: [
      {
        heading: 'Sino ang mga miyembro ng PhilHealth',
        points: [
          'Direct contributors: mga empleyado sa gobyerno at pribado, kasambahay, self-earning at propesyonal, OFW, at lifetime members.',
          'Indirect contributors (gobyerno ang nagbabayad ng premium): mga indigent, benepisyaryo ng 4Ps, senior citizen, PWD, solo parent, at mga batang wala pang 21.',
        ],
        note: 'Kasama sa self-earning ang mga tindero sa palengke, tricycle at pedicab driver, home-based worker, at mga propesyonal gaya ng doktor, abogado at artist na walang employer.',
      },
      {
        heading: 'Kung may employer ka',
        steps: [
          'Sagutan ang 2 kopya ng PhilHealth Member Registration Form (PMRF).',
          'Isumite ang PMRF sa HR department ng employer mo.',
          'Hintayin ang Member Data Record (MDR) at PhilHealth ID card mula sa employer.',
        ],
        note: 'Kung may PIN ka na, ibigay lang ito sa bagong employer para maisama ka nila sa report nila sa PhilHealth.',
      },
      {
        heading: 'Kung self-employed ka o nagbabayad nang sarili',
        steps: [
          'Pumunta sa kahit anong PhilHealth Local Health Insurance Office (LHIO) o PhilHealth Express outlet.',
          'Sagutan ang 2 kopya ng PMRF at isumite roon.',
          'Hintayin ang Member Data Record (MDR) at PhilHealth ID card.',
          'Bayaran ang premium gamit ang PhilHealth ID number mo.',
        ],
        note: 'Puwedeng magbayad buwan-buwan (hanggang huling working day ng buwan), quarterly, semi-annual o taunan.',
      },
      {
        heading: 'Ang PhilHealth Member Portal',
        text: 'Kapag may PIN ka na, puwede kang mag-register sa PhilHealth Member Portal (memberinquiry.philhealth.gov.ph) para makita ang records at contributions mo, magbayad ng premium online, tingnan o i-print ang MDR, at pumili ng YAKAP clinic.',
      },
      {
        heading: 'Kasambahay',
        text: 'Puwedeng mag-register ang kasambahay sa SSS, PhilHealth at Pag-IBIG nang sabay gamit ang Kasambahay Unified Registration Form, sa branch ng alinman sa tatlong ahensya.',
      },
    ],
  },
};
