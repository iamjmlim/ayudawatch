import type { Guide } from './types';

// Source (read 2026-12-02 in Chrome): DOST-SEI "S&T Undergraduate Scholarships" page for the 2027 cycle
// (schedule, eligibility, application do's and don'ts, forms). The page does not list allowance amounts,
// so none are given.
export const dostScholarshipGuide: Guide = {
  slug: 'dost-scholarship',
  category: 'eskwela',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'DOST-SEI: S&T Undergraduate Scholarships', url: 'https://ugs.science-scholarships.ph/' },
    { name: 'DOST Science Education Institute', url: 'https://sei.dost.gov.ph/' },
  ],
  en: {
    title: 'DOST-SEI undergraduate scholarship: who can apply, schedule and qualifying exam',
    description:
      'Who can apply for the DOST-SEI S&T Undergraduate Scholarship (STEM students, or top 5% of non-STEM classes), the 2027 application and exam schedule, and what to prepare.',
    intro:
      'The DOST Science Education Institute (DOST-SEI) gives undergraduate scholarships to talented students who want careers in science and technology. Applicants take a qualifying exam. Here is who can apply and how, from the DOST-SEI scholarship site.',
    sections: [
      {
        heading: 'Who can apply',
        points: [
          'Grade 12 students graduating in school year 2026-2027, and earlier Grade 12 graduates who have not yet enrolled in college.',
          'From the STEM strand: all students. From other strands: only those in the top 5% of their graduating class.',
          'Natural-born Filipino citizens of good moral character and in good health.',
          'You must not have earned any college or vocational units.',
        ],
        note: 'You can still apply if you applied before and did not qualify, or qualified but did not take the scholarship.',
      },
      {
        heading: 'Schedule for the 2027 scholarships',
        points: [
          'Online application: August 17 to September 17, 2026.',
          'Completion of application for registered applicants: until September 24, 2026.',
          'Qualifying examination: November 14 and 15, 2026.',
        ],
        note: 'The application period for 2027 has closed. Watch the DOST-SEI website for the next cycle.',
      },
      {
        heading: 'How to apply',
        steps: [
          'Register online on the DOST-SEI scholarship application system with a valid email address. DOST-SEI sends updates and results there, so use a secure account you check often.',
          'Prepare the application forms posted on the site: certificates of good moral character and good health, the form for your school situation (Grade 12 graduating, graduate, home study or Alternative Learning System), certificate of residency, parent’s certification and your signed declaration. A sample ITR is also posted.',
          'Download your test permit and take the qualifying exam on the scheduled date.',
        ],
      },
      {
        heading: 'Benefits',
        text: 'The scholarship application page does not list the allowance amounts. Ask DOST-SEI or check its website, sei.dost.gov.ph, for the current scholarship privileges.',
      },
    ],
  },
  fil: {
    title: 'DOST-SEI undergraduate scholarship: sino ang puwedeng mag-apply, iskedyul at qualifying exam',
    description:
      'Sino ang puwedeng mag-apply sa DOST-SEI S&T Undergraduate Scholarship (STEM students, o top 5% ng non-STEM na klase), ang iskedyul ng aplikasyon at exam para sa 2027, at ano ang ihahanda.',
    intro:
      'Nagbibigay ang DOST Science Education Institute (DOST-SEI) ng undergraduate scholarship sa mahuhusay na estudyanteng gustong magkarera sa science at technology. Kumukuha ng qualifying exam ang mga aplikante. Narito kung sino ang puwedeng mag-apply at paano, mula sa scholarship site ng DOST-SEI.',
    sections: [
      {
        heading: 'Sino ang puwedeng mag-apply',
        points: [
          'Mga Grade 12 na magtatapos sa school year 2026-2027, at mga naunang Grade 12 graduate na hindi pa nag-e-enroll sa kolehiyo.',
          'Mula sa STEM strand: lahat ng estudyante. Mula sa ibang strand: ang nasa top 5% lang ng graduating class.',
          'Natural-born na Pilipino, may mabuting asal at nasa mabuting kalusugan.',
          'Hindi ka dapat nakakuha na ng anumang college o vocational units.',
        ],
        note: 'Puwede ka pa ring mag-apply kung nag-apply ka na dati at hindi pumasa, o pumasa pero hindi tinanggap ang scholarship.',
      },
      {
        heading: 'Iskedyul para sa 2027 scholarship',
        points: [
          'Online application: Agosto 17 hanggang Setyembre 17, 2026.',
          'Pagkumpleto ng aplikasyon ng mga naka-register: hanggang Setyembre 24, 2026.',
          'Qualifying examination: Nobyembre 14 at 15, 2026.',
        ],
        note: 'Sarado na ang aplikasyon para sa 2027. Abangan sa website ng DOST-SEI ang susunod na cycle.',
      },
      {
        heading: 'Paano mag-apply',
        steps: [
          'Mag-register online sa scholarship application system ng DOST-SEI gamit ang valid na email address. Doon ipapadala ng DOST-SEI ang mga update at resulta, kaya gumamit ng secure na account na madalas mong binubuksan.',
          'Ihanda ang mga application form na nasa site: certificate of good moral character at good health, ang form para sa sitwasyon mo sa paaralan (magtatapos ng Grade 12, graduate na, home study o Alternative Learning System), certificate of residency, certification ng magulang at pirmadong deklarasyon mo. May sample ITR ding nakapost.',
          'I-download ang test permit at kumuha ng qualifying exam sa nakatakdang petsa.',
        ],
      },
      {
        heading: 'Mga benepisyo',
        text: 'Hindi nakalista sa application page ang halaga ng allowance. Magtanong sa DOST-SEI o tingnan ang website nito, sei.dost.gov.ph, para sa kasalukuyang pribilehiyo ng scholar.',
      },
    ],
  },
};
