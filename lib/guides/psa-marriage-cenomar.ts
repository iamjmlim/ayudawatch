import type { Guide } from './types';

// Sources (read 2026-12-02): PSA Serbilis home page (fees per copy, delivery times, who may request) and
// payment options page. Walk-in CRS outlet fees and ID rules were not on the pages we could read.
export const psaMarriageCenomarGuide: Guide = {
  slug: 'psa-marriage-cenomar',
  category: 'dokumento',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'PSA Serbilis: fees, delivery and requests', url: 'https://psaserbilis.com.ph/' },
    { name: 'PSA Serbilis: payment options', url: 'https://psaserbilis.com.ph/payment-options/' },
  ],
  en: {
    title: 'PSA marriage certificate and CENOMAR online: fees, delivery time and how to pay',
    description:
      'How to request a PSA marriage certificate (₱330) or a CENOMAR (₱430) online through PSA Serbilis, who can request, the cheaper viewable-online copies, delivery times and payment options.',
    intro:
      'You can order a PSA marriage certificate or a Certificate of No Marriage Record (CENOMAR) online through PSA Serbilis and have it delivered. Here are the fees and steps, from the PSA Serbilis website.',
    sections: [
      {
        heading: 'Fees per copy',
        points: [
          'Marriage certificate: ₱330 delivered anywhere in the Philippines or picked up at an LBC branch; ₱130 viewable online; US$6.00 delivered abroad; ₱300 as an e-copy sent to a government agency.',
          'CENOMAR: ₱430 delivered or picked up at LBC; ₱185 viewable online; US$7.80 delivered abroad; ₱330 as an e-copy sent to a government agency.',
          'Ordering more copies of the same certificate saves ₱50 for 2 copies and ₱100 for 3.',
        ],
        note: 'For deliveries in the Philippines, the fee already includes processing, delivery and government taxes.',
      },
      {
        heading: 'Who can request',
        text: 'Only immediate family members and their authorized representatives can request certificates. PSA Serbilis uses National ID facial verification, and the courier checks the recipient’s identity at the door.',
      },
      {
        heading: 'Delivery time',
        points: ['3 to 4 working days for Metro Manila and nearby provinces.', '6 to 8 working days for other provinces.'],
      },
      {
        heading: 'How to pay',
        points: [
          'Online: credit or debit card (Visa, Mastercard, American Express, JCB, Diners Club), GCash, GrabPay, ShopeePay, or BDO and UnionBank online banking.',
          'Over the counter: BDO, UnionBank, Bayad Center or the Bayad app, Maya, and ECPay outlets such as 7-Eleven.',
        ],
        note: 'After you finish the online application, you get a reference number to pay with.',
      },
      {
        heading: 'Changing your name after marriage',
        text: 'Agencies ask for the PSA marriage certificate when you update your surname. For example, Pag-IBIG asks for a photocopy of it with the Member’s Change of Information Form and a valid ID.',
      },
    ],
  },
  fil: {
    title: 'PSA marriage certificate at CENOMAR online: bayad, tagal ng delivery at paano magbayad',
    description:
      'Paano mag-request ng PSA marriage certificate (₱330) o CENOMAR (₱430) online sa PSA Serbilis, sino ang puwedeng mag-request, ang mas murang viewable-online na kopya, tagal ng delivery at mga paraan ng pagbabayad.',
    intro:
      'Puwede kang mag-order ng PSA marriage certificate o Certificate of No Marriage Record (CENOMAR) online sa PSA Serbilis at ipa-deliver ito. Narito ang bayad at mga hakbang, mula sa website ng PSA Serbilis.',
    sections: [
      {
        heading: 'Bayad kada kopya',
        points: [
          'Marriage certificate: ₱330 kung ide-deliver kahit saan sa Pilipinas o kukunin sa LBC branch; ₱130 kung viewable online; US$6.00 kung ide-deliver sa abroad; ₱300 kung e-copy na ipapadala sa ahensya ng gobyerno.',
          'CENOMAR: ₱430 kung ide-deliver o kukunin sa LBC; ₱185 kung viewable online; US$7.80 kung sa abroad; ₱330 kung e-copy na ipapadala sa ahensya ng gobyerno.',
          'Makakatipid ng ₱50 sa 2 kopya at ₱100 sa 3 kopya ng parehong certificate.',
        ],
        note: 'Sa delivery sa loob ng Pilipinas, kasama na sa bayad ang processing, delivery at buwis ng gobyerno.',
      },
      {
        heading: 'Sino ang puwedeng mag-request',
        text: 'Ang malalapit na kapamilya at ang kanilang awtorisadong representative lang ang puwedeng mag-request. Gumagamit ang PSA Serbilis ng facial verification ng National ID, at sinusuri ng courier ang pagkakakilanlan ng tatanggap sa pinto.',
      },
      {
        heading: 'Tagal ng delivery',
        points: ['3 hanggang 4 na working days sa Metro Manila at kalapit na probinsya.', '6 hanggang 8 working days sa ibang probinsya.'],
      },
      {
        heading: 'Paano magbayad',
        points: [
          'Online: credit o debit card (Visa, Mastercard, American Express, JCB, Diners Club), GCash, GrabPay, ShopeePay, o online banking ng BDO at UnionBank.',
          'Over the counter: BDO, UnionBank, Bayad Center o Bayad app, Maya, at mga ECPay outlet gaya ng 7-Eleven.',
        ],
        note: 'Pagkatapos ng online application, bibigyan ka ng reference number na gagamitin sa pagbabayad.',
      },
      {
        heading: 'Pagpapalit ng apelyido pagkatapos ikasal',
        text: 'Hinihingi ng mga ahensya ang PSA marriage certificate kapag ina-update ang apelyido. Halimbawa, hinihingi ng Pag-IBIG ang photocopy nito kasama ang Member’s Change of Information Form at valid ID.',
      },
    ],
  },
};
