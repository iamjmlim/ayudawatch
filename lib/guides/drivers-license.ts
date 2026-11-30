import type { Guide } from './types';

// Source: LTO Citizen's Charter 2026 1st Edition (lto.gov.ph/citizens-charter), read 2026-12-01:
// service 1 (Student-Driver's Permit, walk-in), 3 (New Driver's License, Non-Professional, walk-in) and
// 10 (Renewal of Driver's License). Every qualification, requirement and fee below is from those sections.
// The charter does not state a driver's license validity period in these sections, so none is given.
export const driversLicenseGuide: Guide = {
  slug: 'drivers-license',
  category: 'dokumento',
  checkedOn: '2026-12-01',
  sources: [
    { name: 'LTO Citizen’s Charter 2026, 1st Edition', url: 'https://lto.gov.ph/wp-content/uploads/2026/07/Citizens-Charter-2026-1st-Edition-2.pdf' },
    { name: 'LTO: Citizen’s Charter page', url: 'https://lto.gov.ph/citizens-charter/' },
  ],
  en: {
    title: 'Driver’s license in the Philippines: student permit, non-professional license, renewal and fees',
    description:
      'How to get an LTO student permit (₱250) and a non-professional driver’s license (₱685), the driving courses and exams you need, and how to renew (₱585) with late penalties, from the LTO Citizen’s Charter.',
    intro:
      'Getting a driver’s license from the Land Transportation Office (LTO) takes two steps: a student permit first, then a non-professional license after training and exams. Here are the requirements and fees from the LTO’s 2026 Citizen’s Charter.',
    sections: [
      {
        heading: 'Step 1: Student permit',
        text: 'Who can apply: Filipino citizens 16 years old and above who are physically and mentally fit, can read and write in Filipino or English, have no unsettled traffic violation, and have completed the 15-hour Theoretical Driving Course.',
        points: [
          'Accomplished Application for Permits and Licenses (APL) form.',
          'Medical certificate from an LTO-accredited clinic, sent electronically (bring the original and 1 photocopy).',
          'Original and photocopy of one of these: PSA birth certificate, PhilID (National ID), passport, local civil registry birth certificate (where there is no PSA copy), or PSA marriage certificate.',
          'Original and photocopy of any ID with your photo and signature.',
          'Certificate of completion of the 15-hour Theoretical Driving Course (original and photocopy).',
          'Your LTO Client ID.',
          'Under 18: consent from a parent or guardian, with a photocopy of their valid government ID.',
          'If employed: your TIN.',
        ],
        note: 'Fee: ₱250 (₱150 permit fee and ₱100 application fee). The student permit is valid for 1 year, and can be renewed on or before it expires if you are not ready for your license yet.',
      },
      {
        heading: 'Step 2: Non-professional driver’s license',
        text: 'Who can apply: 17 years old and above, holding a student permit for at least 1 month, who passed the Practical Driving Course (from an LTO Driver’s Education Center, LTO-accredited driving school or LTO-accredited TESDA center), have no unsettled traffic violation, and pass the theoretical exam and practical driving test.',
        points: [
          'Accomplished APL form.',
          'Medical certificate from an LTO-accredited clinic, sent electronically (original and 1 photocopy).',
          'Practical Driving Course certificate (original and photocopy).',
          'Your valid student permit.',
          'If you are 17: consent from a parent or guardian, with their valid government ID.',
          'If employed: your TIN.',
        ],
        note: 'Fees: ₱100 application fee, then ₱585 license fee after you pass, for ₱685 in all. If you fail the theoretical exam, you can retake it the next working day. If you fail the practical exam, you can retake it after 7 calendar days, paying the ₱100 application fee again. Both apply only while your student permit is less than 2 years old.',
      },
      {
        heading: 'Renewing your license',
        text: 'You can renew without an exam if your license has not been expired for more than 2 years. You can also renew early if you are leaving the country within 1 year before it expires.',
        points: [
          'Medical certificate from an LTO-accredited clinic, sent electronically.',
          'Your current or old driver’s license card.',
          'Certificate of completion of the Comprehensive Driver’s Education (CDE), for the first renewal of a 5-year license. It is no longer required if your student permit was issued on or after August 3, 2020, or you last renewed on or after October 28, 2021.',
          'If you have 5 to fewer than 40 demerit points: the Driver’s Reorientation Course certificate (10 or more points also requires the theoretical exam).',
        ],
        note: 'Fee: ₱585. Late penalties: ₱75 if expired 1 day to 1 year, ₱150 if more than 1 to 2 years. If it has been expired for more than 2 years, the penalty is ₱225 and you must renew with an exam.',
      },
      {
        heading: 'Before you go',
        points: [
          'Licensing offices are open 8:00 AM to 5:00 PM. If your transaction cannot be finished the same day, you will be asked to come back the next working day.',
          'The LTO lists many accepted government IDs, including PhilID, passport, SSS, UMID, PhilHealth, TIN, postal, voter’s, PRC, Senior Citizen, NCDA (disability) and Solo Parent IDs.',
        ],
      },
    ],
  },
  fil: {
    title: 'Driver’s license sa Pilipinas: student permit, non-professional license, renewal at bayad',
    description:
      'Paano kumuha ng student permit sa LTO (₱250) at non-professional driver’s license (₱685), ang mga driving course at exam na kailangan, at paano mag-renew (₱585) kasama ang multa sa late, mula sa Citizen’s Charter ng LTO.',
    intro:
      'Dalawang hakbang ang pagkuha ng driver’s license sa Land Transportation Office (LTO): student permit muna, saka non-professional license pagkatapos ng training at exam. Narito ang requirements at bayad mula sa 2026 Citizen’s Charter ng LTO.',
    sections: [
      {
        heading: 'Hakbang 1: Student permit',
        text: 'Sino ang puwede: mga mamamayang Pilipino na 16 taong gulang pataas, malusog ang katawan at isip, marunong bumasa at sumulat sa Filipino o English, walang hindi naaayos na traffic violation, at nakatapos ng 15-hour Theoretical Driving Course.',
        points: [
          'Nasagutang Application for Permits and Licenses (APL) form.',
          'Medical certificate mula sa LTO-accredited na klinika, ipinadala nang electronic (dalhin ang orihinal at 1 photocopy).',
          'Orihinal at photocopy ng isa sa mga ito: PSA birth certificate, PhilID (National ID), passport, birth certificate mula sa local civil registry (kung walang kopya ng PSA), o PSA marriage certificate.',
          'Orihinal at photocopy ng kahit anong ID na may litrato at pirma mo.',
          'Certificate of completion ng 15-hour Theoretical Driving Course (orihinal at photocopy).',
          'Ang LTO Client ID mo.',
          'Wala pang 18: pahintulot ng magulang o guardian, kasama ang photocopy ng valid government ID nila.',
          'Kung may trabaho: ang TIN mo.',
        ],
        note: 'Bayad: ₱250 (₱150 permit fee at ₱100 application fee). Valid nang 1 taon ang student permit, at puwedeng i-renew bago o sa araw ng pag-expire kung hindi ka pa handa sa license.',
      },
      {
        heading: 'Hakbang 2: Non-professional driver’s license',
        text: 'Sino ang puwede: 17 taong gulang pataas, may student permit nang hindi bababa sa 1 buwan, pumasa sa Practical Driving Course (mula sa LTO Driver’s Education Center, LTO-accredited na driving school o LTO-accredited na TESDA center), walang hindi naaayos na traffic violation, at pumasa sa theoretical exam at practical driving test.',
        points: [
          'Nasagutang APL form.',
          'Medical certificate mula sa LTO-accredited na klinika, ipinadala nang electronic (orihinal at 1 photocopy).',
          'Practical Driving Course certificate (orihinal at photocopy).',
          'Ang valid na student permit mo.',
          'Kung 17 ka: pahintulot ng magulang o guardian, kasama ang valid government ID nila.',
          'Kung may trabaho: ang TIN mo.',
        ],
        note: 'Bayad: ₱100 application fee, saka ₱585 license fee kapag pumasa, kaya ₱685 lahat. Kapag bumagsak sa theoretical exam, puwedeng umulit sa susunod na working day. Kapag bumagsak sa practical exam, puwedeng umulit pagkalipas ng 7 araw, at magbabayad ulit ng ₱100 application fee. Puwede lang ang dalawang ito habang wala pang 2 taon ang student permit mo.',
      },
      {
        heading: 'Pag-renew ng license',
        text: 'Puwede kang mag-renew nang walang exam kung hindi pa lampas 2 taon mula nang mag-expire ang license mo. Puwede ring mag-renew nang maaga kung aalis ka ng bansa sa loob ng 1 taon bago ito mag-expire.',
        points: [
          'Medical certificate mula sa LTO-accredited na klinika, ipinadala nang electronic.',
          'Ang kasalukuyan o lumang driver’s license card mo.',
          'Certificate of completion ng Comprehensive Driver’s Education (CDE), para sa unang renewal ng 5-year license. Hindi na ito kailangan kung ang student permit mo ay inilabas noong o pagkatapos ng Agosto 3, 2020, o huli kang nag-renew noong o pagkatapos ng Oktubre 28, 2021.',
          'Kung may 5 hanggang wala pang 40 demerit points: certificate ng Driver’s Reorientation Course (kailangan din ang theoretical exam kung 10 o higit pa).',
        ],
        note: 'Bayad: ₱585. Multa sa late: ₱75 kung expired nang 1 araw hanggang 1 taon, ₱150 kung higit 1 hanggang 2 taon. Kung expired nang higit 2 taon, ₱225 ang multa at kailangang mag-renew na may exam.',
      },
      {
        heading: 'Bago pumunta',
        points: [
          'Bukas ang licensing office mula 8:00 AM hanggang 5:00 PM. Kung hindi matatapos ang transaksiyon sa araw na iyon, pababalikin ka sa susunod na working day.',
          'Maraming government ID ang tinatanggap ng LTO, kasama ang PhilID, passport, SSS, UMID, PhilHealth, TIN, postal, voter’s, PRC, Senior Citizen, NCDA (disability) at Solo Parent ID.',
        ],
      },
    ],
  },
};
