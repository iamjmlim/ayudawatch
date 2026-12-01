import type { Guide } from './types';

// Source: SSS OFW Member page (sss.gov.ph/ofw-member), read 2026-12-01: coverage, registration, minimum MSC ₱8,000,
// changing the MSC, payment deadlines, benefits and loans, foreign offices and the OFW contact channels.
export const sssOfwGuide: Guide = {
  slug: 'sss-for-ofws',
  category: 'ofw',
  checkedOn: '2026-12-01',
  sources: [{ name: 'SSS: OFW Member', url: 'https://www.sss.gov.ph/ofw-member/' }],
  en: {
    title: 'SSS for OFWs: coverage, registration, contributions and payment deadlines',
    description:
      'SSS coverage is compulsory for OFWs: how land-based and sea-based OFWs register, the ₱8,000 minimum salary credit, changing your contribution, the December 31 and January 31 payment deadlines, and how to reach SSS abroad.',
    intro:
      'SSS membership is compulsory for all Filipino OFWs, land-based and sea-based. Here is how coverage, contributions and payments work, from the SSS OFW member page.',
    sections: [
      {
        heading: 'Who is covered',
        points: [
          'All land-based and sea-based OFWs are compulsory SSS members. This includes people contracted for overseas work who have not left yet.',
          'Land-based OFWs are treated like self-employed members.',
          'For sea-based OFWs, the manning agency is considered the employer and deducts and pays the contributions.',
          'After overseas work ends, OFWs can keep paying as voluntary members to keep their right to full benefits.',
          'Filipino immigrants, permanent residents and naturalized citizens abroad can join voluntarily.',
        ],
      },
      {
        heading: 'Registering',
        points: [
          'Get your SS number online through the SS Number Online Issuance Facility on the SSS website.',
          'Prepare scanned documents to upload, such as a birth or baptismal certificate, driver’s license, passport, PRC card or seaman’s book.',
          'Your SS number is for life. If you registered before and forgot it, do not apply for a new one; contact SSS instead.',
          'Coverage starts from the month of your first payment, but not earlier than the month you got your SS number.',
        ],
      },
      {
        heading: 'Contributions (land-based OFWs)',
        points: [
          'Your contribution is based on the monthly earnings you declare. The minimum monthly salary credit (MSC) for land-based OFWs is ₱8,000.',
          'Below 55: you can change your MSC any time, as often as you like, without proof of earnings, but not below the minimum.',
          '55 and above: you can raise your MSC only once a year, by one bracket, with some exceptions set by SSS.',
          'You can pay in advance for any number of months or years, but you may have to pay the difference if the contribution schedule changes later.',
          'Pay using a Payment Reference Number (PRN) generated in your My.SSS account.',
        ],
      },
      {
        heading: 'Payment deadlines (land-based OFWs)',
        points: [
          'Contributions for January to September: by December 31 of the same year.',
          'Contributions for October to December: by January 31 of the following year.',
          'If the deadline falls on a weekend or a Philippine holiday, you can pay on the next working day.',
        ],
      },
      {
        heading: 'Benefits and loans',
        text: 'All SSS benefits apply to covered OFWs, subject to their qualifying conditions: sickness, maternity, unemployment, funeral, retirement, disability and death benefits, plus salary, calamity and pension loans. File claims and loans through My.SSS.',
      },
      {
        heading: 'Reaching SSS from abroad',
        points: [
          'SSS has foreign offices in Asia, the Americas, the Middle East and Europe, including Hong Kong, Singapore, Dubai, Riyadh, Doha, Kuwait, Toronto and London.',
          'OFW Contact Services: ofw.relations@sss.gov.ph; landline (+632) 8364-7796 or 8364-7798; mobile Globe +63 977 804-8668, Smart +63 998 847-4092.',
          'Before you leave: the SSS branch at the DMW building, Ortigas Avenue corner EDSA, Mandaluyong (+63 2 8726-1679).',
        ],
      },
    ],
  },
  fil: {
    title: 'SSS para sa OFW: coverage, pagpaparehistro, hulog at deadline ng pagbabayad',
    description:
      'Sapilitan ang SSS coverage para sa OFW: paano magparehistro ang land-based at sea-based na OFW, ang ₱8,000 na minimum salary credit, pagpapalit ng hulog, ang deadline na Disyembre 31 at Enero 31, at paano makipag-ugnayan sa SSS sa abroad.',
    intro:
      'Sapilitan ang pagiging miyembro ng SSS para sa lahat ng Pilipinong OFW, land-based man o sea-based. Narito kung paano gumagana ang coverage, hulog at pagbabayad, mula sa pahina ng SSS para sa OFW member.',
    sections: [
      {
        heading: 'Sino ang sakop',
        points: [
          'Sapilitang miyembro ng SSS ang lahat ng land-based at sea-based na OFW. Kasama rito ang mga may kontrata na sa abroad pero hindi pa umaalis.',
          'Ang land-based na OFW ay itinuturing na parang self-employed na miyembro.',
          'Para sa sea-based na OFW, ang manning agency ang itinuturing na employer na nagbabawas at nagbabayad ng hulog.',
          'Pagkatapos ng trabaho sa abroad, puwedeng magpatuloy sa paghulog bilang voluntary member para mapanatili ang karapatan sa buong benepisyo.',
          'Puwedeng sumali nang boluntaryo ang mga Pilipinong immigrant, permanent resident at naturalized citizen sa ibang bansa.',
        ],
      },
      {
        heading: 'Pagpaparehistro',
        points: [
          'Kumuha ng SS number online sa SS Number Online Issuance Facility sa website ng SSS.',
          'Maghanda ng scanned na dokumento na ia-upload, gaya ng birth o baptismal certificate, driver’s license, passport, PRC card o seaman’s book.',
          'Panghabambuhay ang SS number mo. Kung nagparehistro ka na noon at nakalimutan mo ito, huwag nang kumuha ng bago; makipag-ugnayan sa SSS.',
          'Nagsisimula ang coverage sa buwan ng unang bayad, pero hindi mas maaga sa buwan ng pagkuha ng SS number.',
        ],
      },
      {
        heading: 'Hulog (land-based na OFW)',
        points: [
          'Nakabatay ang hulog sa buwanang kita na idineklara mo. Ang minimum monthly salary credit (MSC) para sa land-based na OFW ay ₱8,000.',
          'Wala pang 55: puwede mong palitan ang MSC kahit kailan at kahit ilang beses, nang walang patunay ng kita, pero hindi bababa sa minimum.',
          '55 pataas: puwede mong taasan ang MSC isang beses lang kada taon, nang isang bracket, maliban sa ilang kasong itinakda ng SSS.',
          'Puwede kang magbayad nang advance para sa kahit ilang buwan o taon, pero baka kailangan mong bayaran ang diperensya kung magbago ang schedule ng hulog.',
          'Magbayad gamit ang Payment Reference Number (PRN) mula sa My.SSS account mo.',
        ],
      },
      {
        heading: 'Deadline ng pagbabayad (land-based na OFW)',
        points: [
          'Hulog para sa Enero hanggang Setyembre: bago o sa Disyembre 31 ng parehong taon.',
          'Hulog para sa Oktubre hanggang Disyembre: bago o sa Enero 31 ng susunod na taon.',
          'Kapag tumapat sa weekend o holiday sa Pilipinas ang deadline, puwedeng magbayad sa susunod na working day.',
        ],
      },
      {
        heading: 'Mga benepisyo at loan',
        text: 'Sakop ng lahat ng benepisyo ng SSS ang mga OFW, ayon sa kani-kanilang kondisyon: sickness, maternity, unemployment, funeral, retirement, disability at death benefit, at salary, calamity at pension loan. Mag-file ng claim at loan sa My.SSS.',
      },
      {
        heading: 'Pakikipag-ugnayan sa SSS mula sa abroad',
        points: [
          'May mga foreign office ang SSS sa Asia, Americas, Middle East at Europe, kasama ang Hong Kong, Singapore, Dubai, Riyadh, Doha, Kuwait, Toronto at London.',
          'OFW Contact Services: ofw.relations@sss.gov.ph; landline (+632) 8364-7796 o 8364-7798; mobile Globe +63 977 804-8668, Smart +63 998 847-4092.',
          'Bago umalis: ang SSS branch sa DMW building, Ortigas Avenue kanto ng EDSA, Mandaluyong (+63 2 8726-1679).',
        ],
      },
    ],
  },
};
