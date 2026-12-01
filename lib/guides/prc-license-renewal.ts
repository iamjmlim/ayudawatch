import type { Guide } from './types';

// Sources (read 2026-12-02): PRC "Guidelines for Renewal of PIC" page, PRC online services FAQ, PRC home page
// (CPD undertaking notice, NCR office move, fixer warning), and the LERIS Online Step-by-Step Manual v8 (PDF).
// The renewal fee and validity are not on the pages we could read, so none are given.
export const prcLicenseRenewalGuide: Guide = {
  slug: 'prc-license-renewal',
  category: 'dokumento',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'PRC: Guidelines for renewal of the Professional Identification Card', url: 'https://www.prc.gov.ph/renewal-professional-id-card' },
    { name: 'PRC: FAQs on online services', url: 'https://www.prc.gov.ph/frequently-asked-questions-prc-online-services' },
    { name: 'PRC: LERIS online step-by-step manual', url: 'https://www.prc.gov.ph/sites/default/files/LERIS-Online-Step-by-Step-Procedure-v8.pdf' },
    { name: 'Professional Regulation Commission', url: 'https://www.prc.gov.ph/' },
  ],
  en: {
    title: 'How to renew your PRC license (Professional ID) online, plus CPD rules for 2026',
    description:
      'Step by step: renew your PRC Professional Identification Card online through LERIS, the photo rules, CPD units and the undertaking option extended to December 31, 2026, pick-up or delivery, and who needs a certificate of good standing.',
    intro:
      'Professionals renew their PRC Professional Identification Card (PIC) online through the PRC’s Licensure Examination and Registration Information System (LERIS). Here is how, from the PRC website and its online manual.',
    sections: [
      {
        heading: 'What you need',
        points: [
          'An email address and a mobile number.',
          'Your personal details, including your date of graduation.',
          'An ID photo in .jpg format: 2x2, plain white background, taken within the last 6 months, wearing decent attire with a collar.',
          'A valid ID card.',
        ],
      },
      {
        heading: 'How to renew online',
        steps: [
          'Go to online.prc.gov.ph and create an account, or log in if you have one. Enter your details exactly as printed on your Professional ID.',
          'Select the transaction, choose the Renewal tab, pick your profession and enter your license number.',
          'Choose whether to have your ID shipped. For pick-up, choose your preferred PRC regional office.',
          'Choose a payment option and pay. PRC also accepts GCash.',
        ],
        note: 'PRC says appointment slots are free. Pay only through the payment channels listed on the PRC website.',
      },
      {
        heading: 'CPD units',
        points: [
          'Each profession has its own required number of Continuing Professional Development (CPD) units. PRC publishes the matrix on its renewal page.',
          'Present your CPD certificates when you claim your ID.',
          'If you lack units, you may still renew by signing an undertaking to complete them in the next compliance period. PRC has extended this option until December 31, 2026. It does not waive the units; you must complete them by the next renewal.',
        ],
      },
      {
        heading: 'Certificate of good standing',
        text: 'Some professions must also submit an updated certificate of good standing from their accredited professional organization, such as aeronautical engineers, agriculturists, architects, customs brokers, geodetic engineers, interior designers, librarians, psychologists and psychometricians, real estate professionals and respiratory therapists. The full list is on the PRC renewal page.',
      },
      {
        heading: 'Good to know',
        points: [
          'A representative can file and claim for you with a special power of attorney and valid IDs of both of you.',
          'Since October 2025, PRC-NCR transactions are at Eton Centris in Quezon City, and the old Sampaloc, Manila office no longer accepts public transactions.',
          'Follow PRC’s official Facebook page. PRC says the “PRC Updates” page is not official.',
        ],
      },
    ],
  },
  fil: {
    title: 'Paano mag-renew ng PRC license (Professional ID) online, at mga patakaran sa CPD sa 2026',
    description:
      'Hakbang-hakbang: i-renew ang PRC Professional Identification Card online sa LERIS, ang patakaran sa litrato, CPD units at ang undertaking na pinahaba hanggang Disyembre 31, 2026, pick-up o delivery, at sino ang kailangan ng certificate of good standing.',
    intro:
      'Nire-renew ng mga propesyonal ang PRC Professional Identification Card (PIC) online sa Licensure Examination and Registration Information System (LERIS) ng PRC. Narito kung paano, mula sa website ng PRC at sa online manual nito.',
    sections: [
      {
        heading: 'Ang kailangan mo',
        points: [
          'Email address at mobile number.',
          'Ang personal na detalye mo, kasama ang petsa ng pagtatapos.',
          'ID photo na .jpg: 2x2, puting background, kuha sa loob ng huling 6 na buwan, nakasuot ng disenteng damit na may kuwelyo.',
          'Valid ID card.',
        ],
      },
      {
        heading: 'Paano mag-renew online',
        steps: [
          'Pumunta sa online.prc.gov.ph at gumawa ng account, o mag-log in kung mayroon ka na. Ilagay ang detalye mo nang eksakto gaya ng nakalimbag sa Professional ID.',
          'Piliin ang transaction, ang Renewal tab, ang propesyon mo at ilagay ang license number.',
          'Piliin kung ipapadala ang ID. Kung pick-up, piliin ang gustong PRC regional office.',
          'Pumili ng paraan ng pagbabayad at magbayad. Tumatanggap din ang PRC ng GCash.',
        ],
        note: 'Ayon sa PRC, libre ang appointment slot. Magbayad lang sa mga payment channel na nakalista sa website ng PRC.',
      },
      {
        heading: 'CPD units',
        points: [
          'May sariling bilang ng kailangang Continuing Professional Development (CPD) units ang bawat propesyon. Nakalathala ang matrix sa renewal page ng PRC.',
          'Ipakita ang CPD certificates mo pagkuha ng ID.',
          'Kung kulang ang units, puwede ka pa ring mag-renew sa pagpirma ng undertaking na kukumpletuhin ito sa susunod na compliance period. Pinahaba ng PRC ang opsyong ito hanggang Disyembre 31, 2026. Hindi nito tinatanggal ang units; dapat mo itong kumpletuhin bago ang susunod na renewal.',
        ],
      },
      {
        heading: 'Certificate of good standing',
        text: 'May ilang propesyong kailangan ding magsumite ng updated na certificate of good standing mula sa kanilang accredited professional organization, gaya ng aeronautical engineer, agriculturist, architect, customs broker, geodetic engineer, interior designer, librarian, psychologist at psychometrician, real estate professional at respiratory therapist. Nasa renewal page ng PRC ang buong listahan.',
      },
      {
        heading: 'Dapat mong malaman',
        points: [
          'Puwedeng mag-file at kumuha ang representative para sa iyo gamit ang special power of attorney at valid ID ninyong dalawa.',
          'Mula Oktubre 2025, sa Eton Centris sa Quezon City na ang transaksyon sa PRC-NCR, at hindi na tumatanggap ng pampublikong transaksyon ang lumang opisina sa Sampaloc, Manila.',
          'Sundan ang opisyal na Facebook page ng PRC. Ayon sa PRC, hindi opisyal ang page na “PRC Updates”.',
        ],
      },
    ],
  },
};
