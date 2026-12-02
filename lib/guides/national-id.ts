import type { Guide } from './types';

// Sources (read 2026-11-30): PhilSys FAQs (last updated 13 February 2026) and the PhilSys Registration Process page.
// Every requirement and step below is on those pages. The PhilSys pages do not state a registration fee, so none is given here.
export const nationalIdGuide: Guide = {
  slug: 'national-id-registration',
  category: 'dokumento',
  checkedOn: '2026-11-30',
  sources: [
    { name: 'PhilSys: Frequently Asked Questions', url: 'https://philsys.gov.ph/faq-frequently-asked-questions/' },
    { name: 'PhilSys: Registration process', url: 'https://philsys.gov.ph/registration-process/' },
  ],
  en: {
    title: 'National ID (PhilSys) registration: requirements, ePhilID and Digital National ID',
    description:
      'Who can register for the National ID, which documents to bring, the 4 registration steps, how to get the ePhilID or Digital National ID and how to track your card, from PhilSys.',
    intro:
      'The National ID (PhilSys ID) is a valid proof of identity for government and private transactions. Here is who can register, what to bring and how to get each format of the ID, from the official PhilSys pages.',
    faqs: [
      { q: 'Who can register for the National ID?', a: 'All Filipinos 1 year old and above. You only need to register once.' },
      { q: 'What do I bring to register for the National ID?', a: 'A PSA birth certificate plus one government-issued ID, or a Philippine passport, UMID card, or LTO driver’s license or student permit. Secondary documents are accepted if you have none of these.' },
      { q: 'Does the National ID expire?', a: 'Not for Filipino citizens. It is only renewed when your personal or biometric information is updated.' },
      { q: 'Is the ePhilID or Digital National ID valid?', a: 'Yes. The physical card, the ePhilID and the Digital National ID have the same validity. Do not have the Digital National ID printed on a plastic card.' },
      { q: 'How do I track my National ID card?', a: 'Use your Transaction Reference Number (TRN) at tracking.phlpost.gov.ph.' },
    ],
    sections: [
      {
        heading: 'What the National ID is',
        points: [
          'Every registered person gets a 12-digit National ID Number that is permanent and randomly generated.',
          'The ID comes in three formats with the same validity: the physical card, the ePhilID (National ID in paper format) and the Digital National ID.',
          'For Filipino citizens, the National ID has no expiration. It is only renewed when your personal or biometric information is updated.',
          'You only need to register once. Registering more than once is prohibited.',
        ],
      },
      {
        heading: 'Who can register',
        points: [
          'All Filipinos 1 year old and above.',
          'Children 1 to 4 years old: only their personal details and a photo are taken, and their number is linked to a parent or guardian.',
          'Fingerprints and iris scans are taken at age 5, and taken again at age 15.',
        ],
      },
      {
        heading: 'What to bring',
        text: 'Bring the original of any one of these primary documents:',
        points: [
          'PSA birth certificate AND one government-issued ID with your full name, photo and signature or thumbmark.',
          'Philippine passport or ePassport.',
          'UMID card (GSIS or SSS).',
          'LTO driver’s license or student permit.',
        ],
        note: 'If you have none of these, PhilSys accepts secondary documents, such as an LCRO or NSO birth certificate, PRC ID, Senior Citizen ID, SSS ID, 4Ps ID, NBI or police clearance, PWD or Solo Parent ID, voter’s ID, postal ID, TIN ID or PhilHealth ID. Employee, school and barangay IDs are accepted if they show your photo, signature, full name, address and birthday.',
      },
      {
        heading: 'How to register',
        steps: [
          'Go to a registration center with your documents. Centers are at PSA regional and provincial offices, malls and local government offices, open 8:00 AM to 5:00 PM, Monday to Friday. The PSA also runs mobile registration (National ID on Wheels and on Boat).',
          'Hand your documents to the registration officer, who checks your details and takes your fingerprints, iris scan and photo.',
          'Review and confirm your information.',
          'Get your transaction slip with your Transaction Reference Number (TRN). Keep it: you need it to track your card and get your ePhilID.',
        ],
      },
      {
        heading: 'Getting your ePhilID and Digital National ID',
        points: [
          'ePhilID (paper format): request it at a registration center with your transaction slip. You may get it right after registering if there is no duplicate or discrepancy in your record.',
          'Digital National ID: open it at national-id.gov.ph or in the eGovPH app. You need an internet connection and a live selfie to verify your identity.',
          'Do not have the Digital National ID printed on a PVC or plastic card. This is prohibited and will not be accepted.',
          'You still get the physical card even if you already have the ePhilID.',
        ],
      },
      {
        heading: 'Tracking your card',
        points: [
          'Track delivery with your TRN at tracking.phlpost.gov.ph.',
          'Lost your transaction slip? Send PhilSys your full name, suffix (if any), date of birth and sex through its official channels to retrieve your TRN.',
        ],
      },
      {
        heading: 'Problems with your ID',
        points: [
          'Peeled-off photo: replacement is free. Bring the card to the nearest PSA regional or provincial office, fill out the request form and surrender the card.',
          'Lost or stolen ID: PhilSys says to wait for its announcement on the replacement process. Your National ID Number stays the same, so do not register again.',
          'Wrong or outdated details: go to a registration center that offers updating, with your National ID and supporting documents.',
          'ID refused by an office or business: report the date, establishment, transaction and reason to info@philsys.gov.ph. Refusing the National ID without just cause can be fined up to ₱500,000.',
        ],
        note: 'PhilSys hotline: 1388. Email: info@philsys.gov.ph.',
      },
    ],
  },
  fil: {
    title: 'Pagpaparehistro sa National ID (PhilSys): requirements, ePhilID at Digital National ID',
    description:
      'Sino ang puwedeng magparehistro sa National ID, anong dokumento ang dadalhin, ang 4 na hakbang sa pagpaparehistro, paano makuha ang ePhilID o Digital National ID at paano i-track ang card, mula sa PhilSys.',
    intro:
      'Ang National ID (PhilSys ID) ay valid na patunay ng pagkakakilanlan sa mga transaksiyon sa gobyerno at pribadong sektor. Narito kung sino ang puwedeng magparehistro, ano ang dadalhin at paano makuha ang bawat format ng ID, mula sa opisyal na pahina ng PhilSys.',
    faqs: [
      { q: 'Sino ang puwedeng magparehistro sa National ID?', a: 'Lahat ng Pilipinong 1 taong gulang pataas. Isang beses lang kailangang magparehistro.' },
      { q: 'Ano ang dadalhin sa pagpaparehistro sa National ID?', a: 'PSA birth certificate kasama ang isang government ID, o Philippine passport, UMID card, o LTO driver’s license o student permit. Tinatanggap ang secondary documents kung wala ka ng mga ito.' },
      { q: 'Nag-e-expire ba ang National ID?', a: 'Hindi para sa mga Pilipino. Nire-renew lang ito kapag in-update ang personal o biometric na impormasyon mo.' },
      { q: 'Valid ba ang ePhilID o Digital National ID?', a: 'Oo. Pareho ang bisa ng physical card, ePhilID at Digital National ID. Huwag ipa-print sa plastic card ang Digital National ID.' },
      { q: 'Paano i-track ang National ID card?', a: 'Gamitin ang Transaction Reference Number (TRN) mo sa tracking.phlpost.gov.ph.' },
    ],
    sections: [
      {
        heading: 'Ano ang National ID',
        points: [
          'Bawat rehistrado ay may 12-digit na National ID Number na permanente at random na ginawa.',
          'May tatlong format ang ID na pare-pareho ang bisa: ang pisikal na card, ang ePhilID (National ID na naka-papel) at ang Digital National ID.',
          'Para sa mga mamamayang Pilipino, walang expiration ang National ID. Nire-renew lang ito kapag in-update ang personal o biometric na impormasyon.',
          'Isang beses ka lang kailangang magparehistro. Bawal ang magparehistro nang higit sa isang beses.',
        ],
      },
      {
        heading: 'Sino ang puwedeng magparehistro',
        points: [
          'Lahat ng Pilipino na 1 taong gulang pataas.',
          'Batang 1 hanggang 4 na taon: personal na detalye at litrato lang ang kinukuha, at naka-link ang numero nila sa magulang o guardian.',
          'Kinukuha ang fingerprint at iris scan sa edad na 5, at muli sa edad na 15.',
        ],
      },
      {
        heading: 'Ano ang dadalhin',
        text: 'Dalhin ang orihinal ng alinman sa mga primary document na ito:',
        points: [
          'PSA birth certificate AT isang government-issued ID na may buong pangalan, litrato at pirma o thumbmark.',
          'Philippine passport o ePassport.',
          'UMID card (GSIS o SSS).',
          'LTO driver’s license o student permit.',
        ],
        note: 'Kung wala ka ng alinman dito, tumatanggap ang PhilSys ng secondary documents, gaya ng birth certificate mula sa LCRO o NSO, PRC ID, Senior Citizen ID, SSS ID, 4Ps ID, NBI o police clearance, PWD o Solo Parent ID, voter’s ID, postal ID, TIN ID o PhilHealth ID. Tinatanggap ang employee, school at barangay ID kung may litrato, pirma, buong pangalan, address at kaarawan.',
      },
      {
        heading: 'Paano magparehistro',
        steps: [
          'Pumunta sa registration center dala ang mga dokumento. May mga center sa regional at provincial office ng PSA, sa mga mall at sa mga opisina ng LGU, bukas 8:00 AM hanggang 5:00 PM, Lunes hanggang Biyernes. May mobile registration din ang PSA (National ID on Wheels at on Boat).',
          'Iabot ang mga dokumento sa registration officer, na susuri sa detalye mo at kukuha ng fingerprint, iris scan at litrato.',
          'Suriin at kumpirmahin ang impormasyon mo.',
          'Tanggapin ang transaction slip na may Transaction Reference Number (TRN). Itago ito: kailangan mo ito para i-track ang card at makuha ang ePhilID.',
        ],
      },
      {
        heading: 'Pagkuha ng ePhilID at Digital National ID',
        points: [
          'ePhilID (naka-papel): hingin sa registration center dala ang transaction slip. Puwede mo itong makuha agad pagkatapos magparehistro kung walang duplicate o discrepancy sa rekord mo.',
          'Digital National ID: buksan sa national-id.gov.ph o sa eGovPH app. Kailangan ng internet at live selfie para ma-verify ka.',
          'Huwag ipa-print ang Digital National ID sa PVC o plastic card. Bawal ito at hindi tatanggapin.',
          'Makukuha mo pa rin ang pisikal na card kahit may ePhilID ka na.',
        ],
      },
      {
        heading: 'Pag-track ng card',
        points: [
          'I-track ang delivery gamit ang TRN sa tracking.phlpost.gov.ph.',
          'Nawala ang transaction slip? Ipadala sa PhilSys ang buong pangalan, suffix (kung mayroon), petsa ng kapanganakan at kasarian sa opisyal nilang channel para makuha muli ang TRN.',
        ],
      },
      {
        heading: 'Mga problema sa ID',
        points: [
          'Natanggal ang litrato: libre ang kapalit. Dalhin ang card sa pinakamalapit na regional o provincial office ng PSA, sagutan ang request form at isuko ang card.',
          'Nawala o nanakaw ang ID: ayon sa PhilSys, hintayin ang anunsiyo nila sa proseso ng pagpapalit. Hindi nagbabago ang National ID Number mo, kaya huwag nang magparehistro ulit.',
          'Mali o luma ang detalye: pumunta sa registration center na nag-aalok ng updating, dala ang National ID at mga supporting document.',
          'Tinanggihan ang ID ng opisina o negosyo: i-report ang petsa, establisimyento, transaksiyon at dahilan sa info@philsys.gov.ph. Puwedeng pagmultahin nang hanggang ₱500,000 ang pagtanggi sa National ID nang walang sapat na dahilan.',
        ],
        note: 'PhilSys hotline: 1388. Email: info@philsys.gov.ph.',
      },
    ],
  },
};
