import type { Guide } from './types';

// Sources (read 2026-11-30): the National Police Clearance System home page (pnpclearance.ph: appearance,
// non-appearance within 3 years, certification) and its "How to Apply for a National Police Clearance" guide
// (how_to_apply_v2.pdf: steps, ₱150 fee, what to bring, first-time jobseekers, renewal).
export const policeClearanceGuide: Guide = {
  slug: 'police-clearance',
  category: 'dokumento',
  checkedOn: '2026-11-30',
  sources: [
    { name: 'PNP: National Police Clearance System', url: 'https://pnpclearance.ph/' },
    { name: 'PNP: How to apply for a National Police Clearance (PDF)', url: 'https://pnpclearance.ph/how_to_apply_v2.pdf' },
  ],
  en: {
    title: 'National police clearance: how to apply online, fee, requirements and renewal',
    description:
      'How to get a National Police Clearance from the PNP: register at pnpclearance.ph, book a police station, pay ₱150, bring one valid ID, renew without appearing, and the free clearance for first-time jobseekers.',
    intro:
      'The National Police Clearance is issued by the Philippine National Police (PNP) through its online system. It is often asked for by employers alongside the NBI clearance. Here is how to apply, from the PNP’s own guide.',
    sections: [
      {
        heading: 'Fee',
        points: [
          'The clearance fee is ₱150. A convenience fee is added, and it depends on how you pay.',
          'First-time jobseekers get it free under R.A. 11261, but only once.',
        ],
      },
      {
        heading: 'How to apply',
        steps: [
          'Go to pnpclearance.ph and click Register (or Login if you have an account). Fill in the registration form.',
          'Click Edit Profile, complete your personal details and save.',
          'Click Clearance Application, choose the purpose, and set an appointment at your preferred police station and date. Choose Landbank as the payment method and save. You get an appointment reference number.',
          'Pay through the Landbank ePayment Portal. For GCash, Maya, 7-Eleven, Bayad Center and similar, choose Cash Payment. Keep the payment confirmation slip or electronic official receipt.',
          'Go to the police station on your appointment date.',
        ],
      },
      {
        heading: 'What to bring to the police station',
        points: [
          'One valid government-issued ID.',
          'Proof of payment.',
          'Your appointment reference number.',
          'First-time jobseekers: the first-time jobseeker certification, together with one valid ID.',
        ],
        note: 'At the station, your biometrics, photo and signature are taken. Then wait for your name to be called for verification or release of the clearance.',
      },
      {
        heading: 'Renewing',
        points: [
          'Log in with the same account you used before.',
          'If you completed an in-person clearance within the last 3 years, you can choose renewal without appearance.',
          'For non-appearance renewal: update your profile, and upload a 2×2 photo and a selfie holding a valid government ID.',
          'You do not need to go to the station. Once processed, download the clearance from your account.',
        ],
      },
      {
        heading: 'If you cannot go in person',
        text: 'A Clearance Certification is available for first-time applicants who are Filipino citizens working or based abroad, bedridden, petitioners applying for probation or bail, or deceased. Its separate guide is on pnpclearance.ph.',
      },
    ],
  },
  fil: {
    title: 'National police clearance: paano mag-apply online, bayad, requirements at renewal',
    description:
      'Paano kumuha ng National Police Clearance mula sa PNP: magparehistro sa pnpclearance.ph, pumili ng police station, magbayad ng ₱150, magdala ng isang valid ID, mag-renew nang hindi pumupunta, at ang libreng clearance para sa first-time jobseeker.',
    intro:
      'Ang National Police Clearance ay inilalabas ng Philippine National Police (PNP) sa online system nito. Madalas itong hingin ng employer kasama ng NBI clearance. Narito kung paano mag-apply, mula sa sariling gabay ng PNP.',
    sections: [
      {
        heading: 'Bayad',
        points: [
          'Ang clearance fee ay ₱150. May dagdag na convenience fee, depende sa paraan ng pagbabayad.',
          'Libre ito para sa first-time jobseeker sa ilalim ng R.A. 11261, pero isang beses lang.',
        ],
      },
      {
        heading: 'Paano mag-apply',
        steps: [
          'Pumunta sa pnpclearance.ph at i-click ang Register (o Login kung may account ka na). Sagutan ang registration form.',
          'I-click ang Edit Profile, kumpletuhin ang personal na detalye at i-save.',
          'I-click ang Clearance Application, piliin ang layunin, at mag-set ng appointment sa gusto mong police station at petsa. Piliin ang Landbank bilang paraan ng bayad at i-save. Makakakuha ka ng appointment reference number.',
          'Magbayad sa Landbank ePayment Portal. Para sa GCash, Maya, 7-Eleven, Bayad Center at iba pa, piliin ang Cash Payment. Itago ang payment confirmation slip o electronic official receipt.',
          'Pumunta sa police station sa petsa ng appointment.',
        ],
      },
      {
        heading: 'Ano ang dadalhin sa police station',
        points: [
          'Isang valid government-issued ID.',
          'Patunay ng bayad.',
          'Ang appointment reference number mo.',
          'First-time jobseeker: ang first-time jobseeker certification, kasama ang isang valid ID.',
        ],
        note: 'Sa istasyon, kukunin ang biometrics, litrato at pirma mo. Saka hintaying tawagin ang pangalan mo para sa verification o paglabas ng clearance.',
      },
      {
        heading: 'Pag-renew',
        points: [
          'Mag-log in gamit ang parehong account na ginamit mo noon.',
          'Kung nakumpleto mo ang in-person na clearance sa loob ng huling 3 taon, puwede mong piliin ang renewal nang hindi pumupunta.',
          'Para sa non-appearance renewal: i-update ang profile, at mag-upload ng 2×2 na litrato at selfie na hawak ang valid government ID.',
          'Hindi mo na kailangang pumunta sa istasyon. Kapag naproseso na, i-download ang clearance sa account mo.',
        ],
      },
      {
        heading: 'Kung hindi ka makakapunta nang personal',
        text: 'May Clearance Certification para sa mga first-time applicant na Pilipinong nagtatrabaho o nakatira sa ibang bansa, nakaratay sa kama, petitioner na nag-a-apply ng probation o piyansa, o pumanaw na. Nasa pnpclearance.ph ang hiwalay nitong gabay.',
      },
    ],
  },
};
