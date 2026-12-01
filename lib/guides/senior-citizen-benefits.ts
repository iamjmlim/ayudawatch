import type { Guide } from './types';

// Sources (read 2026-12-02): NCSC post quoting R.A. 9994 Sections 4 and 5 as amended by R.A. 11916,
// the NCSC FAQ and Expanded Centenarians Act pages, and the DSWD Social Pension page.
// The OSCA ID requirements and fee are not on any official page we could read, so none are given.
export const seniorCitizenBenefitsGuide: Guide = {
  slug: 'senior-citizen-benefits',
  category: 'ayuda',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'NCSC: Rights and privileges of senior citizens (R.A. 9994 as amended)', url: 'https://www.ncsc.gov.ph/post/what-are-the-rights-and-privileges-of-senior-citizens' },
    { name: 'NCSC: Expanded Centenarians Act cash gift', url: 'https://www.ncsc.gov.ph/eca' },
    { name: 'DSWD: Social Pension', url: 'https://www.dswd.gov.ph/social-pension/' },
  ],
  en: {
    title: 'Senior citizen benefits: 20% discount, OSCA ID, social pension and cash gifts at 80 to 100',
    description:
      'What Filipino senior citizens get under the law: the 20% discount and VAT exemption, utility discounts, free services in government hospitals, the ₱1,000 social pension, and the ₱10,000 to ₱100,000 cash gifts at 80, 85, 90, 95 and 100.',
    intro:
      'A senior citizen is any resident citizen of the Philippines who is at least 60 years old. Here is what the Expanded Senior Citizens Act (R.A. 9994, as amended) and the Expanded Centenarians Act give you, from the National Commission of Senior Citizens (NCSC) and the DSWD.',
    sections: [
      {
        heading: 'How to prove you are a senior citizen',
        points: [
          'The senior citizen ID from the Office of the Senior Citizen Affairs (OSCA) of the city or municipality where you live. It is honored nationwide.',
          'Your passport.',
          'Other documents that show you are a Filipino citizen aged 60 or older.',
        ],
        note: 'To get an OSCA ID, go to the OSCA in your city or municipal hall and ask what they need.',
      },
      {
        heading: '20% discount and no VAT',
        text: 'The discount is for goods and services for your own use. It covers:',
        points: [
          'Medicines, including flu and pneumonia vaccines, and essential medical supplies and equipment set by the DOH.',
          'Doctors’ professional fees, and medical and dental services, diagnostic and laboratory fees in private hospitals, clinics and home health care.',
          'Fares on buses, jeepneys, taxis, AUVs, shuttles, LRT, MRT and PNR.',
          'Domestic flights and sea travel.',
          'Hotels and similar lodging, restaurants and recreation centers.',
          'Admission to theaters, cinemas, concert halls, circuses and other leisure places.',
          'Funeral and burial services when a senior citizen dies.',
        ],
        note: 'If a product is already on promo, you get whichever discount is higher, not both.',
      },
      {
        heading: 'Other benefits under the law',
        points: [
          'At least 5% off your monthly electricity and water bills, if the meter is in your name and you use no more than 100 kWh of electricity and 30 cubic meters of water a month. One discount per household.',
          'Free medical and dental services, diagnostic and laboratory fees in all government facilities.',
          'Free flu and pneumonia vaccines from the DOH for indigent senior citizens.',
          'Express lanes in all commercial and government establishments, or priority where there is no express lane.',
          'No income tax for senior citizens who are minimum wage earners.',
          'PhilHealth coverage for all indigent senior citizens.',
          'Educational assistance and free training fees for socioeconomic programs.',
          'A death benefit of at least ₱2,000 for the nearest surviving relative.',
        ],
      },
      {
        heading: 'Social pension: ₱1,000 a month',
        text: 'The DSWD Social Pension gives ₱1,000 a month to indigent senior citizens. Indigent means frail, sickly or with a disability, and without a pension, permanent income or support from relatives for basic needs.',
      },
      {
        heading: 'Cash gifts at 80, 85, 90, 95 and 100',
        text: 'Under the Expanded Centenarians Act (R.A. 11982), every Filipino gets ₱10,000 at ages 80, 85, 90 and 95, and ₱100,000 plus a letter from the President at age 100. You have one year from reaching the age to claim it.',
        steps: [
          'Get the Grantee Claim Form from your OSCA, your local social welfare office (LSWDO) or the NCSC website.',
          'Attach a PSA birth certificate (original or certified true copy) or a photocopy of your National ID. Without a primary ID, attach two secondary IDs. Add a full-body photo on A4 paper.',
          'Choose how to receive it: bank account, LandBank, verified GCash or the nearest Palawan Pawnshop.',
          'Submit everything to your OSCA or LSWDO. Wait for the NCSC regional office and OSCA to tell you the result and payout schedule.',
        ],
        note: 'The NCSC says no one may collect fees or deduct anything from the cash gift. You must receive the full amount.',
      },
    ],
  },
  fil: {
    title: 'Mga benepisyo ng senior citizen: 20% discount, OSCA ID, social pension at cash gift sa 80 hanggang 100',
    description:
      'Ano ang makukuha ng mga senior citizen ayon sa batas: ang 20% discount at VAT exemption, discount sa kuryente at tubig, libreng serbisyo sa ospital ng gobyerno, ang ₱1,000 na social pension, at ang ₱10,000 hanggang ₱100,000 na cash gift sa edad 80, 85, 90, 95 at 100.',
    intro:
      'Ang senior citizen ay sinumang Pilipinong naninirahan sa Pilipinas na 60 taong gulang pataas. Narito ang ibinibigay ng Expanded Senior Citizens Act (R.A. 9994, na inamyendahan) at ng Expanded Centenarians Act, mula sa National Commission of Senior Citizens (NCSC) at DSWD.',
    sections: [
      {
        heading: 'Paano patunayang senior citizen ka',
        points: [
          'Ang senior citizen ID mula sa Office of the Senior Citizen Affairs (OSCA) ng lungsod o bayan kung saan ka nakatira. Kinikilala ito sa buong bansa.',
          'Ang passport mo.',
          'Iba pang dokumentong nagpapakitang Pilipino ka at 60 taong gulang pataas.',
        ],
        note: 'Para kumuha ng OSCA ID, pumunta sa OSCA sa city o municipal hall ninyo at itanong ang mga kailangan.',
      },
      {
        heading: '20% discount at walang VAT',
        text: 'Para sa mga produkto at serbisyong para sa sarili mong gamit ang discount. Sakop nito ang:',
        points: [
          'Gamot, kasama ang bakuna sa trangkaso at pulmonya, at mahahalagang medical supply at kagamitang itinakda ng DOH.',
          'Professional fee ng doktor, at medical at dental na serbisyo, diagnostic at laboratory fee sa pribadong ospital, klinika at home health care.',
          'Pamasahe sa bus, jeep, taxi, AUV, shuttle, LRT, MRT at PNR.',
          'Domestic na eroplano at barko.',
          'Hotel at katulad na tuluyan, restawran at recreation center.',
          'Bayad sa pagpasok sa teatro, sinehan, concert hall, sirko at iba pang libangan.',
          'Serbisyo sa burol at libing kapag pumanaw ang senior citizen.',
        ],
        note: 'Kung naka-promo na ang produkto, kung alin ang mas malaking discount ang makukuha mo, hindi pareho.',
      },
      {
        heading: 'Iba pang benepisyo ayon sa batas',
        points: [
          'Hindi bababa sa 5% discount sa buwanang kuryente at tubig, kung nakapangalan sa iyo ang metro at hindi lalampas sa 100 kWh ng kuryente at 30 cubic meters ng tubig kada buwan ang gamit. Isang discount kada bahay.',
          'Libreng medical at dental na serbisyo, diagnostic at laboratory fee sa lahat ng pasilidad ng gobyerno.',
          'Libreng bakuna sa trangkaso at pulmonya mula sa DOH para sa mga indigent na senior citizen.',
          'Express lane sa lahat ng commercial at government establishment, o priority kung walang express lane.',
          'Walang income tax para sa senior citizen na minimum wage earner.',
          'PhilHealth coverage para sa lahat ng indigent na senior citizen.',
          'Tulong sa pag-aaral at libreng training fee sa mga socioeconomic program.',
          'Death benefit na hindi bababa sa ₱2,000 para sa pinakamalapit na kamag-anak.',
        ],
      },
      {
        heading: 'Social pension: ₱1,000 kada buwan',
        text: 'Ang Social Pension ng DSWD ay nagbibigay ng ₱1,000 kada buwan sa mga indigent na senior citizen. Ang ibig sabihin ng indigent ay mahina, masakitin o may kapansanan, at walang pension, permanenteng kita o suporta mula sa kamag-anak para sa pangunahing pangangailangan.',
      },
      {
        heading: 'Cash gift sa edad 80, 85, 90, 95 at 100',
        text: 'Sa ilalim ng Expanded Centenarians Act (R.A. 11982), bawat Pilipino ay makakatanggap ng ₱10,000 sa edad 80, 85, 90 at 95, at ₱100,000 kasama ang liham mula sa Pangulo sa edad 100. May isang taon mula sa pag-abot ng edad para i-claim ito.',
        steps: [
          'Kunin ang Grantee Claim Form sa OSCA, sa local social welfare office (LSWDO) o sa website ng NCSC.',
          'Ilakip ang PSA birth certificate (orihinal o certified true copy) o photocopy ng National ID. Kung walang primary ID, dalawang secondary ID. Magdagdag ng full-body na litrato sa A4 na papel.',
          'Piliin kung paano tatanggapin: bank account, LandBank, verified na GCash o pinakamalapit na Palawan Pawnshop.',
          'Isumite lahat sa OSCA o LSWDO. Hintayin ang abiso ng NCSC regional office at OSCA sa resulta at iskedyul ng payout.',
        ],
        note: 'Ayon sa NCSC, bawal maningil o magbawas sa cash gift. Dapat buo ang matanggap mo.',
      },
    ],
  },
};
