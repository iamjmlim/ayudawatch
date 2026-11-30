import type { Guide } from './types';

// Source: BIR Citizen's Charter 2026 Edition (bir-cdn.bir.gov.ph), read 2026-11-30:
// services 1 (TIN of local employee online via ORUS), 2 (walk-in, BIR Form 1902), 4 (E.O. 98 / one-time transaction, BIR Form 1904)
// and 26 (TIN card). Every requirement, fee and time below is from those sections.
export const tinGuide: Guide = {
  slug: 'tin-registration',
  category: 'buwis',
  checkedOn: '2026-11-30',
  sources: [
    { name: 'BIR Citizen’s Charter 2026 Edition', url: "https://bir-cdn.bir.gov.ph/BIR/pdf/BIR%20Citizen's%20Charter%20(2026%20Edition)%20final.pdf" },
    { name: 'BIR Online Registration and Update System (ORUS)', url: 'https://orus.bir.gov.ph/home' },
    { name: 'BIR Forms (1902, 1904, 1905)', url: 'https://www.bir.gov.ph/bir-forms' },
  ],
  en: {
    title: 'How to get a TIN and TIN ID: requirements for employees, first-time jobseekers and others',
    description:
      'How to get a Taxpayer Identification Number (TIN) from the BIR online through ORUS or at your RDO, with BIR Form 1902 or 1904, and how to get the free TIN ID card, from the BIR Citizen’s Charter.',
    intro:
      'You need a TIN (Taxpayer Identification Number) to work, and many government offices ask for it. Getting a TIN and your first TIN card is free. Here is how to apply, based on the BIR’s 2026 Citizen’s Charter.',
    sections: [
      {
        heading: 'If you just got hired',
        text: 'If you are registering with the BIR for the first time because of a job, you must register within 10 days from the date you were hired.',
        steps: [
          'Your employer registers you through the Employer Service Link in ORUS (orus.bir.gov.ph).',
          'You receive a link from ORUS. Create an account, enter your personal information, upload a scanned government ID and a selfie holding the ID, and submit.',
          'You get an email about your application. If approved, log in to ORUS to see your TIN.',
        ],
        note: 'The BIR lists this as free, with a processing time of up to 3 days. Applications that may be duplicates are reviewed by the Revenue District Office (RDO).',
      },
      {
        heading: 'Walk-in for employees (BIR Form 1902)',
        text: 'You can also apply at the RDO that covers where you live. Bring:',
        points: [
          'BIR Form 1902 (2 originals), which you can download from bir.gov.ph.',
          'A photocopy of any government-issued ID that shows your name, address and birthdate (such as PhilID/ePhilID, passport or driver’s license). If the ID has no address, bring proof of residence.',
          'Married women: a photocopy of the marriage contract.',
        ],
        note: 'Get a queuing number, submit at the Registration Officer counter, and receive your TIN on your copy of Form 1902. Free. The BIR’s processing time is up to 6 hours.',
      },
      {
        heading: 'If you are not employed (BIR Form 1904)',
        text: 'Under Executive Order 98, you need a TIN to deal with government offices even if you are not working. This also covers OFWs not in business and parties to a one-time transaction (such as a sale of property or a donation). Apply at the RDO that covers where you live, or online through ORUS. Bring:',
        points: [
          'BIR Form 1904 (2 originals).',
          'A photocopy of a government-issued ID with your name, address and birthdate.',
          'Married women: a photocopy of the marriage contract.',
          'First-time jobseekers: a certified true copy of the barangay certification that you live in the barangay and are a first-time jobseeker.',
          'If someone applies for you: a special power of attorney and both of your government IDs.',
        ],
      },
      {
        heading: 'Getting your TIN ID (TIN card)',
        points: [
          'Your first TIN card (paper card) is free. A replacement for a lost or damaged card costs ₱100.',
          'Apply in person at the RDO where you are registered. No representative is allowed.',
          'Bring BIR Form 1905 (1 original), your latest 1×1 photo, and a photocopy of a government-issued ID with your name, address and birthdate.',
          'For a lost card, also bring an affidavit of loss.',
          'The BIR’s processing time is about 1 day. You receive the card and paste your photo on it in front of the Registration Officer.',
        ],
        note: 'The BIR confiscates fake TIN cards. Get yours only from your RDO.',
      },
    ],
  },
  fil: {
    title: 'Paano kumuha ng TIN at TIN ID: requirements para sa empleyado, first-time jobseeker at iba pa',
    description:
      'Paano kumuha ng Taxpayer Identification Number (TIN) sa BIR online sa ORUS o sa RDO, gamit ang BIR Form 1902 o 1904, at paano makuha ang libreng TIN ID card, mula sa Citizen’s Charter ng BIR.',
    intro:
      'Kailangan mo ng TIN (Taxpayer Identification Number) para makapagtrabaho, at hinihingi ito ng maraming opisina ng gobyerno. Libre ang pagkuha ng TIN at ng unang TIN card. Narito kung paano mag-apply, batay sa 2026 Citizen’s Charter ng BIR.',
    sections: [
      {
        heading: 'Kung bagong hire ka',
        text: 'Kung unang beses kang magpaparehistro sa BIR dahil sa trabaho, kailangan mong magparehistro sa loob ng 10 araw mula nang ma-hire ka.',
        steps: [
          'Irerehistro ka ng employer mo sa Employer Service Link ng ORUS (orus.bir.gov.ph).',
          'Makakatanggap ka ng link mula sa ORUS. Gumawa ng account, ilagay ang personal na impormasyon, mag-upload ng scanned na government ID at selfie na hawak ang ID, at i-submit.',
          'Makakatanggap ka ng email tungkol sa aplikasyon. Kapag naaprubahan, mag-log in sa ORUS para makita ang TIN mo.',
        ],
        note: 'Ayon sa BIR, libre ito at hanggang 3 araw ang proseso. Sinusuri ng Revenue District Office (RDO) ang mga aplikasyong posibleng doble.',
      },
      {
        heading: 'Walk-in para sa empleyado (BIR Form 1902)',
        text: 'Puwede ring mag-apply sa RDO na sakop ang tinitirhan mo. Dalhin:',
        points: [
          'BIR Form 1902 (2 orihinal), na mada-download sa bir.gov.ph.',
          'Photocopy ng kahit anong government-issued ID na may pangalan, address at kaarawan mo (gaya ng PhilID/ePhilID, passport o driver’s license). Kung walang address ang ID, magdala ng patunay ng tirahan.',
          'Babaeng may asawa: photocopy ng marriage contract.',
        ],
        note: 'Kumuha ng queuing number, mag-submit sa Registration Officer counter, at matatanggap mo ang TIN sa kopya mo ng Form 1902. Libre. Hanggang 6 na oras ang proseso ayon sa BIR.',
      },
      {
        heading: 'Kung hindi ka empleyado (BIR Form 1904)',
        text: 'Sa ilalim ng Executive Order 98, kailangan mo ng TIN para makipag-transaksiyon sa gobyerno kahit hindi ka nagtatrabaho. Kasama rin dito ang mga OFW na walang negosyo at ang mga partido sa one-time transaction (gaya ng bentahan ng ari-arian o donasyon). Mag-apply sa RDO na sakop ang tinitirhan mo, o online sa ORUS. Dalhin:',
        points: [
          'BIR Form 1904 (2 orihinal).',
          'Photocopy ng government-issued ID na may pangalan, address at kaarawan mo.',
          'Babaeng may asawa: photocopy ng marriage contract.',
          'First-time jobseeker: certified true copy ng barangay certification na residente ka ng barangay at first-time jobseeker ka.',
          'Kung may ibang mag-a-apply para sa iyo: special power of attorney at government ID ninyong dalawa.',
        ],
      },
      {
        heading: 'Pagkuha ng TIN ID (TIN card)',
        points: [
          'Libre ang unang TIN card (paper card). ₱100 ang kapalit ng nawala o nasirang card.',
          'Personal na mag-apply sa RDO kung saan ka rehistrado. Bawal ang representative.',
          'Dalhin ang BIR Form 1905 (1 orihinal), pinakabagong 1×1 na litrato, at photocopy ng government-issued ID na may pangalan, address at kaarawan.',
          'Kung nawala ang card, magdala rin ng affidavit of loss.',
          'Mga 1 araw ang proseso ayon sa BIR. Tatanggapin mo ang card at ididikit ang litrato mo sa harap ng Registration Officer.',
        ],
        note: 'Kinukumpiska ng BIR ang pekeng TIN card. Sa RDO mo lang ito kunin.',
      },
    ],
  },
};
