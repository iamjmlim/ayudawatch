import type { Guide } from './types';

// Source (read 2026-12-02): R.A. 10172 on the Official Gazette, which amends R.A. 9048 (Sections 1, 2, 5
// and 8 as quoted in it). Fee amounts are set locally and are not in the law, so none are given.
export const birthCertificateCorrectionGuide: Guide = {
  slug: 'birth-certificate-correction',
  category: 'dokumento',
  checkedOn: '2026-12-02',
  sources: [{ name: 'Official Gazette: Republic Act No. 10172 (amending R.A. 9048)', url: 'https://www.officialgazette.gov.ph/2012/08/15/republic-act-no-10172/' }],
  en: {
    title: 'How to correct an error in your birth certificate without going to court (R.A. 9048 and 10172)',
    description:
      'Which mistakes in a birth certificate the local civil registrar can fix without a court order (misspelled names, place of birth, day and month of birth, sex, first name), the documents you need, publication, and fees.',
    intro:
      'Some errors in your birth certificate or other civil registry records can be fixed by your local civil registrar, without a court case. Here is what the law allows and what to prepare, from R.A. 10172, which amended R.A. 9048.',
    sections: [
      {
        heading: 'What can be corrected without a court order',
        points: [
          'Clerical or typographical errors, such as a misspelled name or misspelled place of birth.',
          'A change of first name or nickname.',
          'The day and month in the date of birth, and the sex of the person, if it is clearly a clerical or typographical mistake.',
        ],
        note: 'The correction must not change your nationality, age or civil status. Those, and the year of birth, need a court order.',
      },
      {
        heading: 'Where to file',
        text: 'File a petition with the city or municipal civil registrar where the record is kept, or with the Philippine consul general if you are abroad. The petition is a sworn affidavit stating the wrong entry and the correction you want.',
      },
      {
        heading: 'Documents to attach',
        points: [
          'A certified true machine copy of the certificate, or of the registry book page, with the entry to be corrected.',
          'At least 2 public or private documents showing the correct entry.',
          'Any other document the civil registrar or consul general asks for.',
        ],
        note: 'File 3 copies: one for the civil registrar or consul general, one for the Civil Registrar General, and one for you.',
      },
      {
        heading: 'Extra rules for date of birth and sex',
        points: [
          'Attach your earliest school record or other early documents, such as medical records or a baptismal certificate.',
          'For a correction of sex, attach a certification from an accredited government physician that you have not undergone a sex change.',
          'Attach a certification from law enforcement agencies that you have no pending case or criminal record.',
        ],
      },
      {
        heading: 'Publication and fees',
        points: [
          'A petition to change a first name or nickname, or to correct the day and month of birth or sex, must be published once a week for 2 consecutive weeks in a newspaper of general circulation.',
          'The civil registrar or consul general collects a reasonable fee. Indigent petitioners do not pay the fee.',
        ],
      },
    ],
  },
  fil: {
    title: 'Paano itama ang mali sa birth certificate nang hindi dumadaan sa korte (R.A. 9048 at 10172)',
    description:
      'Anong mga mali sa birth certificate ang puwedeng itama ng local civil registrar nang walang utos ng korte (maling spelling ng pangalan, lugar ng kapanganakan, araw at buwan ng kapanganakan, kasarian, unang pangalan), ang mga dokumento, paglalathala at bayad.',
    intro:
      'May ilang mali sa birth certificate o iba pang civil registry record na puwedeng itama ng local civil registrar, nang walang kaso sa korte. Narito ang pinapayagan ng batas at ang ihahanda, mula sa R.A. 10172 na umamyenda sa R.A. 9048.',
    sections: [
      {
        heading: 'Ano ang puwedeng itama nang walang utos ng korte',
        points: [
          'Clerical o typographical error, gaya ng maling spelling ng pangalan o ng lugar ng kapanganakan.',
          'Pagpapalit ng unang pangalan o palayaw.',
          'Ang araw at buwan sa petsa ng kapanganakan, at ang kasarian, kung malinaw na clerical o typographical ang mali.',
        ],
        note: 'Hindi dapat mabago ng pagtatama ang nasyonalidad, edad o civil status mo. Ang mga iyon, at ang taon ng kapanganakan, ay kailangan ng utos ng korte.',
      },
      {
        heading: 'Saan mag-file',
        text: 'Mag-file ng petisyon sa city o municipal civil registrar kung saan nakatala ang record, o sa Philippine consul general kung nasa abroad ka. Ang petisyon ay sinumpaang affidavit na nagsasabi ng maling entry at ng pagtatamang hinihingi mo.',
      },
      {
        heading: 'Mga dokumentong ilalakip',
        points: [
          'Certified true machine copy ng certificate, o ng pahina ng registry book, na may entry na itatama.',
          'Hindi bababa sa 2 pampubliko o pribadong dokumento na nagpapakita ng tamang entry.',
          'Iba pang dokumentong hihingin ng civil registrar o consul general.',
        ],
        note: 'Mag-file ng 3 kopya: isa sa civil registrar o consul general, isa sa Civil Registrar General, at isa para sa iyo.',
      },
      {
        heading: 'Dagdag na patakaran sa petsa ng kapanganakan at kasarian',
        points: [
          'Ilakip ang pinakaunang school record o iba pang maagang dokumento, gaya ng medical record o baptismal certificate.',
          'Sa pagtatama ng kasarian, ilakip ang sertipikasyon mula sa accredited na doktor ng gobyerno na hindi ka sumailalim sa sex change.',
          'Ilakip ang sertipikasyon mula sa mga law enforcement agency na wala kang nakabinbing kaso o criminal record.',
        ],
      },
      {
        heading: 'Paglalathala at bayad',
        points: [
          'Ang petisyon para palitan ang unang pangalan o palayaw, o itama ang araw at buwan ng kapanganakan o kasarian, ay dapat ilathala minsan kada linggo sa loob ng 2 magkasunod na linggo sa pahayagang may pangkalahatang sirkulasyon.',
          'Maniningil ng makatwirang bayad ang civil registrar o consul general. Hindi magbabayad ang mga indigent na petitioner.',
        ],
      },
    ],
  },
};
