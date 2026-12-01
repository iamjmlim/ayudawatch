import type { Guide } from './types';

// Source: DOLE TUPAD program page (Know More, Coverage and Requirements tabs), read 2026-12-01 in a browser.
// Every condition below is on that page. It does not state a wage amount, so none is given here.
export const tupadGuide: Guide = {
  slug: 'dole-tupad',
  category: 'trabaho',
  checkedOn: '2026-12-01',
  sources: [
    {
      name: 'DOLE: Tulong Panghanapbuhay sa Ating Disadvantaged/Displaced Workers (TUPAD)',
      url: 'https://dole.gov.ph/tulong-panghanapbuhay-sa-ating-disadvantageddispaced-workers-tupad2/',
    },
  ],
  en: {
    title: 'DOLE TUPAD: emergency work for displaced and underemployed workers, who qualifies and how it works',
    description:
      'Who can join DOLE’s TUPAD emergency employment program, the 10 to 30 days of community work, what workers receive, how wages are paid, and who applies for a TUPAD project, from the DOLE page.',
    intro:
      'TUPAD (Tulong Panghanapbuhay sa Ating Disadvantaged/Displaced Workers) is a DOLE program that gives short-term emergency work in community projects to people who lost their jobs or livelihood. Here is how it works, from the DOLE’s own page.',
    sections: [
      {
        heading: 'Who it is for',
        points: [
          'Underemployed workers.',
          'Workers laid off or terminated because of retrenchment or the permanent closure of their workplace.',
          'Self-employed workers, including farmers and fishermen, who lost their livelihood because of a natural calamity, economic crisis, armed conflict or the seasonal nature of their work.',
        ],
        note: 'Only one member of a household can join in a year. A beneficiary can join again if they become a victim of a calamity or disaster.',
      },
      {
        heading: 'The work',
        text: 'TUPAD gives emergency employment for at least 10 days and up to 30 days, depending on the work. Only these kinds of community projects are covered:',
        points: [
          'Social community projects: repair and upkeep of public facilities such as schools and health centers, debris clearing, de-clogging of canals, and materials recovery.',
          'Economic community projects: repair of farm-to-market roads, bridges, post-harvest facilities, public markets, and common service facilities such as fishports.',
          'Agro-forestry projects: tree planting, seedling preparation and reforestation.',
        ],
      },
      {
        heading: 'What workers receive',
        points: [
          'A basic orientation on safety and health before starting work.',
          'Personal protective equipment: a T-shirt and hat.',
          'Enrollment in group micro-insurance.',
          'A TUPAD ID.',
          'Wages, paid through a money remittance service provider, or through a prescribed payroll when an accredited partner or LGU runs the project, with DOLE representatives as witnesses.',
        ],
        note: 'Workers are also asked whether they want skills training after the project. TESDA or its accredited training institutions conduct the training under its Training for Work Scholarship Program.',
      },
      {
        heading: 'How projects are applied for',
        text: 'The DOLE page lists application requirements for organizations and local governments, not for individual workers. A TUPAD project is proposed by an Accredited Co-Partner (ACP) or a local government unit (LGU), which submits, among others:',
        points: [
          'An application letter and a TUPAD project proposal and work program.',
          'A certification from the LGU, barangay or DSWD that the target beneficiaries are underemployed, laid off or terminated, or victims of a natural disaster or armed conflict.',
          'Individual beneficiary profiles.',
          'For LGUs: a council resolution authorizing the local chief executive to sign a memorandum of agreement with the DOLE regional office.',
        ],
        note: 'If you think you qualify, ask your DOLE field or provincial office, or your local government, about TUPAD projects in your area.',
      },
    ],
  },
  fil: {
    title: 'DOLE TUPAD: emergency na trabaho para sa nawalan ng trabaho at underemployed, sino ang qualified at paano ito gumagana',
    description:
      'Sino ang puwedeng sumali sa TUPAD emergency employment program ng DOLE, ang 10 hanggang 30 araw na trabaho sa komunidad, ang matatanggap ng manggagawa, paano binabayaran ang sahod, at sino ang nag-a-apply ng TUPAD project, mula sa pahina ng DOLE.',
    intro:
      'Ang TUPAD (Tulong Panghanapbuhay sa Ating Disadvantaged/Displaced Workers) ay programa ng DOLE na nagbibigay ng panandaliang emergency na trabaho sa mga proyekto sa komunidad para sa mga nawalan ng trabaho o kabuhayan. Narito kung paano ito gumagana, mula sa sariling pahina ng DOLE.',
    sections: [
      {
        heading: 'Para kanino ito',
        points: [
          'Mga underemployed na manggagawa.',
          'Mga manggagawang na-lay off o tinanggal dahil sa retrenchment o permanenteng pagsasara ng pinagtatrabahuhan.',
          'Mga self-employed, kasama ang mga magsasaka at mangingisda, na nawalan ng kabuhayan dahil sa kalamidad, krisis sa ekonomiya, armadong labanan o pana-panahong uri ng trabaho.',
        ],
        note: 'Isang miyembro lang ng sambahayan ang puwedeng sumali sa isang taon. Puwedeng sumali ulit ang benepisyaryo kung naging biktima siya ng kalamidad o sakuna.',
      },
      {
        heading: 'Ang trabaho',
        text: 'Nagbibigay ang TUPAD ng emergency na trabaho nang hindi bababa sa 10 araw at hanggang 30 araw, depende sa uri ng trabaho. Ito lang ang mga uri ng proyekto sa komunidad na sakop:',
        points: [
          'Social community projects: pagkukumpuni at pag-aalaga ng pampublikong pasilidad gaya ng paaralan at health center, paglilinis ng debris, paglilinis ng kanal, at materials recovery.',
          'Economic community projects: pagkukumpuni ng farm-to-market road, tulay, post-harvest facility, pampublikong palengke, at common service facility gaya ng fishport.',
          'Agro-forestry projects: pagtatanim ng puno, paghahanda ng punla at reforestation.',
        ],
      },
      {
        heading: 'Ano ang matatanggap ng manggagawa',
        points: [
          'Basic orientation sa safety at health bago magsimula.',
          'Personal protective equipment: T-shirt at sumbrero.',
          'Enrollment sa group micro-insurance.',
          'TUPAD ID.',
          'Sahod, na ibinibigay sa pamamagitan ng money remittance service provider, o sa itinakdang payroll kapag accredited partner o LGU ang nagpapatakbo ng proyekto, kasama ang kinatawan ng DOLE bilang saksi.',
        ],
        note: 'Tinatanong din ang mga manggagawa kung gusto nila ng skills training pagkatapos ng proyekto. Ang TESDA o ang mga accredited na training institution nito ang nagsasagawa ng training sa ilalim ng Training for Work Scholarship Program.',
      },
      {
        heading: 'Paano ina-apply ang proyekto',
        text: 'Ang requirements sa pahina ng DOLE ay para sa mga organisasyon at lokal na pamahalaan, hindi para sa indibidwal na manggagawa. Ang TUPAD project ay iminumungkahi ng Accredited Co-Partner (ACP) o lokal na pamahalaan (LGU), na nagsusumite ng, bukod sa iba pa:',
        points: [
          'Application letter at TUPAD project proposal at work program.',
          'Sertipikasyon mula sa LGU, barangay o DSWD na ang mga target na benepisyaryo ay underemployed, na-lay off o tinanggal, o biktima ng kalamidad o armadong labanan.',
          'Profile ng bawat benepisyaryo.',
          'Para sa LGU: resolusyon ng sanggunian na nagbibigay-pahintulot sa local chief executive na pumirma ng memorandum of agreement sa DOLE regional office.',
        ],
        note: 'Kung sa tingin mo ay qualified ka, magtanong sa DOLE field o provincial office, o sa inyong lokal na pamahalaan, tungkol sa mga TUPAD project sa lugar ninyo.',
      },
    ],
  },
};
