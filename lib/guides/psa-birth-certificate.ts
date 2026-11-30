import type { Guide } from './types';

// Sources (read 2026-11-30 in the user's Chrome, since psa.gov.ph blocks automated access):
// - psa.gov.ph/birth-certificate: information to give and who may request (Art. 7, Child and Youth Welfare Code).
// - psa.gov.ph home page: lists PSA Serbilis and PSA Helpline as PSA's online channels, and the CRS appointment system.
// - psaserbilis.com.ph home page: who may order online, prices per copy, delivery times, payment channels.
// The walk-in fee at PSA outlets is only in PSA's 100 MB Citizen's Charter PDF, which was not read, so no walk-in fee is given.
export const psaBirthCertificateGuide: Guide = {
  slug: 'psa-birth-certificate',
  category: 'dokumento',
  checkedOn: '2026-11-30',
  sources: [
    { name: 'PSA: Birth certificate', url: 'https://psa.gov.ph/birth-certificate' },
    { name: 'PSA Serbilis (PSA’s online request channel)', url: 'https://www.psaserbilis.com.ph/' },
    { name: 'PSA: Civil Registry System (CRS) outlets', url: 'https://psa.gov.ph/directory/census-serbilis-center-metro-manila' },
  ],
  en: {
    title: 'PSA birth certificate: how to request online or walk in, who can request and the fee',
    description:
      'How to get a PSA birth certificate: who is allowed to request it, the details you need to give, the ₱330 delivered price through PSA Serbilis, delivery times and other ways to get it, from the PSA.',
    intro:
      'A PSA birth certificate is needed for a passport, the National ID, school, work and many benefits. Here is who can request one, what details to prepare and how to order it online or at a PSA outlet, from the Philippine Statistics Authority and its online channel PSA Serbilis.',
    sections: [
      {
        heading: 'Who can request it',
        text: 'Birth records are confidential under Article 7 of the Child and Youth Welfare Code. The PSA only issues a copy to:',
        points: [
          'The person named on the certificate, or someone they authorized.',
          'Their spouse, parents, direct descendants (such as children), or their guardian or institution if they are a minor.',
          'A court or public official, when needed in an official proceeding.',
          'The nearest relative, if the person has died.',
        ],
        note: 'Breaking this rule can be punished with at least 2 months in prison, a fine of up to ₱500, or both. PSA Serbilis says online orders are for yourself and eligible immediate family (child, parents and spouse), and it verifies requesters with National ID facial verification.',
      },
      {
        heading: 'Details to prepare',
        points: [
          'Full name of the person (first, middle, last).',
          'Full name of the father, and the full maiden name of the mother.',
          'Date of birth, and place of birth (city or municipality, and province).',
          'Whether the birth was registered late, and if so, the year it was registered.',
          'Your full name and address, and your relationship to the person.',
          'Number of copies and the purpose (for example, passport or employment).',
        ],
      },
      {
        heading: 'Order online through PSA Serbilis',
        steps: [
          'Go to psaserbilis.com.ph and choose “Birth Certificate”.',
          'Fill in the request and choose how you want to receive it.',
          'Pay online (credit, debit or prepaid card, e-wallet, or BDO and UnionBank online banking) or over the counter at BDO, UnionBank, Bayad, Maya, ECPay outlets and other partners.',
          'Track your request with the SMS and email updates. The courier confirms your identity at your door before handing it over.',
        ],
        note: 'PSA’s website also lists PSA Helpline as an official online channel.',
      },
      {
        heading: 'Online prices per copy (birth certificate)',
        points: [
          'Delivery anywhere in the Philippines: ₱330.',
          'Pick-up at an LBC branch: ₱330.',
          'Viewable online: ₱130.',
          'E-copy sent to a government agency: ₱300.',
          'International delivery: US$6, plus the DHL Express delivery fee paid to DHL.',
          'Ordering 2 copies of the same certificate saves ₱50, and 3 copies saves ₱100.',
        ],
        note: 'For deliveries in the Philippines, the price already includes processing, delivery and government taxes.',
      },
      {
        heading: 'How long delivery takes',
        points: [
          '3 to 4 working days for Metro Manila and nearby provinces.',
          '6 to 8 working days for other provinces.',
        ],
      },
      {
        heading: 'Walk in at a PSA outlet',
        text: 'You can also request a copy in person at a PSA Civil Registry System (CRS) outlet. Find the nearest one in the PSA directory of CRS outlets, and check the PSA website for its appointment system before you go.',
        note: 'The walk-in fee is listed in PSA’s Citizen’s Charter. Ask the outlet or check psa.gov.ph for the current amount.',
      },
    ],
  },
  fil: {
    title: 'PSA birth certificate: paano mag-request online o walk-in, sino ang puwede at magkano',
    description:
      'Paano kumuha ng PSA birth certificate: sino ang puwedeng mag-request, ang mga detalyeng kailangan, ang ₱330 na presyo kasama ang delivery sa PSA Serbilis, tagal ng delivery at iba pang paraan, mula sa PSA.',
    intro:
      'Kailangan ang PSA birth certificate sa passport, National ID, paaralan, trabaho at maraming benepisyo. Narito kung sino ang puwedeng mag-request, anong detalye ang ihahanda at paano ito i-order online o sa PSA outlet, mula sa Philippine Statistics Authority at sa online channel nitong PSA Serbilis.',
    sections: [
      {
        heading: 'Sino ang puwedeng mag-request',
        text: 'Kumpidensyal ang birth record sa ilalim ng Article 7 ng Child and Youth Welfare Code. Ibinibigay lang ng PSA ang kopya sa:',
        points: [
          'Ang taong nakapangalan sa certificate, o ang taong pinahintulutan niya.',
          'Ang asawa, magulang, direktang inapo (gaya ng anak), o guardian o institusyon kung menor de edad.',
          'Korte o opisyal ng gobyerno, kapag kailangan sa opisyal na proseso.',
          'Ang pinakamalapit na kamag-anak, kung pumanaw na ang tao.',
        ],
        note: 'Ang paglabag dito ay puwedeng parusahan ng hindi bababa sa 2 buwang pagkakulong, multang hanggang ₱500, o pareho. Ayon sa PSA Serbilis, para sa sarili at sa eligible na immediate family (anak, magulang at asawa) ang online order, at bine-verify nito ang nagre-request gamit ang National ID facial verification.',
      },
      {
        heading: 'Mga detalyeng ihahanda',
        points: [
          'Buong pangalan ng tao (first, middle, last).',
          'Buong pangalan ng ama, at buong pangalan noong dalaga ng ina.',
          'Petsa ng kapanganakan, at lugar ng kapanganakan (lungsod o bayan, at probinsya).',
          'Kung late registered, at kung oo, ang taon ng pagkakarehistro.',
          'Ang buong pangalan at address mo, at ang relasyon mo sa tao.',
          'Ilang kopya at ang layunin (halimbawa, passport o trabaho).',
        ],
      },
      {
        heading: 'Mag-order online sa PSA Serbilis',
        steps: [
          'Pumunta sa psaserbilis.com.ph at piliin ang “Birth Certificate”.',
          'Sagutan ang request at piliin kung paano mo ito gustong matanggap.',
          'Magbayad online (credit, debit o prepaid card, e-wallet, o online banking ng BDO at UnionBank) o over the counter sa BDO, UnionBank, Bayad, Maya, ECPay at iba pang partner.',
          'Subaybayan ang request sa SMS at email. Kukumpirmahin ng courier ang pagkakakilanlan mo bago iabot ang dokumento.',
        ],
        note: 'Nakalista rin sa website ng PSA ang PSA Helpline bilang opisyal na online channel.',
      },
      {
        heading: 'Presyo online kada kopya (birth certificate)',
        points: [
          'Delivery kahit saan sa Pilipinas: ₱330.',
          'Pick-up sa LBC branch: ₱330.',
          'Viewable online: ₱130.',
          'E-copy na ipapadala sa ahensya ng gobyerno: ₱300.',
          'International delivery: US$6, dagdag ang delivery fee ng DHL Express na babayaran sa DHL.',
          'Makakatipid ng ₱50 sa 2 kopya ng parehong certificate, at ₱100 sa 3 kopya.',
        ],
        note: 'Para sa delivery sa Pilipinas, kasama na sa presyo ang processing, delivery at buwis.',
      },
      {
        heading: 'Gaano katagal ang delivery',
        points: [
          '3 hanggang 4 na working days sa Metro Manila at mga kalapit na probinsya.',
          '6 hanggang 8 na working days sa ibang probinsya.',
        ],
      },
      {
        heading: 'Walk-in sa PSA outlet',
        text: 'Puwede ring mag-request nang personal sa PSA Civil Registry System (CRS) outlet. Hanapin ang pinakamalapit sa directory ng CRS outlets ng PSA, at tingnan ang appointment system sa website ng PSA bago pumunta.',
        note: 'Nakalista ang walk-in fee sa Citizen’s Charter ng PSA. Itanong sa outlet o tingnan ang psa.gov.ph para sa kasalukuyang halaga.',
      },
    ],
  },
};
