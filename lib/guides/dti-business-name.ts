import type { Guide } from './types';

// Sources (read 2026-12-02): DTI Business Name Registration System home page, FAQ and online registration
// guide. The BNRS pages do not mention BIR registration, so it is not described here beyond a link to our
// TIN guide's topic.
export const dtiBusinessNameGuide: Guide = {
  slug: 'dti-business-name',
  category: 'dokumento',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'DTI Business Name Registration System: FAQ', url: 'https://bnrs.dti.gov.ph/faq' },
    { name: 'DTI BNRS: Online registration guide', url: 'https://bnrs.dti.gov.ph/resources/registration-guide' },
  ],
  en: {
    title: 'DTI business name registration online: fees, steps and validity',
    description:
      'How to register a business name with the DTI online: who must register, the ₱200 to ₱2,000 fee by coverage plus ₱30 documentary stamp tax, the 9 steps, 5-year validity and renewal.',
    intro:
      'If you run a business under a name other than your own, you must register that business name with the Department of Trade and Industry (DTI). You can do it online. Here is how, from the DTI Business Name Registration System.',
    sections: [
      {
        heading: 'Who must register',
        points: [
          'Anyone doing business using a name other than their true name.',
          'Any Filipino aged 18 or older can register. Foreign nationals aged 18 or older also need a certificate allowing them to do business in the Philippines.',
          'Names with “company”, “corporation” or “incorporated” are for SEC-registered partnerships and corporations, and “cooperative” is for CDA-registered cooperatives.',
        ],
      },
      {
        heading: 'Fees by territorial scope',
        points: ['Barangay: ₱200.', 'City or municipality: ₱500.', 'Regional: ₱1,000.', 'National: ₱2,000.'],
        note: 'Add ₱30 documentary stamp tax to every fee. Late filing costs 50% more.',
      },
      {
        heading: 'How to register online',
        steps: [
          'On the BNRS website, go to New Registration and click I Agree.',
          'Fill out the owner’s information.',
          'Choose the territorial scope, enter the name and descriptor, and check if the name is available.',
          'Get your reference code.',
          'Enter your business address, personal information, residence and other details.',
          'Review and confirm, then accept the undertaking.',
          'Pay within 7 calendar days through a DTI teller, GCash, PayMaya, Landbank Link.Biz or a credit or debit card, or the application is treated as abandoned.',
        ],
        note: 'Your Certificate of Business Name Registration and official receipt are sent by email. You can also download the certificate with your reference code.',
      },
      {
        heading: 'Validity and renewal',
        points: [
          'The registration is valid for 5 years from the date you registered.',
          'You can renew up to 180 calendar days before it expires, or within 90 days after it expires. Within the next 90 days, you can still renew with a 50% surcharge.',
          'Ownership cannot be transferred. The old name must be cancelled and the new owner must register it again.',
        ],
      },
      {
        heading: 'This is only the first step',
        text: 'A business name registration only gives your business a legal identity. To actually operate, you still need a business or mayor’s permit from your city or municipality.',
        note: 'A representative can file for you with a valid ID and an authorization letter signed by the owner.',
      },
    ],
  },
  fil: {
    title: 'Pagpaparehistro ng business name sa DTI online: bayad, hakbang at bisa',
    description:
      'Paano magrehistro ng business name sa DTI online: sino ang dapat magrehistro, ang ₱200 hanggang ₱2,000 na bayad depende sa saklaw at ₱30 na documentary stamp tax, ang 9 na hakbang, 5 taong bisa at renewal.',
    intro:
      'Kung nagnenegosyo ka gamit ang pangalang iba sa sarili mong pangalan, dapat mo itong irehistro sa Department of Trade and Industry (DTI). Puwede itong gawin online. Narito kung paano, mula sa DTI Business Name Registration System.',
    sections: [
      {
        heading: 'Sino ang dapat magrehistro',
        points: [
          'Sinumang nagnenegosyo gamit ang pangalang hindi niya totoong pangalan.',
          'Puwedeng magrehistro ang sinumang Pilipinong 18 taong gulang pataas. Ang mga dayuhang 18 pataas ay kailangan din ng sertipikong nagpapahintulot sa kanilang magnegosyo sa Pilipinas.',
          'Ang mga pangalang may “company”, “corporation” o “incorporated” ay para sa partnership at korporasyong rehistrado sa SEC, at ang “cooperative” ay para sa kooperatibang rehistrado sa CDA.',
        ],
      },
      {
        heading: 'Bayad ayon sa saklaw',
        points: ['Barangay: ₱200.', 'Lungsod o munisipyo: ₱500.', 'Rehiyon: ₱1,000.', 'Buong bansa: ₱2,000.'],
        note: 'Dagdagan ng ₱30 na documentary stamp tax ang bawat bayad. 50% na dagdag kapag late ang pag-file.',
      },
      {
        heading: 'Paano magrehistro online',
        steps: [
          'Sa website ng BNRS, pumunta sa New Registration at i-click ang I Agree.',
          'Sagutan ang impormasyon ng may-ari.',
          'Piliin ang saklaw, ilagay ang pangalan at descriptor, at tingnan kung available ang pangalan.',
          'Kunin ang reference code mo.',
          'Ilagay ang address ng negosyo, personal na impormasyon, tirahan at iba pang detalye.',
          'Suriin at kumpirmahin, saka tanggapin ang undertaking.',
          'Magbayad sa loob ng 7 calendar days sa DTI teller, GCash, PayMaya, Landbank Link.Biz o credit o debit card, kung hindi ay ituturing na abandonado ang aplikasyon.',
        ],
        note: 'Ipapadala sa email ang Certificate of Business Name Registration at official receipt. Puwede mo ring i-download ang certificate gamit ang reference code.',
      },
      {
        heading: 'Bisa at renewal',
        points: [
          '5 taon ang bisa ng rehistro mula sa petsa ng pagpaparehistro.',
          'Puwedeng mag-renew hanggang 180 calendar days bago ito mag-expire, o sa loob ng 90 araw pagkatapos mag-expire. Sa susunod na 90 araw, puwede pa ring mag-renew na may 50% na surcharge.',
          'Hindi puwedeng ilipat ang pagmamay-ari. Kailangang kanselahin ang lumang pangalan at irehistro itong muli ng bagong may-ari.',
        ],
      },
      {
        heading: 'Unang hakbang pa lang ito',
        text: 'Legal na pagkakakilanlan lang ng negosyo ang ibinibigay ng business name registration. Para talagang makapag-operate, kailangan mo pa rin ng business o mayor’s permit mula sa lungsod o munisipyo.',
        note: 'Puwedeng mag-file ang representative para sa iyo gamit ang valid ID at authorization letter na pirmado ng may-ari.',
      },
    ],
  },
};
