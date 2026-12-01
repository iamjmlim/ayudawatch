import type { Guide } from './types';

// Sources (read 2026-12-02): SSS "Become an SSS Member", "Compulsory Coverage", "Kasambahay" and
// "Register to My.SSS" pages. No fee is stated on these pages, so none is mentioned.
export const sssNumberRegistrationGuide: Guide = {
  slug: 'sss-number-registration',
  category: 'sss-gsis',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'SSS: Become an SSS Member', url: 'https://www.sss.gov.ph/become-an-sss-member/' },
    { name: 'SSS: Compulsory coverage', url: 'https://www.sss.gov.ph/compulsory-coverage/' },
    { name: 'SSS: Kasambahay', url: 'https://www.sss.gov.ph/kasambahay' },
    { name: 'SSS: Register to My.SSS', url: 'https://www.sss.gov.ph/register-to-mysss/' },
  ],
  en: {
    title: 'How to get an SSS number online and register for My.SSS',
    description:
      'Step by step: apply for an SS number online, set up your My.SSS account, and change a temporary SS number to permanent with a PSA birth certificate or a valid ID, from the official SSS pages.',
    intro:
      'You need an SS number before you can pay SSS contributions, and a permanent one before you can get benefits or loans. Here is how to get it online and open your My.SSS account, from the SSS website.',
    sections: [
      {
        heading: 'Who must be covered by SSS',
        points: [
          'Private-sector employees, including kasambahay, who are not over 60.',
          'Self-employed people who are not over 60.',
          'Sea-based and land-based OFWs who are not over 60.',
        ],
        note: 'Voluntary members and non-working spouses can also register and pay on their own. Since July 15, 2020, first-time registrants must apply online or at an SSS branch E-Center.',
      },
      {
        heading: 'How to get an SS number online',
        steps: [
          'Open “Apply for an SS Number online” on the SSS website, read the procedures and click Start.',
          'Complete the Registrant Record Verification, tick “I’m not a robot” and the certification, then Submit.',
          'Open the link SSS emails you. It is valid for 5 calendar days only, so check your spam folder too.',
          'Enter your basic information, contact details, home address, purpose of registration, civil status and place of birth.',
          'Add your beneficiaries, if any (parents, spouse, children).',
          'Choose your preferred My.SSS user ID and enter your height and weight.',
          'Review everything, then click Generate SS Number and confirm.',
          'You may upload a supporting document (a clear colored JPEG or PDF, up to 3MB), or continue without one.',
        ],
        note: 'SSS emails your SS Number Slip, Transaction Number Slip and E-1/E-6 form. If you made a mistake, it can only be corrected at an SSS branch.',
      },
      {
        heading: 'Activate your My.SSS account',
        steps: [
          'Look for the “SSS Web Registration activation link” in your email.',
          'Click it and set your My.SSS password.',
        ],
        note: 'The activation link is valid for 30 calendar days. After that, register on My.SSS using the Transaction Number on your E-1 form.',
      },
      {
        heading: 'Temporary vs. permanent SS number',
        text: 'An SS number tagged “Temporary” can only be used to pay contributions. To get benefits or loans, it must be “Permanent”. Present your PSA birth certificate or one of these primary IDs to SSS:',
        points: [
          'UMID card, PhilID (National ID), passport or driver’s license.',
          'NBI clearance, postal ID, voter’s ID or Seaman’s Book.',
          'Alien Certificate of Registration, or a firearm registration, license or permit to carry.',
        ],
        note: 'IDs must show your complete name, a clear signature and a clear photo. Without a primary ID, bring any 2 IDs or documents, both with your signature and at least one with your photo.',
      },
      {
        heading: 'Getting an SS number is not yet coverage',
        text: 'SSS says having an SS number does not automatically make you a covered member. An employee is covered once the employer reports them and at least one contribution is paid.',
      },
      {
        heading: 'Kasambahay',
        text: 'A kasambahay can register with one Kasambahay Unified Registration Form at any SSS, PhilHealth or Pag-IBIG branch, and get an SS number, PhilHealth PIN and Pag-IBIG number at once.',
      },
    ],
  },
  fil: {
    title: 'Paano kumuha ng SSS number online at mag-register sa My.SSS',
    description:
      'Hakbang-hakbang: mag-apply ng SS number online, buksan ang My.SSS account, at gawing permanent ang temporary SS number gamit ang PSA birth certificate o valid ID, mula sa opisyal na pahina ng SSS.',
    intro:
      'Kailangan mo ng SS number bago makapaghulog sa SSS, at permanent na SS number bago makakuha ng benepisyo o loan. Narito kung paano ito kunin online at buksan ang My.SSS account mo, mula sa website ng SSS.',
    sections: [
      {
        heading: 'Sino ang dapat sakop ng SSS',
        points: [
          'Mga empleyado sa pribadong sektor, kasama ang kasambahay, na hindi lampas 60 taong gulang.',
          'Mga self-employed na hindi lampas 60.',
          'Mga sea-based at land-based na OFW na hindi lampas 60.',
        ],
        note: 'Puwede ring mag-register at maghulog nang sarili ang mga voluntary member at non-working spouse. Mula Hulyo 15, 2020, kailangang mag-apply online o sa E-Center ng SSS branch ang mga unang beses magpaparehistro.',
      },
      {
        heading: 'Paano kumuha ng SS number online',
        steps: [
          'Buksan ang “Apply for an SS Number online” sa website ng SSS, basahin ang proseso at i-click ang Start.',
          'Kumpletuhin ang Registrant Record Verification, i-tick ang “I’m not a robot” at ang certification, saka i-Submit.',
          'Buksan ang link na ipapadala ng SSS sa email mo. 5 calendar days lang ito valid, kaya tingnan din ang spam folder.',
          'Ilagay ang basic information, contact details, address, dahilan ng pagpaparehistro, civil status at lugar ng kapanganakan.',
          'Ilagay ang mga beneficiary, kung mayroon (magulang, asawa, anak).',
          'Pumili ng My.SSS user ID at ilagay ang taas at timbang mo.',
          'Suriin lahat, saka i-click ang Generate SS Number at kumpirmahin.',
          'Puwedeng mag-upload ng supporting document (malinaw na colored JPEG o PDF, hanggang 3MB), o magpatuloy nang wala.',
        ],
        note: 'Ipapadala ng SSS sa email ang SS Number Slip, Transaction Number Slip at E-1/E-6 form. Kung may mali, sa SSS branch lang ito maitatama.',
      },
      {
        heading: 'I-activate ang My.SSS account',
        steps: [
          'Hanapin sa email ang “SSS Web Registration activation link”.',
          'I-click ito at itakda ang My.SSS password mo.',
        ],
        note: 'Valid nang 30 calendar days ang activation link. Pagkatapos noon, mag-register sa My.SSS gamit ang Transaction Number sa E-1 form mo.',
      },
      {
        heading: 'Temporary at permanent na SS number',
        text: 'Ang SS number na naka-tag na “Temporary” ay pang-hulog lang. Para makakuha ng benepisyo o loan, dapat “Permanent” ito. Ipakita sa SSS ang PSA birth certificate o isa sa mga primary ID na ito:',
        points: [
          'UMID card, PhilID (National ID), passport o driver’s license.',
          'NBI clearance, postal ID, voter’s ID o Seaman’s Book.',
          'Alien Certificate of Registration, o firearm registration, license o permit to carry.',
        ],
        note: 'Dapat nakalagay sa ID ang buong pangalan, malinaw na pirma at malinaw na litrato. Kung walang primary ID, magdala ng kahit anong 2 ID o dokumento, parehong may pirma at isa man lang ang may litrato.',
      },
      {
        heading: 'Hindi pa coverage ang pagkakaroon ng SS number',
        text: 'Ayon sa SSS, hindi awtomatikong sakop na miyembro ang may SS number. Sakop ang empleyado kapag nai-report na siya ng employer at may naihulog nang kahit isang contribution.',
      },
      {
        heading: 'Kasambahay',
        text: 'Puwedeng mag-register ang kasambahay gamit ang iisang Kasambahay Unified Registration Form sa kahit anong branch ng SSS, PhilHealth o Pag-IBIG, at makakuha ng SS number, PhilHealth PIN at Pag-IBIG number nang sabay.',
      },
    ],
  },
};
