import type { Guide } from './types';

// Source: Pantawid Pamilyang Pilipino Program FAQs (pantawid.dswd.gov.ph/faq), read 2026-12-01:
// eligibility, how families are identified, grant amounts, conditions, release, and the grievance channels.
export const fourPsGuide: Guide = {
  slug: '4ps-pantawid',
  category: 'ayuda',
  checkedOn: '2026-12-01',
  sources: [{ name: 'DSWD Pantawid Pamilyang Pilipino Program: FAQs', url: 'https://pantawid.dswd.gov.ph/faq/' }],
  en: {
    title: '4Ps (Pantawid Pamilya): who qualifies, cash grant amounts and conditions',
    description:
      'Who qualifies for the 4Ps, how families are chosen, the cash grants (₱300 to ₱700 per child for school, ₱750 health and nutrition, ₱600 rice subsidy), the conditions, and how to file a concern, from the DSWD.',
    intro:
      'The Pantawid Pamilyang Pilipino Program (4Ps) is the government’s conditional cash transfer program for poor families with children. Here is who qualifies, how much the grants are and what families must do, from the DSWD’s 4Ps FAQs.',
    sections: [
      {
        heading: 'Who qualifies',
        points: [
          'Families identified as poor or near-poor through the DSWD’s Standardized Targeting System (STS).',
          'With children aged 0 to 18 and/or a pregnant woman.',
          'Willing to follow the health, nutrition, education and Family Development Session conditions.',
        ],
        note: 'You do not apply on your own. Families are identified through the targeting system using official government data, then go through registration and validation before being included.',
      },
      {
        heading: 'How much the grants are',
        points: [
          'Education, child development center or preschool: ₱300 per child.',
          'Education, elementary: ₱300 per child.',
          'Education, junior high school: ₱500 per child.',
          'Education, senior high school: ₱700 per child.',
          'Health and nutrition: ₱750 per family.',
          'First 1,000 Days (F1KD): ₱750 per qualified pregnant woman or child up to 24 months.',
          'Rice subsidy: ₱600 per family.',
        ],
        note: 'Education grants are given for up to 10 months a year, for up to 3 monitored children per family. The total depends on the number of qualified children and on meeting the conditions.',
      },
      {
        heading: 'Conditions families must meet',
        points: [
          'Children 3 to 4: enrolled in a child development center with at least 85% monthly attendance.',
          'Children 5 to 18: enrolled in elementary, junior high or senior high school with at least 85% monthly attendance.',
          'Health: prenatal and postnatal care, delivery in a health facility, immunization, growth monitoring and deworming for children.',
          'At least one responsible family member attends the monthly Family Development Session.',
        ],
        note: 'If a condition is not met, the grant for that period may not be released, and the City/Municipal Link will talk with the family about why. Repeated non-compliance can lead to suspension or delisting, with due process.',
      },
      {
        heading: 'How grants are released',
        text: 'Grants are released after the DSWD checks compliance, generally within the month after each two-month monitoring period. They are paid through a Land Bank account, e-wallets such as GCash and Maya, or cash-out through ATMs and authorized merchants.',
      },
      {
        heading: 'Concerns, inclusion requests and complaints',
        points: [
          'File through the 4Ps Grievance Redress System: 4Ps grievance desks, Field Office hotlines or local help desks.',
          'Email: 4psassistance@dswd.gov.ph.',
          'Text 0918-912-2813 in this format: 4Ps Name / Place / Concern.',
        ],
      },
    ],
  },
  fil: {
    title: '4Ps (Pantawid Pamilya): sino ang qualified, halaga ng cash grant at mga kondisyon',
    description:
      'Sino ang qualified sa 4Ps, paano pinipili ang mga pamilya, ang mga cash grant (₱300 hanggang ₱700 kada anak para sa eskwela, ₱750 health at nutrition, ₱600 rice subsidy), ang mga kondisyon, at paano maghain ng reklamo, mula sa DSWD.',
    intro:
      'Ang Pantawid Pamilyang Pilipino Program (4Ps) ay ang conditional cash transfer program ng gobyerno para sa mahihirap na pamilyang may anak. Narito kung sino ang qualified, magkano ang grant at ano ang dapat gawin ng pamilya, mula sa 4Ps FAQs ng DSWD.',
    sections: [
      {
        heading: 'Sino ang qualified',
        points: [
          'Mga pamilyang natukoy na mahirap o halos mahirap sa Standardized Targeting System (STS) ng DSWD.',
          'May mga anak na 0 hanggang 18 taong gulang at/o buntis.',
          'Handang sumunod sa mga kondisyon sa kalusugan, nutrisyon, edukasyon at Family Development Session.',
        ],
        note: 'Hindi ka mismo nag-a-apply. Natutukoy ang mga pamilya sa targeting system gamit ang opisyal na datos ng gobyerno, saka dumadaan sa registration at validation bago maisama.',
      },
      {
        heading: 'Magkano ang mga grant',
        points: [
          'Edukasyon, child development center o preschool: ₱300 kada anak.',
          'Edukasyon, elementarya: ₱300 kada anak.',
          'Edukasyon, junior high school: ₱500 kada anak.',
          'Edukasyon, senior high school: ₱700 kada anak.',
          'Health at nutrition: ₱750 kada pamilya.',
          'First 1,000 Days (F1KD): ₱750 kada qualified na buntis o batang hanggang 24 na buwan.',
          'Rice subsidy: ₱600 kada pamilya.',
        ],
        note: 'Ibinibigay ang education grant nang hanggang 10 buwan kada taon, para sa hanggang 3 monitored na anak kada pamilya. Nakadepende ang kabuuan sa bilang ng qualified na anak at sa pagsunod sa mga kondisyon.',
      },
      {
        heading: 'Mga kondisyong dapat sundin',
        points: [
          'Batang 3 hanggang 4: naka-enroll sa child development center at hindi bababa sa 85% ang buwanang attendance.',
          'Batang 5 hanggang 18: naka-enroll sa elementarya, junior high o senior high at hindi bababa sa 85% ang buwanang attendance.',
          'Kalusugan: prenatal at postnatal care, panganganak sa health facility, bakuna, growth monitoring at deworming ng mga bata.',
          'Hindi bababa sa isang responsableng miyembro ng pamilya ang dadalo sa buwanang Family Development Session.',
        ],
        note: 'Kapag hindi natupad ang kondisyon, puwedeng hindi ilabas ang grant para sa panahong iyon, at kakausapin ng City/Municipal Link ang pamilya tungkol dito. Ang paulit-ulit na hindi pagsunod ay puwedeng humantong sa suspension o delisting, may due process.',
      },
      {
        heading: 'Paano inilalabas ang grant',
        text: 'Inilalabas ang grant pagkatapos suriin ng DSWD ang pagsunod, karaniwan sa loob ng buwan pagkatapos ng bawat dalawang-buwang monitoring period. Ibinibigay ito sa Land Bank account, e-wallet gaya ng GCash at Maya, o cash-out sa ATM at awtorisadong merchant.',
      },
      {
        heading: 'Mga tanong, inclusion request at reklamo',
        points: [
          'Maghain sa 4Ps Grievance Redress System: 4Ps grievance desk, hotline ng Field Office o local help desk.',
          'Email: 4psassistance@dswd.gov.ph.',
          'Mag-text sa 0918-912-2813 sa format na ito: 4Ps Pangalan / Lugar / Reklamo.',
        ],
      },
    ],
  },
};
