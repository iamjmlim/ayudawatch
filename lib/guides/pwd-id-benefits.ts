import type { Guide } from './types';

// Sources (read 2026-12-02): R.A. 10754 on the Official Gazette (amending Sections 32 and 33 of R.A. 7277),
// and the NCDA home page and NCDA Administrative Order No. 001, s. 2026 (unified PWD ID).
// The documents and fee for the PWD ID are not on any official page we could read, so none are given.
export const pwdIdBenefitsGuide: Guide = {
  slug: 'pwd-id-benefits',
  category: 'ayuda',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'Official Gazette: Republic Act No. 10754', url: 'https://www.officialgazette.gov.ph/2016/03/23/republic-act-no-10754/' },
    {
      name: 'NCDA: Unified PWD ID system (Administrative Order No. 001, s. 2026)',
      url: 'https://ncda.gov.ph/2026/09/09/institutionalization-and-implementation-of-a-unified-persons-with-disabilities-identification-system-administrative-order-no-001-series-of-2026/',
    },
    { name: 'National Council on Disability Affairs (NCDA)', url: 'https://www.ncda.gov.ph/' },
  ],
  en: {
    title: 'PWD ID: where to apply, the 20% discount and other benefits for persons with disability',
    description:
      'Where to get a PWD ID, how long it is valid, and what it gets you under R.A. 10754: the 20% discount and VAT exemption on medicines, fares, food and more, express lanes, education help and the tax dependent rule.',
    intro:
      'The PWD ID lets persons with disability who are Filipino citizens claim the discounts and privileges in the Magna Carta for Persons with Disability, as expanded by R.A. 10754. Here is how it works, from the law and the National Council on Disability Affairs (NCDA).',
    sections: [
      {
        heading: 'Where to apply',
        text: 'Your city or municipality issues the PWD ID. Go to its Persons with Disability Affairs Office (PDAO) or the City/Municipal Social Welfare and Development Office (C/MSWDO) where you live.',
        points: [
          'For a disability that can be seen, the PDAO can issue the disability certificate.',
          'If your disability needs to be checked by a health worker, the LGU refers you to the nearest local health unit.',
        ],
        note: 'Ask your PDAO or social welfare office for their list of requirements. NCDA has a video guide on its website.',
      },
      {
        heading: 'How long the ID is valid',
        points: [
          'Permanent disability: valid for life, though your details may need updating.',
          'Disability that cannot be seen (such as psychosocial or learning disability): revalidated every 5 years.',
          'Temporary disability: the ID shows a renewal date.',
        ],
        note: 'In 2026 the NCDA and DSWD began rolling out a unified PWD ID with a QR code, made by LGUs under one national system.',
      },
      {
        heading: '20% discount and no VAT',
        text: 'For goods and services for your own use:',
        points: [
          'Medicines in all drugstores.',
          'Hotels and similar lodging, restaurants and recreation centers.',
          'Admission to theaters, cinemas, concert halls, circuses, carnivals and similar places.',
          'Medical and dental services, diagnostic and laboratory fees (such as x-rays, CT scans and blood tests), and doctors’ fees in government and private hospitals and medical facilities.',
          'Domestic air and sea travel.',
          'Fares on buses, jeepneys, taxis, AUVs, shuttles, LRT, MRT and PNR.',
          'Funeral and burial services when a PWD dies: casket or urn, embalming, hospital morgue and transport of the body. The person who pays claims it with the death certificate.',
        ],
        note: 'You cannot combine it with a bigger discount from the store or another discount program.',
      },
      {
        heading: 'What you can show to claim it',
        points: [
          'The PWD ID from your city or municipal mayor or barangay captain.',
          'Your passport.',
          'A transportation discount fare ID from the national council on disability.',
        ],
      },
      {
        heading: 'Other benefits',
        points: [
          'Express lanes in all commercial and government establishments, or priority where there is no express lane.',
          'Educational assistance: scholarships, grants and subsidies for primary up to post-tertiary and vocational studies, in public and private schools, if you meet the admission requirements.',
          'Special discounts on basic commodities under DTI and DA guidelines, where the government grants them.',
          'A taxpayer caring for a PWD relative (within the fourth degree) who is not working and depends on them can count the PWD as a dependent, regardless of age.',
        ],
      },
    ],
  },
  fil: {
    title: 'PWD ID: saan mag-a-apply, ang 20% discount at iba pang benepisyo ng may kapansanan',
    description:
      'Saan kukuha ng PWD ID, gaano katagal ito valid, at ano ang makukuha mo ayon sa R.A. 10754: ang 20% discount at VAT exemption sa gamot, pamasahe, pagkain at iba pa, express lane, tulong sa pag-aaral at ang tax dependent rule.',
    intro:
      'Sa PWD ID, makukuha ng mga Pilipinong may kapansanan ang mga discount at pribilehiyo sa Magna Carta for Persons with Disability, na pinalawak ng R.A. 10754. Narito kung paano ito gumagana, mula sa batas at sa National Council on Disability Affairs (NCDA).',
    sections: [
      {
        heading: 'Saan mag-a-apply',
        text: 'Ang lungsod o bayan ninyo ang nag-iisyu ng PWD ID. Pumunta sa Persons with Disability Affairs Office (PDAO) o sa City/Municipal Social Welfare and Development Office (C/MSWDO) kung saan ka nakatira.',
        points: [
          'Para sa kapansanang nakikita, puwedeng ang PDAO na ang mag-isyu ng disability certificate.',
          'Kung kailangang suriin ng health worker ang kapansanan mo, ire-refer ka ng LGU sa pinakamalapit na local health unit.',
        ],
        note: 'Itanong sa PDAO o social welfare office ang listahan nila ng requirements. May video guide ang NCDA sa website nila.',
      },
      {
        heading: 'Gaano katagal valid ang ID',
        points: [
          'Permanenteng kapansanan: valid habambuhay, pero baka kailangang i-update ang detalye mo.',
          'Kapansanang hindi nakikita (gaya ng psychosocial o learning disability): nire-revalidate kada 5 taon.',
          'Pansamantalang kapansanan: may petsa ng renewal ang ID.',
        ],
        note: 'Noong 2026, sinimulan ng NCDA at DSWD ang unified PWD ID na may QR code, gawa ng mga LGU sa ilalim ng iisang pambansang sistema.',
      },
      {
        heading: '20% discount at walang VAT',
        text: 'Para sa mga produkto at serbisyong para sa sarili mong gamit:',
        points: [
          'Gamot sa lahat ng botika.',
          'Hotel at katulad na tuluyan, restawran at recreation center.',
          'Bayad sa pagpasok sa teatro, sinehan, concert hall, sirko, karnabal at katulad na lugar.',
          'Medical at dental na serbisyo, diagnostic at laboratory fee (gaya ng x-ray, CT scan at blood test), at bayad sa doktor sa ospital at pasilidad ng gobyerno at pribado.',
          'Domestic na eroplano at barko.',
          'Pamasahe sa bus, jeep, taxi, AUV, shuttle, LRT, MRT at PNR.',
          'Serbisyo sa burol at libing kapag pumanaw ang PWD: kabaong o urn, embalsamo, morgue ng ospital at paghatid ng labi. Ang nagbayad ang magke-claim gamit ang death certificate.',
        ],
        note: 'Hindi ito puwedeng isabay sa mas malaking discount ng tindahan o sa ibang discount program.',
      },
      {
        heading: 'Ano ang puwedeng ipakita para makuha ito',
        points: [
          'Ang PWD ID mula sa mayor ng lungsod o bayan o sa barangay captain.',
          'Ang passport mo.',
          'Transportation discount fare ID mula sa pambansang konseho para sa may kapansanan.',
        ],
      },
      {
        heading: 'Iba pang benepisyo',
        points: [
          'Express lane sa lahat ng commercial at government establishment, o priority kung walang express lane.',
          'Tulong sa pag-aaral: scholarship, grant at subsidy mula elementarya hanggang post-tertiary at vocational, sa pampubliko at pribadong paaralan, kung pasado sa admission requirements.',
          'Espesyal na discount sa pangunahing bilihin ayon sa alituntunin ng DTI at DA, kung ibibigay ng gobyerno.',
          'Ang taxpayer na nag-aalaga ng kamag-anak na PWD (hanggang ikaapat na antas) na walang trabaho at umaasa sa kanila ay puwedeng ituring ang PWD bilang dependent, anuman ang edad.',
        ],
      },
    ],
  },
};
