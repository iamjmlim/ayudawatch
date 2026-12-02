import type { Guide } from './types';

// Sources (read 2026-11-30): NBI "How to Apply for NBI Clearance" (fee, steps, what to bring, HIT, renewal)
// and the NBI Clearance Online Registration home page (online renewal, First Time Jobseekers under R.A. 11261).
export const nbiClearanceGuide: Guide = {
  slug: 'nbi-clearance',
  category: 'dokumento',
  checkedOn: '2026-11-30',
  sources: [
    { name: 'NBI: How to apply for NBI clearance', url: 'https://nbi.gov.ph/how-to-apply-nbi-clearance/' },
    { name: 'NBI Clearance online registration', url: 'https://clearance.nbi.gov.ph/' },
    { name: 'NBI: Clearance office locator', url: 'https://nbi.gov.ph/clearance-office-locator/' },
  ],
  en: {
    title: 'NBI clearance: how to apply online, requirements, fee and renewal',
    description:
      'How to get an NBI clearance: register online, pay the ₱130 fee, bring two valid IDs to your chosen branch, what a “HIT” means, online renewal and the free clearance for first-time jobseekers, from the NBI.',
    intro:
      'An NBI clearance shows whether you have a criminal record on file with the National Bureau of Investigation. It is often asked for by employers. Here is how to apply, what to bring and how much it costs, from the NBI’s own guide.',
    faqs: [
      { q: 'How much is an NBI clearance?', a: '₱130, plus an e-payment service charge that is usually ₱25 to ₱30.' },
      { q: 'Is the NBI clearance free for first-time jobseekers?', a: 'Yes. Under R.A. 11261, first-time jobseekers get it free with a barangay certificate and an oath of undertaking.' },
      { q: 'What do I bring to the NBI branch?', a: 'Your reference number or QR code, proof of payment once the status shows PAID, and 2 original, unexpired government IDs.' },
      { q: 'How do I apply for an NBI clearance online?', a: 'Register at clearance.nbi.gov.ph with an active mobile number and email, choose a branch, date and time, pay, then go to the branch for your photo, fingerprints and signature.' },
    ],
    sections: [
      {
        heading: 'Fee',
        points: [
          'The basic clearance fee is ₱130, plus an e-payment service charge that the NBI says is usually around ₱25 to ₱30.',
          'First-time jobseekers can get it free under R.A. 11261 (First Time Jobseekers Assistance Act), through the NBI’s dedicated First Time Jobseekers portal.',
        ],
      },
      {
        heading: 'Apply online',
        steps: [
          'Register or log in at clearance.nbi.gov.ph. Use an active mobile number and email: you will get a one-time password (OTP).',
          'Complete the applicant information form. Spell everything exactly as it appears on your IDs, then save and review it.',
          'Click “Apply for Clearance” and choose the valid government ID you will bring.',
          'Choose the NBI branch, date and time (AM or PM) you prefer.',
          'Choose how to pay (such as GCash, Maya, 7-Eleven, Bayad Center or online banking). Save the reference number: you use it to pay and to enter the branch.',
        ],
      },
      {
        heading: 'What to bring to the branch',
        points: [
          'Your reference number or QR code, printed or on your phone.',
          'Proof of payment, once your status shows “PAID”.',
          'Two valid government-issued IDs, original and not expired (such as passport, driver’s license, National ID, UMID or postal ID).',
          'First-time jobseekers: the original barangay certificate stating you are a first-time jobseeker, and your signed oath of undertaking.',
        ],
        note: 'The NBI enforces a dress code for the photo: no sando, tank tops, shorts or slippers. A collared shirt is recommended.',
      },
      {
        heading: 'At the branch',
        steps: [
          'Show your reference number. Your photo, fingerprints and electronic signature are taken.',
          'Check the details on the screen before printing.',
          'If there is no “HIT”, your clearance is printed within minutes.',
        ],
        note: 'A “HIT” means your name matches someone with a record. It is common. You will be asked to come back after about 5 to 10 working days while your name is checked, and you do not pay again.',
      },
      {
        heading: 'Renewing online',
        text: 'If you already had an NBI clearance from the online system and your details have not changed, you can use “NBI Clearance Online Renewal” on the clearance.nbi.gov.ph home page and have it delivered to your door, without going to a branch.',
      },
      {
        heading: 'Where to apply',
        text: 'Use the NBI clearance office locator on nbi.gov.ph to find a branch near you. The main office is at the NBI Clearance Building, U.N. Avenue, Manila.',
      },
    ],
  },
  fil: {
    title: 'NBI clearance: paano mag-apply online, requirements, bayad at renewal',
    description:
      'Paano kumuha ng NBI clearance: magparehistro online, magbayad ng ₱130, magdala ng dalawang valid ID sa napiling branch, ano ang ibig sabihin ng “HIT”, online renewal at ang libreng clearance para sa first-time jobseeker, mula sa NBI.',
    intro:
      'Ipinapakita ng NBI clearance kung may criminal record ka sa National Bureau of Investigation. Madalas itong hingin ng employer. Narito kung paano mag-apply, ano ang dadalhin at magkano, mula sa sariling gabay ng NBI.',
    faqs: [
      { q: 'Magkano ang NBI clearance?', a: '₱130, dagdag ang e-payment service charge na karaniwang ₱25 hanggang ₱30.' },
      { q: 'Libre ba ang NBI clearance sa first-time jobseeker?', a: 'Oo. Sa ilalim ng R.A. 11261, libre ito sa first-time jobseeker na may barangay certificate at oath of undertaking.' },
      { q: 'Ano ang dadalhin sa NBI branch?', a: 'Ang reference number o QR code, patunay ng bayad kapag PAID na ang status, at 2 orihinal at hindi expired na government ID.' },
      { q: 'Paano mag-apply ng NBI clearance online?', a: 'Magparehistro sa clearance.nbi.gov.ph gamit ang aktibong mobile number at email, pumili ng branch, petsa at oras, magbayad, saka pumunta sa branch para sa litrato, fingerprint at pirma.' },
    ],
    sections: [
      {
        heading: 'Bayad',
        points: [
          'Ang basic clearance fee ay ₱130, dagdag ang e-payment service charge na ayon sa NBI ay karaniwang mga ₱25 hanggang ₱30.',
          'Libre ito para sa first-time jobseeker sa ilalim ng R.A. 11261 (First Time Jobseekers Assistance Act), sa hiwalay na First Time Jobseekers portal ng NBI.',
        ],
      },
      {
        heading: 'Mag-apply online',
        steps: [
          'Magparehistro o mag-log in sa clearance.nbi.gov.ph. Gumamit ng aktibong mobile number at email: makakatanggap ka ng one-time password (OTP).',
          'Sagutan ang applicant information form. Isulat nang eksakto gaya ng nasa ID mo, saka i-save at suriin.',
          'I-click ang “Apply for Clearance” at piliin ang valid government ID na dadalhin mo.',
          'Piliin ang NBI branch, petsa at oras (AM o PM).',
          'Piliin kung paano magbabayad (gaya ng GCash, Maya, 7-Eleven, Bayad Center o online banking). I-save ang reference number: gagamitin mo ito sa pagbayad at sa pagpasok sa branch.',
        ],
      },
      {
        heading: 'Ano ang dadalhin sa branch',
        points: [
          'Ang reference number o QR code, naka-print o nasa phone.',
          'Patunay ng bayad, kapag “PAID” na ang status.',
          'Dalawang valid government-issued ID, orihinal at hindi expired (gaya ng passport, driver’s license, National ID, UMID o postal ID).',
          'First-time jobseeker: orihinal na barangay certificate na nagsasabing first-time jobseeker ka, at ang pinirmahang oath of undertaking.',
        ],
        note: 'May dress code ang NBI para sa litrato: bawal ang sando, tank top, shorts o tsinelas. Inirerekomenda ang damit na may kuwelyo.',
      },
      {
        heading: 'Sa branch',
        steps: [
          'Ipakita ang reference number. Kukunin ang litrato, fingerprint at electronic signature mo.',
          'Suriin ang detalye sa screen bago i-print.',
          'Kung walang “HIT”, maipi-print ang clearance mo sa loob ng ilang minuto.',
        ],
        note: 'Ang “HIT” ay nangangahulugang may kapangalan kang may rekord. Karaniwan ito. Pababalikin ka pagkalipas ng mga 5 hanggang 10 working days habang sinusuri ang pangalan mo, at hindi ka na magbabayad ulit.',
      },
      {
        heading: 'Pag-renew online',
        text: 'Kung nagkaroon ka na ng NBI clearance mula sa online system at walang nagbago sa detalye mo, puwede mong gamitin ang “NBI Clearance Online Renewal” sa home page ng clearance.nbi.gov.ph at ipadeliver ito sa bahay, nang hindi pumupunta sa branch.',
      },
      {
        heading: 'Saan mag-a-apply',
        text: 'Gamitin ang NBI clearance office locator sa nbi.gov.ph para makahanap ng branch na malapit sa iyo. Ang main office ay sa NBI Clearance Building, U.N. Avenue, Manila.',
      },
    ],
  },
};
