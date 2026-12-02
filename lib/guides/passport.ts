import type { Guide } from './types';

// Sources (all read 2026-11-30 on consular.dfa.gov.ph): Adult New and Adult Renewal ePassport requirement pages,
// Passport General Information, Passport FAQs (fees, processing time, validity, lost passports),
// Valid IDs for Passport Application, and Courtesy Lane Eligibility. Every requirement, fee and time below is on those pages.
export const passportGuide: Guide = {
  slug: 'passport-requirements',
  category: 'dokumento',
  checkedOn: '2026-11-30',
  sources: [
    { name: 'DFA: Requirements for adult new applications', url: 'https://consular.dfa.gov.ph/adult-new/' },
    { name: 'DFA: Requirements for adult renewal (ePassport)', url: 'https://consular.dfa.gov.ph/adult-renewal-epassport/' },
    { name: 'DFA: Passport FAQs (fees and processing time)', url: 'https://consular.dfa.gov.ph/passport-faq/' },
    { name: 'DFA: Valid IDs for passport application', url: 'https://consular.dfa.gov.ph/valid-ids-for-passport-application/' },
    { name: 'DFA: Courtesy lane eligibility', url: 'https://consular.dfa.gov.ph/courtesy-lane-eligibility/' },
  ],
  en: {
    title: 'Passport requirements in the Philippines: new, renewal, fees and processing time',
    description:
      'What to bring for a new or renewed Philippine passport, the ₱950 regular and ₱1,200 expedited fees, processing times, accepted IDs and who can use the courtesy lane, from the DFA.',
    intro:
      'Here is what the Department of Foreign Affairs (DFA) asks for when you apply for or renew a Philippine passport in the Philippines (applicants 18 and older), how much it costs and how long it takes, from the DFA’s own pages.',
    faqs: [
      { q: 'How much is a Philippine passport?', a: '₱950 for regular processing and ₱1,200 for expedited processing.' },
      { q: 'How long does it take to get a passport?', a: 'Regular processing takes about 10 working days in Metro Manila and 12 outside. Expedited takes about 5 working days in Metro Manila and 7 outside.' },
      { q: 'What are the requirements for a new adult passport?', a: 'An online appointment, your PSA birth certificate (original and photocopy) and 1 valid ID such as the PhilID, UMID or driver’s license.' },
      { q: 'Who can use the DFA courtesy lane?', a: 'Senior citizens and PWDs with one companion, pregnant women, children 7 and below with a parent, and solo parents and OFWs with proof.' },
      { q: 'How long is a passport valid?', a: '10 years, or 5 years if you were below 18 when you applied.' },
    ],
    sections: [
      {
        heading: 'Before you apply',
        points: [
          'Book an online appointment at passport.gov.ph. Only applicants who qualify for the courtesy lane can walk in.',
          'You must appear in person. Arrive no earlier than 30 minutes before your appointment.',
          'Bring the originals and photocopies of all your documents.',
          'Book flights only once you have a passport valid for at least 6 more months.',
          'The DFA has a “no escort” policy, and warns that dealing with fixers is at your own risk.',
          'For the photo, wear a collared or higher-necked top in a color that contrasts with the background. No sleeveless tops.',
        ],
      },
      {
        heading: 'New passport (18 and older)',
        points: [
          'Confirmed online appointment.',
          'Accomplished application form.',
          'Original and photocopy of your PSA-issued birth certificate on security paper. The local civil registrar copy is needed if the PSA copy is unclear.',
          'Married women using their husband’s last name: original and photocopy of the PSA marriage certificate or Report of Marriage. Not needed if you keep your maiden name.',
          'One acceptable ID with one photocopy (see the list below).',
        ],
        note: 'Under R.A. 11983 (New Philippine Passport Act), the DFA asks for more documents in some cases, such as a late-registered birth certificate, errors or missing details in the birth certificate, or no PSA birth record. Check the DFA page for your case.',
      },
      {
        heading: 'Renewal (if you have an ePassport)',
        points: [
          'Confirmed online appointment, accomplished application form and personal appearance.',
          'Your current ePassport with a photocopy of the data page.',
          'If your name changed: the original PSA document that supports it, such as a marriage certificate, an annotated birth or marriage certificate, or the death certificate of a spouse.',
        ],
        note: 'Some renewals are treated as new applications, such as a lost or damaged passport. For a lost passport (valid or expired), the DFA requires a police report in English and a notarized affidavit of loss, plus an appointment.',
      },
      {
        heading: 'Accepted IDs',
        text: 'The DFA accepts the PhilID (National ID card), ePhilID, or Digital National ID (bring a printed copy). In place of these, you can use any of the following:',
        points: [
          'SSS card or UMID card.',
          'LTO driver’s license (a student permit in card format may be accepted).',
          'PRC ID, OWWA e-card, Senior Citizen ID or Philippine Postal ID.',
          'COMELEC voter’s ID, or a voter’s certificate from the COMELEC main office in Intramuros.',
          'MARINA Seafarer’s Record Book or Seafarer’s Identity Document issued February 2020 onwards.',
          'Your valid or latest passport (for renewals).',
        ],
        note: 'IDs must be readable, untampered and match your other documents.',
      },
      {
        heading: 'Fees',
        points: [
          'Regular processing: ₱950.',
          'Expedited processing: ₱1,200.',
          'Penalty for a lost or mutilated passport: ₱350.',
        ],
        note: 'These fees are for passports applied for in the Philippines. Abroad, check the Philippine embassy or consulate.',
      },
      {
        heading: 'Processing time and validity',
        points: [
          'Regular: about 10 working days in Metro Manila and 12 working days outside Metro Manila.',
          'Expedited: about 5 working days in Metro Manila and 7 working days outside Metro Manila.',
          'The DFA says these dates are tentative and can be delayed.',
          'Validity: 10 years if you are 18 or older when you apply, 5 years if you are under 18.',
        ],
      },
      {
        heading: 'Courtesy lane (no appointment needed)',
        points: [
          'Senior citizens (with a Senior Citizen ID or other proof of age) and persons with disability (with a PWD ID). Each may bring one adult companion who is a relative or travel companion.',
          'Pregnant applicants, with a medical certificate or prenatal records.',
          'Children 7 years old and below, with a parent or legal guardian.',
          'Solo parents with a Solo Parent ID, and their minor children applying at the same time.',
          'Overseas Filipinos and their immediate family, with proof such as an employment contract, OEC or OWWA e-card.',
          'Medical, death and other emergency cases, with supporting documents.',
        ],
      },
      {
        heading: 'Claiming your passport',
        points: [
          'Bring your passport receipt. If you lost it, an affidavit of loss is required.',
          'Check that all the details are correct before leaving.',
          'If you are 13 or older, sign page 3 of the passport right away.',
          'Someone else can claim it for you: an immediate family member with an authorization letter, or a representative with a special power of attorney, each with a photocopy of their ID.',
          'Passports not claimed within 1 year are cancelled.',
        ],
      },
    ],
  },
  fil: {
    title: 'Mga requirement sa passport sa Pilipinas: bago, renewal, bayad at tagal ng proseso',
    description:
      'Ano ang dadalhin para sa bago o renewal ng Philippine passport, ang ₱950 na regular at ₱1,200 na expedited na bayad, tagal ng proseso, mga tinatanggap na ID at sino ang puwede sa courtesy lane, mula sa DFA.',
    intro:
      'Narito ang hinihingi ng Department of Foreign Affairs (DFA) kapag mag-a-apply o magre-renew ng Philippine passport sa Pilipinas (18 taong gulang pataas), magkano ito at gaano katagal, mula sa sariling pahina ng DFA.',
    faqs: [
      { q: 'Magkano ang Philippine passport?', a: '₱950 sa regular processing at ₱1,200 sa expedited processing.' },
      { q: 'Gaano katagal bago makuha ang passport?', a: 'Mga 10 working days ang regular sa Metro Manila at 12 sa labas. Mga 5 working days ang expedited sa Metro Manila at 7 sa labas.' },
      { q: 'Ano ang requirements sa bagong passport ng adult?', a: 'Online appointment, PSA birth certificate (orihinal at photocopy) at 1 valid ID gaya ng PhilID, UMID o driver’s license.' },
      { q: 'Sino ang puwede sa courtesy lane ng DFA?', a: 'Mga senior citizen at PWD na may isang kasama, buntis, batang 7 pababa kasama ang magulang, at solo parent at OFW na may patunay.' },
      { q: 'Gaano katagal valid ang passport?', a: '10 taon, o 5 taon kung wala ka pang 18 nang mag-apply.' },
    ],
    sections: [
      {
        heading: 'Bago mag-apply',
        points: [
          'Mag-book ng online appointment sa passport.gov.ph. Ang mga qualified lang sa courtesy lane ang puwedeng mag-walk in.',
          'Kailangang personal kang humarap. Dumating nang hindi hihigit sa 30 minuto bago ang appointment.',
          'Dalhin ang orihinal at photocopy ng lahat ng dokumento.',
          'Mag-book lang ng flight kapag may passport ka nang valid pa nang hindi bababa sa 6 na buwan.',
          'May “no escort” policy ang DFA, at nagbababala itong sariling panganib mo ang pakikipag-usap sa fixer.',
          'Para sa litrato, magsuot ng damit na may kuwelyo o mataas na neckline, sa kulay na kaiba sa background. Bawal ang sleeveless.',
        ],
      },
      {
        heading: 'Bagong passport (18 pataas)',
        points: [
          'Kumpirmadong online appointment.',
          'Nasagutang application form.',
          'Orihinal at photocopy ng PSA birth certificate sa security paper. Kailangan ang kopya ng local civil registrar kung malabo ang kopya ng PSA.',
          'Mga babaeng may asawa na gumagamit ng apelyido ng asawa: orihinal at photocopy ng PSA marriage certificate o Report of Marriage. Hindi kailangan kung maiden name ang gagamitin.',
          'Isang tinatanggap na ID na may isang photocopy (tingnan ang listahan sa ibaba).',
        ],
        note: 'Sa ilalim ng R.A. 11983 (New Philippine Passport Act), humihingi ang DFA ng dagdag na dokumento sa ilang kaso, gaya ng late-registered na birth certificate, mali o kulang na detalye sa birth certificate, o walang PSA birth record. Tingnan ang pahina ng DFA para sa kaso mo.',
      },
      {
        heading: 'Renewal (kung may ePassport ka)',
        points: [
          'Kumpirmadong online appointment, nasagutang application form at personal na pagharap.',
          'Ang kasalukuyang ePassport mo at photocopy ng data page.',
          'Kung nagbago ang pangalan mo: ang orihinal na PSA document na nagpapatunay nito, gaya ng marriage certificate, annotated na birth o marriage certificate, o death certificate ng asawa.',
        ],
        note: 'May mga renewal na itinuturing na bagong aplikasyon, gaya ng nawala o nasirang passport. Para sa nawalang passport (valid man o expired), hinihingi ng DFA ang police report na nasa English at notarized na affidavit of loss, at kailangan pa rin ng appointment.',
      },
      {
        heading: 'Mga tinatanggap na ID',
        text: 'Tinatanggap ng DFA ang PhilID (National ID card), ePhilID, o Digital National ID (magdala ng printed na kopya). Kapalit ng mga ito, puwede ang alinman sa mga sumusunod:',
        points: [
          'SSS card o UMID card.',
          'LTO driver’s license (puwedeng tanggapin ang student permit na naka-card).',
          'PRC ID, OWWA e-card, Senior Citizen ID o Philippine Postal ID.',
          'COMELEC voter’s ID, o voter’s certificate mula sa main office ng COMELEC sa Intramuros.',
          'MARINA Seafarer’s Record Book o Seafarer’s Identity Document na inilabas mula Pebrero 2020.',
          'Ang valid o pinakahuling passport mo (para sa renewal).',
        ],
        note: 'Dapat nababasa, hindi binago at tugma sa ibang dokumento mo ang mga ID.',
      },
      {
        heading: 'Bayad',
        points: [
          'Regular processing: ₱950.',
          'Expedited processing: ₱1,200.',
          'Multa para sa nawala o nasirang passport: ₱350.',
        ],
        note: 'Para ito sa passport na ina-apply sa Pilipinas. Kung nasa abroad, tingnan ang Philippine embassy o consulate.',
      },
      {
        heading: 'Tagal ng proseso at bisa',
        points: [
          'Regular: mga 10 working days sa Metro Manila at 12 working days sa labas ng Metro Manila.',
          'Expedited: mga 5 working days sa Metro Manila at 7 working days sa labas ng Metro Manila.',
          'Ayon sa DFA, tentative ang mga petsang ito at puwedeng maantala.',
          'Bisa: 10 taon kung 18 pataas ka nang mag-apply, 5 taon kung wala pang 18.',
        ],
      },
      {
        heading: 'Courtesy lane (hindi kailangan ng appointment)',
        points: [
          'Senior citizen (may Senior Citizen ID o ibang patunay ng edad) at persons with disability (may PWD ID). Puwedeng magsama ng isang adult na kamag-anak o kasama sa biyahe.',
          'Buntis, may medical certificate o prenatal records.',
          'Batang 7 taong gulang pababa, kasama ang magulang o legal guardian.',
          'Solo parent na may Solo Parent ID, at ang mga menor de edad nilang anak na sabay mag-a-apply.',
          'Overseas Filipino at ang immediate family nila, may patunay gaya ng employment contract, OEC o OWWA e-card.',
          'Mga kasong medical, pagkamatay at iba pang emergency, may kasamang dokumento.',
        ],
      },
      {
        heading: 'Pagkuha ng passport',
        points: [
          'Dalhin ang passport receipt. Kung nawala ito, kailangan ng affidavit of loss.',
          'Suriin kung tama ang lahat ng detalye bago umalis.',
          'Kung 13 taong gulang pataas, pumirma agad sa pahina 3 ng passport.',
          'Puwedeng ibang tao ang kumuha: immediate family member na may authorization letter, o representative na may special power of attorney, kapwa may photocopy ng kanilang ID.',
          'Kinakansela ang passport na hindi nakuha sa loob ng 1 taon.',
        ],
      },
    ],
  },
};
