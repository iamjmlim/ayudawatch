import type { Guide } from './types';

// Source (read 2026-12-02): the Revised IRR of R.A. 8972 as amended by R.A. 11861 (Expanded Solo Parents
// Welfare Act), as published on the Official Gazette: Sections 7 to 14, 19 to 23, 26, 33 to 35 and 45.
// The IRR is a scanned PDF; every rule below was read from its pages.
export const soloParentGuide: Guide = {
  slug: 'solo-parent',
  category: 'ayuda',
  checkedOn: '2026-12-02',
  sources: [
    {
      name: 'Official Gazette: Revised IRR of the Solo Parents Welfare Act, as amended by R.A. 11861',
      url: 'https://www.officialgazette.gov.ph/2022/09/29/revised-implementing-rules-and-regulations-rirr-of-republic-act-no-8972-r-a-no-8972-or-the-solo-parents-welfare-act-of-2000/',
    },
    { name: 'Official Gazette: Republic Act No. 11861', url: 'https://www.officialgazette.gov.ph/2022/06/02/republic-act-no-11861/' },
  ],
  en: {
    title: 'Solo parent ID and benefits: who qualifies, ₱1,000 monthly subsidy, 10% discount and 7-day leave',
    description:
      'Who counts as a solo parent under the Expanded Solo Parents Welfare Act, how to get the free Solo Parent ID, and the benefits: ₱1,000 monthly cash subsidy, 10% discount on baby needs, 7 days of parental leave, PhilHealth and scholarships.',
    intro:
      'The Expanded Solo Parents Welfare Act (R.A. 11861) gives solo parents an ID card and a set of benefits. Here is who qualifies, how to apply and what you get, from the law’s implementing rules.',
    sections: [
      {
        heading: 'Who counts as a solo parent',
        text: 'You are a solo parent if you fall under any of these:',
        points: [
          'You have sole care and support of your child because your spouse died, is detained for at least 3 months or serving a sentence, is physically or mentally incapacitated, or abandoned you for at least 6 months.',
          'You are legally or de facto separated for at least 6 months, or your marriage was annulled or declared void, and you have sole care of the child.',
          'Your child was born because of rape, even without a final conviction.',
          'You are an unmarried mother or father who keeps and raises your child.',
          'You are the spouse, family member or guardian of the child of a low or semi-skilled OFW who has been away for an uninterrupted 12 months.',
          'You are a legal guardian, adoptive or foster parent who solely cares for the child.',
          'You are a relative (up to the fourth degree, such as a grandparent, aunt or uncle) caring for the child because the parents died, disappeared or have been absent for at least 6 months.',
          'You are a pregnant woman who solely provides for her unborn child.',
        ],
        note: 'Occasional help or seasonal gifts from the other parent do not take away your solo parent status.',
      },
      {
        heading: 'How to get the Solo Parent ID',
        steps: [
          'Go to the Social Welfare and Development Office of your city or municipality.',
          'Fill up the application form and submit the documents for your category.',
          'A social worker assesses your situation.',
          'Attend the Solo Parents Orientation Seminar.',
          'The Solo Parents Office or Division issues your Solo Parent ID (SPIC) and booklet within 7 working days of receiving complete documents.',
        ],
        note: 'The ID and booklet are free. They are valid for 1 year and are renewed after the social worker reassesses you.',
      },
      {
        heading: 'Documents to prepare',
        points: [
          'Birth certificate of each child.',
          'Documents for your category, such as your marriage certificate and your spouse’s death certificate, a certificate of detention, a court decree, or proof of guardianship or adoption.',
          'A sworn affidavit that you are not living with a partner or co-parent and that you have sole care and support of the child.',
          'An affidavit from a barangay official that you live in the barangay and the child is under your care.',
          'For the cash subsidy and discount, also one of: an affidavit of no employment, your income tax return, a social case study from the social welfare office, or other proof of income or a certificate of indigency.',
        ],
        note: 'To renew, you submit the affidavits again every year.',
      },
      {
        heading: '₱1,000 monthly cash subsidy',
        text: 'Solo parents earning minimum wage or below can get ₱1,000 a month from their city or municipal government, if they do not receive cash aid from any other government program. Senior citizens and persons with disability keep those benefits too.',
        note: 'In 5th class and lower municipalities and the 500 poorest municipalities, the amount depends on the town’s Gender and Development budget.',
      },
      {
        heading: '10% discount and no VAT on baby needs',
        text: 'If you are unemployed or earn less than ₱250,000 a year, you get a 10% discount and no VAT on these, from your child’s birth until age 6:',
        points: ['Baby’s milk.', 'Food and micronutrient supplements.', 'Sanitary diapers.', 'Prescribed medicines, vaccines and other medical supplements.'],
        note: 'Show both your Solo Parent ID and your booklet.',
      },
      {
        heading: 'Parental leave and work benefits',
        points: [
          'Up to 7 working days of paid parental leave every year, in private or government work, once you have served at least 6 months. A valid Solo Parent ID is the only requirement. Kasambahay solo parents get it too.',
          'Flexible work schedules, and priority for telecommuting if your employer offers it.',
          'Employers may not discriminate against you because you are a solo parent.',
        ],
        note: 'Unused leave cannot be converted to cash unless you and your employer agreed to it beforehand.',
      },
      {
        heading: 'Other benefits',
        points: [
          'Automatic PhilHealth coverage, with premiums paid by the national government. If you are employed, your employer and the government share your premium equally.',
          'DepEd, CHED and TESDA scholarships for solo parents, and a full scholarship for one child, if you meet their qualifications.',
          'Priority in government low-cost housing, with liberal payment terms.',
          'Priority in livelihood, training, job matching and OFW reintegration programs.',
        ],
      },
    ],
  },
  fil: {
    title: 'Solo parent ID at benepisyo: sino ang qualified, ₱1,000 kada buwan, 10% discount at 7 araw na leave',
    description:
      'Sino ang solo parent ayon sa Expanded Solo Parents Welfare Act, paano kumuha ng libreng Solo Parent ID, at ang mga benepisyo: ₱1,000 na buwanang cash subsidy, 10% discount sa pangangailangan ng bata, 7 araw na parental leave, PhilHealth at scholarship.',
    intro:
      'Binibigyan ng Expanded Solo Parents Welfare Act (R.A. 11861) ang mga solo parent ng ID at iba’t ibang benepisyo. Narito kung sino ang qualified, paano mag-apply at ano ang makukuha, mula sa implementing rules ng batas.',
    sections: [
      {
        heading: 'Sino ang solo parent',
        text: 'Solo parent ka kung pasok ka sa alinman dito:',
        points: [
          'Ikaw lang ang nag-aalaga at sumusuporta sa anak dahil pumanaw ang asawa mo, nakakulong nang hindi bababa sa 3 buwan o nagsisilbi ng sentensya, may pisikal o mental na kapansanan, o iniwan ka nang hindi bababa sa 6 na buwan.',
          'Legal o de facto na hiwalay kayo nang hindi bababa sa 6 na buwan, o na-annul o idineklarang walang bisa ang kasal, at ikaw ang may buong pangangalaga sa anak.',
          'Ipinanganak ang anak mo dahil sa panggagahasa, kahit wala pang final na conviction.',
          'Isa kang hindi kasal na ina o ama na nag-aalaga at nagpapalaki ng anak.',
          'Asawa, kapamilya o guardian ka ng anak ng low o semi-skilled na OFW na 12 buwang tuloy-tuloy nang nasa abroad.',
          'Legal guardian, adoptive o foster parent ka na mag-isang nag-aalaga sa bata.',
          'Kamag-anak ka (hanggang ikaapat na antas, gaya ng lolo, lola, tito o tita) na nag-aalaga sa bata dahil pumanaw, nawala o 6 na buwan nang wala ang mga magulang.',
          'Buntis ka at mag-isang sumusuporta sa ipinagbubuntis mo.',
        ],
        note: 'Hindi mawawala ang pagiging solo parent mo dahil sa paminsan-minsang tulong o regalo mula sa kabilang magulang.',
      },
      {
        heading: 'Paano kumuha ng Solo Parent ID',
        steps: [
          'Pumunta sa Social Welfare and Development Office ng lungsod o bayan ninyo.',
          'Sagutan ang application form at isumite ang mga dokumento para sa kategorya mo.',
          'Susuriin ng social worker ang sitwasyon mo.',
          'Dumalo sa Solo Parents Orientation Seminar.',
          'Ilalabas ng Solo Parents Office o Division ang Solo Parent ID (SPIC) at booklet mo sa loob ng 7 working days mula nang matanggap ang kumpletong dokumento.',
        ],
        note: 'Libre ang ID at booklet. Valid ang mga ito nang 1 taon at nire-renew matapos muling suriin ng social worker.',
      },
      {
        heading: 'Mga dokumentong ihahanda',
        points: [
          'Birth certificate ng bawat anak.',
          'Mga dokumento para sa kategorya mo, gaya ng marriage certificate at death certificate ng asawa, certificate of detention, desisyon ng korte, o patunay ng guardianship o adoption.',
          'Sinumpaang affidavit na hindi ka nakikisama sa partner o co-parent at ikaw lang ang nag-aalaga at sumusuporta sa anak.',
          'Affidavit mula sa opisyal ng barangay na nakatira ka sa barangay at nasa pangangalaga mo ang bata.',
          'Para sa cash subsidy at discount, isa rin sa: affidavit of no employment, income tax return, social case study mula sa social welfare office, o iba pang patunay ng kita o certificate of indigency.',
        ],
        note: 'Sa pag-renew, isusumite ulit ang mga affidavit taon-taon.',
      },
      {
        heading: '₱1,000 na buwanang cash subsidy',
        text: 'Ang mga solo parent na kumikita ng minimum wage pababa ay puwedeng makatanggap ng ₱1,000 kada buwan mula sa lungsod o bayan nila, kung hindi sila tumatanggap ng cash aid mula sa ibang programa ng gobyerno. Hindi mawawala ang benepisyo ng mga senior citizen at PWD.',
        note: 'Sa mga 5th class pababang munisipyo at sa 500 pinakamahirap na munisipyo, nakadepende ang halaga sa Gender and Development budget ng bayan.',
      },
      {
        heading: '10% discount at walang VAT sa pangangailangan ng bata',
        text: 'Kung wala kang trabaho o kumikita ng mas mababa sa ₱250,000 kada taon, may 10% discount ka at walang VAT sa mga ito, mula pagkapanganak ng anak hanggang 6 na taon:',
        points: ['Gatas ng sanggol.', 'Pagkain at micronutrient supplement.', 'Diaper.', 'Iniresetang gamot, bakuna at iba pang medical supply.'],
        note: 'Ipakita ang Solo Parent ID at ang booklet mo.',
      },
      {
        heading: 'Parental leave at benepisyo sa trabaho',
        points: [
          'Hanggang 7 working days na may bayad na parental leave kada taon, sa pribado o gobyerno, kapag nakapagsilbi ka na nang hindi bababa sa 6 na buwan. Valid na Solo Parent ID lang ang kailangan. Kasama rin ang mga kasambahay na solo parent.',
          'Flexible na oras ng trabaho, at priority sa telecommuting kung inaalok ito ng employer.',
          'Bawal kang i-discriminate ng employer dahil solo parent ka.',
        ],
        note: 'Hindi puwedeng gawing cash ang hindi nagamit na leave maliban kung napagkasunduan ninyo ng employer bago pa.',
      },
      {
        heading: 'Iba pang benepisyo',
        points: [
          'Awtomatikong PhilHealth coverage, na ang premium ay binabayaran ng national government. Kung may trabaho ka, hati ang employer at gobyerno sa premium mo.',
          'Scholarship ng DepEd, CHED at TESDA para sa solo parent, at full scholarship para sa isang anak, kung pasok sa qualifications nila.',
          'Priority sa low-cost housing ng gobyerno, na may maluwag na terms ng pagbabayad.',
          'Priority sa livelihood, training, job matching at reintegration program para sa OFW.',
        ],
      },
    ],
  },
};
