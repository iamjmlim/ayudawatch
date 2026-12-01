import type { Guide } from './types';

// Sources (read 2026-12-01): OWWA program pages for Death and Disability Benefit, MEDplus, Balik-Pinas Balik-Hanapbuhay,
// Welfare Assistance Program and Education and Livelihood Assistance Program, plus the OWWA home page (hotline 1348,
// owwacares@owwa.gov.ph, membership portal), and the OWWA Citizen's Charter 2026 (membership: US$25, validity,
// renewal, requirements; Skills-for-Employment Scholarship up to ₱14,500). Every amount below is on those sources.
export const owwaBenefitsGuide: Guide = {
  slug: 'owwa-benefits',
  category: 'ofw',
  checkedOn: '2026-12-01',
  sources: [
    { name: 'OWWA Citizen’s Charter 2026', url: 'https://owwa.gov.ph/wp-content/uploads/2026/07/OWWA_CC_2026v3-1.pdf' },
    { name: 'OWWA: Death and Disability Benefit', url: 'https://owwa.gov.ph/death-and-disability-benefit/' },
    { name: 'OWWA: MEDplus', url: 'https://owwa.gov.ph/supplemental-medical-assistance-program-for-ofws-medplus/' },
    { name: 'OWWA: Balik-Pinas Balik-Hanapbuhay', url: 'https://owwa.gov.ph/balik-pinas-balik-hanapbuhay-program-bpbh/' },
    { name: 'OWWA: Welfare Assistance Program', url: 'https://owwa.gov.ph/welfare-assistance-program-wap/' },
    { name: 'OWWA: Education and Livelihood Assistance Program', url: 'https://owwa.gov.ph/education-and-livelihood-assistance-program-elap-2/' },
  ],
  en: {
    title: 'OWWA benefits for OFWs: death, disability, medical, livelihood and education assistance',
    description:
      'OWWA membership (US$25) and what members and their families can get: ₱100,000 to ₱200,000 death benefit, ₱20,000 burial, disability benefits, up to ₱50,000 MEDplus, ₱20,000 Balik-Pinas livelihood aid, and education help for dependents, from OWWA.',
    intro:
      'The Overseas Workers Welfare Administration (OWWA) gives benefits to its member OFWs and their families. Here is what each program gives and who it is for, from OWWA’s own pages.',
    sections: [
      {
        heading: 'Membership',
        points: [
          'The membership contribution is US$25.',
          'You become a member either automatically when your employment contract is processed, or voluntarily at your job site or through electronic registration.',
          'Membership stays active until your current employment contract ends, or for 2 years from the contract’s start, whichever comes first.',
          'After that, renew it with proof of active employment, through the OWWA Mobile App or at overseas job sites. Your next of kin can also renew it at the nearest OWWA Regional Welfare Office.',
          'To register you need a copy of your passport’s photo and personal data page, proof of employment and an information sheet.',
        ],
      },
      {
        heading: 'Death and disability benefit',
        text: 'An insurance package for OWWA members who were active members at the time of death or disability:',
        points: [
          'Death benefit: ₱100,000 for death from natural causes, ₱200,000 for accidental death, paid to the beneficiaries.',
          'Burial gratuity: an additional ₱20,000 for the funeral.',
          'Disability benefit for accident-related disabilities: ₱2,500 to ₱25,000 for partial disability, ₱50,000 to ₱100,000 for total or permanent disability.',
        ],
      },
      {
        heading: 'MEDplus (medical assistance)',
        text: 'For active OWWA members who are also PhilHealth members, hospitalized for a dreaded disease abroad or in the Philippines. It gives relief on the hospital bill equal to the PhilHealth case rate benefit, up to ₱50,000 per member.',
      },
      {
        heading: 'Balik-Pinas Balik-Hanapbuhay (livelihood for returning OFWs)',
        points: [
          '₱20,000 cash assistance as start-up or additional capital for a livelihood project.',
          'Entrepreneurship development training.',
          'Other help such as marketing linkages and job referral.',
        ],
      },
      {
        heading: 'Education and Livelihood Assistance Program (ELAP)',
        text: 'For dependents of OFWs who died while active OWWA members, and of OFWs sentenced to death abroad who have at least 1 OWWA contribution:',
        points: [
          'Up to ₱5,000 a school year for kinder to grade 6.',
          'Up to ₱8,000 a school year for grades 7 to 12.',
          'Up to ₱10,000 a school year for college.',
          '₱15,000 for a livelihood activity for the surviving family.',
        ],
        note: 'OWWA also has a Skills-for-Employment Scholarship Program: up to ₱14,500 per short-term technical or vocational course at a TESDA- or MARINA-accredited school, for active members and their beneficiaries (spouse, or child or sibling of a single OFW, 24 and below).',
      },
      {
        heading: 'Welfare Assistance Program (WAP)',
        text: 'Cash relief for OWWA members, active or not, and their families who do not qualify for the other OWWA programs, in cases of:',
        points: [
          'Natural calamities, disasters, crises or emergencies.',
          'Death not covered by the regular death and burial benefit, including deaths from accidents or crimes.',
          'Disability from crimes or accidents.',
          'Illnesses not covered by MEDplus.',
          'Mass layoffs because of economic, political or health crises or bankruptcy.',
        ],
      },
      {
        heading: 'Contact OWWA',
        points: [
          '24/7 hotline: 1348.',
          'Email: owwacares@owwa.gov.ph.',
          'Membership: OWWA’s online membership portal at membership.owwa.gov.ph.',
        ],
      },
    ],
  },
  fil: {
    title: 'Mga benepisyo ng OWWA para sa OFW: pagpanaw, kapansanan, medical, kabuhayan at edukasyon',
    description:
      'Ang OWWA membership (US$25) at ang makukuha ng mga miyembro at kanilang pamilya: ₱100,000 hanggang ₱200,000 na death benefit, ₱20,000 sa libing, disability benefit, hanggang ₱50,000 na MEDplus, ₱20,000 na Balik-Pinas para sa kabuhayan, at tulong sa pag-aaral ng dependent, mula sa OWWA.',
    intro:
      'Nagbibigay ang Overseas Workers Welfare Administration (OWWA) ng mga benepisyo sa mga miyembrong OFW at kanilang pamilya. Narito ang ibinibigay ng bawat programa at para kanino ito, mula sa sariling pahina ng OWWA.',
    sections: [
      {
        heading: 'Membership',
        points: [
          'US$25 ang membership contribution.',
          'Nagiging miyembro ka nang awtomatiko kapag naproseso ang employment contract mo, o boluntaryo sa job site o sa electronic registration.',
          'Aktibo ang membership hanggang matapos ang kasalukuyang employment contract mo, o 2 taon mula sa simula ng kontrata, alinman ang mauna.',
          'Pagkatapos nito, i-renew ito na may patunay ng aktibong trabaho, sa OWWA Mobile App o sa overseas job site. Puwede ring i-renew ng next of kin mo sa pinakamalapit na OWWA Regional Welfare Office.',
          'Para magparehistro, kailangan ng kopya ng pahina ng passport na may litrato at personal na detalye, patunay ng trabaho at information sheet.',
        ],
      },
      {
        heading: 'Death at disability benefit',
        text: 'Insurance package para sa mga miyembrong aktibo sa OWWA nang pumanaw o nagkaroon ng kapansanan:',
        points: [
          'Death benefit: ₱100,000 kung natural na dahilan ang pagpanaw, ₱200,000 kung aksidente, ibinibigay sa mga benepisyaryo.',
          'Burial gratuity: dagdag na ₱20,000 para sa libing.',
          'Disability benefit para sa kapansanang dulot ng aksidente: ₱2,500 hanggang ₱25,000 para sa partial disability, ₱50,000 hanggang ₱100,000 para sa total o permanent disability.',
        ],
      },
      {
        heading: 'MEDplus (tulong medikal)',
        text: 'Para sa mga aktibong miyembro ng OWWA na miyembro rin ng PhilHealth, na na-ospital dahil sa malubhang sakit sa abroad o sa Pilipinas. Nagbibigay ito ng tulong sa bayarin sa ospital na katumbas ng case rate benefit ng PhilHealth, hanggang ₱50,000 kada miyembro.',
      },
      {
        heading: 'Balik-Pinas Balik-Hanapbuhay (kabuhayan para sa umuuwing OFW)',
        points: [
          '₱20,000 na cash assistance bilang puhunan o dagdag na kapital sa kabuhayan.',
          'Entrepreneurship development training.',
          'Iba pang tulong gaya ng marketing linkages at job referral.',
        ],
      },
      {
        heading: 'Education and Livelihood Assistance Program (ELAP)',
        text: 'Para sa mga dependent ng OFW na pumanaw habang aktibong miyembro ng OWWA, at ng OFW na nahatulan ng kamatayan sa abroad na may kahit 1 hulog sa OWWA:',
        points: [
          'Hanggang ₱5,000 kada school year para sa kinder hanggang grade 6.',
          'Hanggang ₱8,000 kada school year para sa grade 7 hanggang 12.',
          'Hanggang ₱10,000 kada school year para sa kolehiyo.',
          '₱15,000 para sa kabuhayan ng naiwang pamilya.',
        ],
        note: 'May Skills-for-Employment Scholarship Program din ang OWWA: hanggang ₱14,500 kada short-term na technical o vocational course sa paaralang accredited ng TESDA o MARINA, para sa aktibong miyembro at kanilang benepisyaryo (asawa, o anak o kapatid ng single na OFW, 24 pababa).',
      },
      {
        heading: 'Welfare Assistance Program (WAP)',
        text: 'Cash relief para sa mga miyembro ng OWWA, aktibo man o hindi, at kanilang pamilya na hindi qualified sa ibang programa ng OWWA, sa mga kasong:',
        points: [
          'Kalamidad, sakuna, krisis o emergency.',
          'Pagpanaw na hindi sakop ng regular na death at burial benefit, kasama ang dahil sa aksidente o krimen.',
          'Kapansanan dahil sa krimen o aksidente.',
          'Sakit na hindi sakop ng MEDplus.',
          'Malawakang tanggalan dahil sa krisis sa ekonomiya, pulitika o kalusugan, o pagkalugi.',
        ],
      },
      {
        heading: 'Makipag-ugnayan sa OWWA',
        points: [
          '24/7 hotline: 1348.',
          'Email: owwacares@owwa.gov.ph.',
          'Membership: ang online membership portal ng OWWA sa membership.owwa.gov.ph.',
        ],
      },
    ],
  },
};
