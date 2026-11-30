import type { Guide } from './types';

// Sources (read 2026-12-01): DSWD Crisis Intervention Program FAQs (AICS and AKAP), the AICS program page,
// and the DSWD Social Pension page. Every condition, document and frequency below is on those pages.
// DSWD says the amount of assistance depends on the social worker's assessment, so no amounts are given for AICS.
export const dswdAicsGuide: Guide = {
  slug: 'dswd-aics',
  category: 'ayuda',
  checkedOn: '2026-12-01',
  sources: [
    { name: 'DSWD Crisis Intervention Program: FAQs on AICS and AKAP', url: 'https://crisis-intervention.dswd.gov.ph/about-us/faqs/' },
    { name: 'DSWD: AICS program', url: 'https://aics.dswd.gov.ph/aics-program/' },
    { name: 'DSWD: Social Pension', url: 'https://www.dswd.gov.ph/social-pension/' },
  ],
  en: {
    title: 'DSWD AICS: financial help for medical, burial and other emergencies, and how to apply',
    description:
      'Who can get Assistance to Individuals in Crisis Situation (AICS) from the DSWD, the documents for medical, funeral, transportation, food and cash relief help, how often you can ask, plus AKAP and the ₱1,000 social pension.',
    intro:
      'AICS (Assistance to Individuals in Crisis Situation) is DSWD help for people and families going through a crisis, such as a hospital bill, a death in the family or a disaster. Here is how it works, from the DSWD’s own FAQs.',
    sections: [
      {
        heading: 'What help you can get',
        points: [
          'Financial assistance: medical, funeral, food, cash relief and transportation.',
          'Material assistance.',
          'Psychosocial support.',
          'Referral to other services.',
        ],
        note: 'The DSWD says the amount depends on your need and on the assessment and recommendation of its social worker.',
      },
      {
        heading: 'Where to apply',
        text: 'Go to the nearest DSWD Field Office in your region. There are also Social Welfare and Development (SWAD) offices and satellite offices in each region. The DSWD lists these at dswd.gov.ph and on its Facebook page, facebook.com/dswdserves.',
      },
      {
        heading: 'Documents for medical assistance',
        points: [
          'A valid ID of the person processing the request: not expired, with photo, correctly spelled full name and signature.',
          'One of: medical certificate or clinical abstract, discharge summary, certificate of confinement, Alagang Tagubilin form, or a referral letter from a Malasakit Center.',
          'For a hospital bill: the temporary or final bill or statement of account, and a certificate of balance or promissory note if there is still a balance.',
          'For medicines, implants or assistive devices: the prescription or treatment protocol, or a price quotation.',
          'For laboratory procedures: the laboratory request or doctor’s order, and an official price quotation.',
        ],
      },
      {
        heading: 'Documents for funeral assistance',
        points: [
          'A valid ID (not expired, with photo, full name and signature).',
          'Death certificate, or a certification from the hospital or doctor (or an Imam or tribal chieftain).',
          'Funeral contract or statement of account from the funeral parlor.',
          'Transfer and quarantine permit, if the body will be brought to the province.',
          'Promissory note or certificate of balance, if there is still a balance with the funeral parlor.',
        ],
      },
      {
        heading: 'Other kinds of help',
        points: [
          'Transportation assistance: a valid ID and a document for your situation, such as a police blotter (for scam or theft victims), a death certificate, or a medical certificate that you are fit to travel.',
          'Food assistance: a valid ID and a certification from your local social welfare office (LSWDO) that you are in crisis or affected by a food security emergency.',
          'Cash relief assistance: a valid ID and a document such as a police or barangay report, a BFP fire certification, an OWWA or DMW repatriation certification, or a declaration of a state of calamity.',
        ],
        note: 'Documents must be originals or certified true copies. For assistance of ₱10,000 or more, a social case study report from a social worker is required.',
      },
      {
        heading: 'How often you can ask',
        points: [
          'Medicines, laboratory procedures and special treatment (such as chemotherapy or dialysis): once every 3 months.',
          'Hospital bill: once per confinement.',
          'Burial: once for each family member who died.',
          'Transportation, cash relief and material assistance: once, based on the need.',
        ],
      },
      {
        heading: 'AKAP: help for minimum wage earners and below',
        text: 'AKAP (Ayuda para sa Kapos ang Kita Program) gives financial help to formal or informal workers who earn the regional minimum wage or less and are affected by rising prices. It can cover rice, medical and funeral assistance.',
        points: [
          'Any valid government ID for the first request. The DSWD requires the National ID from the second request on.',
          'Proof of income issued within the last 3 months, such as an employment contract, a certificate of employment with compensation, an employer certification, a barangay small business permit, or an affidavit of self-generated income.',
        ],
      },
      {
        heading: 'Social pension for senior citizens',
        text: 'The DSWD Social Pension gives ₱1,000 a month to indigent senior citizens, under R.A. 9994 as amended by R.A. 11916.',
      },
    ],
  },
  fil: {
    title: 'DSWD AICS: tulong pinansyal sa ospital, libing at iba pang krisis, at paano mag-apply',
    description:
      'Sino ang puwedeng makatanggap ng Assistance to Individuals in Crisis Situation (AICS) mula sa DSWD, ang mga dokumento para sa medical, libing, pamasahe, pagkain at cash relief, gaano kadalas puwedeng lumapit, at ang AKAP at ₱1,000 na social pension.',
    intro:
      'Ang AICS (Assistance to Individuals in Crisis Situation) ay tulong ng DSWD para sa mga indibidwal at pamilyang dumaranas ng krisis, gaya ng bayarin sa ospital, pagkamatay ng kapamilya o sakuna. Narito kung paano ito gumagana, mula sa sariling FAQs ng DSWD.',
    sections: [
      {
        heading: 'Anong tulong ang makukuha',
        points: [
          'Tulong pinansyal: medical, pampalibing, pagkain, cash relief at pamasahe.',
          'Material assistance.',
          'Psychosocial support.',
          'Referral sa iba pang serbisyo.',
        ],
        note: 'Ayon sa DSWD, nakadepende ang halaga sa pangangailangan mo at sa assessment at rekomendasyon ng social worker nila.',
      },
      {
        heading: 'Saan mag-a-apply',
        text: 'Pumunta sa pinakamalapit na DSWD Field Office sa rehiyon mo. May mga Social Welfare and Development (SWAD) office at satellite office din sa bawat rehiyon. Nakalista ang mga ito sa dswd.gov.ph at sa Facebook page ng DSWD, facebook.com/dswdserves.',
      },
      {
        heading: 'Mga dokumento para sa medical assistance',
        points: [
          'Valid ID ng magpoproseso: hindi expired, may litrato, tama ang spelling ng buong pangalan at may pirma.',
          'Isa sa: medical certificate o clinical abstract, discharge summary, certificate of confinement, Alagang Tagubilin form, o referral letter mula sa Malasakit Center.',
          'Para sa hospital bill: temporary o final na bill o statement of account, at certificate of balance o promissory note kung may balanse pa.',
          'Para sa gamot, implant o assistive device: reseta o treatment protocol, o price quotation.',
          'Para sa laboratory: laboratory request o doctor’s order, at official price quotation.',
        ],
      },
      {
        heading: 'Mga dokumento para sa funeral assistance',
        points: [
          'Valid ID (hindi expired, may litrato, buong pangalan at pirma).',
          'Death certificate, o sertipikasyon mula sa ospital o doktor (o Imam o tribal chieftain).',
          'Funeral contract o statement of account mula sa punerarya.',
          'Transfer at quarantine permit, kung iuuwi sa probinsya ang labi.',
          'Promissory note o certificate of balance, kung may balanse pa sa punerarya.',
        ],
      },
      {
        heading: 'Iba pang uri ng tulong',
        points: [
          'Transportation assistance: valid ID at dokumento para sa sitwasyon mo, gaya ng police blotter (para sa biktima ng scam o pagnanakaw), death certificate, o medical certificate na fit to travel ka.',
          'Food assistance: valid ID at sertipikasyon mula sa local social welfare office (LSWDO) na nasa krisis ka o apektado ng food security emergency.',
          'Cash relief assistance: valid ID at dokumento gaya ng police o barangay report, sertipikasyon ng BFP para sa sunog, sertipikasyon ng OWWA o DMW sa repatriation, o deklarasyon ng state of calamity.',
        ],
        note: 'Dapat orihinal o certified true copy ang mga dokumento. Kailangan ng social case study report mula sa social worker kung ₱10,000 pataas ang tulong.',
      },
      {
        heading: 'Gaano kadalas puwedeng lumapit',
        points: [
          'Gamot, laboratory at espesyal na gamutan (gaya ng chemotherapy o dialysis): isang beses kada 3 buwan.',
          'Hospital bill: isang beses kada confinement.',
          'Libing: isang beses para sa bawat pumanaw na kapamilya.',
          'Pamasahe, cash relief at material assistance: isang beses, batay sa pangangailangan.',
        ],
      },
      {
        heading: 'AKAP: tulong para sa kumikita ng minimum wage pababa',
        text: 'Ang AKAP (Ayuda para sa Kapos ang Kita Program) ay nagbibigay ng tulong pinansyal sa mga manggagawa sa formal o informal na sektor na kumikita ng regional minimum wage o mas mababa at apektado ng pagtaas ng presyo. Sakop nito ang bigas, medical at funeral assistance.',
        points: [
          'Kahit anong valid government ID sa unang paglapit. Mula sa ikalawang paglapit, National ID na ang hinihingi ng DSWD.',
          'Patunay ng kita na inilabas sa loob ng huling 3 buwan, gaya ng employment contract, certificate of employment with compensation, sertipikasyon ng employer, permit ng maliit na negosyo mula sa barangay, o affidavit of self-generated income.',
        ],
      },
      {
        heading: 'Social pension para sa senior citizen',
        text: 'Ang Social Pension ng DSWD ay nagbibigay ng ₱1,000 kada buwan sa mga indigent na senior citizen, sa ilalim ng R.A. 9994 na inamyendahan ng R.A. 11916.',
      },
    ],
  },
};
