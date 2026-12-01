import type { Guide } from './types';
import { LABOR_CODE_SOURCE } from '../labor.ts';

// Sources (read 2026-12-02): R.A. 8187 (Paternity Leave Act) on the Official Gazette; the SSS Maternity
// Benefit page (as in the sss-maternity-benefit guide); the Revised IRR of the Solo Parents Welfare Act
// (Sections 22 to 25, as in the solo-parent guide); and Labor Code Art. 95 (service incentive leave).
export const leaveBenefitsGuide: Guide = {
  slug: 'leave-benefits',
  category: 'trabaho',
  checkedOn: '2026-12-02',
  sources: [
    { name: 'Official Gazette: Republic Act No. 8187 (Paternity Leave Act of 1996)', url: 'https://www.officialgazette.gov.ph/1996/06/11/republic-act-no-8187/' },
    { name: 'SSS: Maternity Benefit', url: 'https://www.sss.gov.ph/maternity-benefit/' },
    {
      name: 'Official Gazette: Revised IRR of the Solo Parents Welfare Act, as amended by R.A. 11861',
      url: 'https://www.officialgazette.gov.ph/2022/09/29/revised-implementing-rules-and-regulations-rirr-of-republic-act-no-8972-r-a-no-8972-or-the-solo-parents-welfare-act-of-2000/',
    },
    LABOR_CODE_SOURCE,
  ],
  en: {
    title: 'Maternity, paternity, solo parent and service incentive leave in the Philippines',
    description:
      'How many days of leave the law gives you: 105 days of maternity leave, 7 days of paternity leave, 7 days of solo parent leave, and 5 days of service incentive leave, with who qualifies for each.',
    intro:
      'Philippine law sets a minimum number of paid leave days for workers in specific situations. Your employer can give more, never less. Here is what each law provides.',
    sections: [
      {
        heading: 'Maternity leave: 105 days',
        points: [
          '105 days for a live birth, normal or caesarean; 120 days for qualified solo parents; 60 days for miscarriage or emergency termination of pregnancy.',
          'SSS pays the maternity benefit if you have at least 3 monthly contributions in the 12 months before the semester of your delivery. Employed members also get a salary differential from the employer, with some exemptions.',
          'You can give up to 7 days of your leave to the child’s father, married or not, or to a qualified alternate caregiver. Your own leave is reduced by the same number of days.',
        ],
        note: 'The SSS maternity guide has the full rules, documents and how to apply.',
      },
      {
        heading: 'Paternity leave: 7 days with full pay',
        points: [
          'Every married male employee, in private or government work, gets 7 days of paternity leave with full pay.',
          'It covers the first 4 deliveries of his legitimate spouse with whom he lives. A miscarriage counts as a delivery.',
          'He must tell his employer about his wife’s pregnancy and the expected delivery date.',
        ],
        note: 'Employers that violate the law can be fined up to ₱25,000 or face 30 days to 6 months in prison.',
      },
      {
        heading: 'Solo parent leave: up to 7 working days a year',
        points: [
          'Solo parents in private or government work get up to 7 working days of paid parental leave every year, on top of other leave.',
          'You need at least 6 months of service, to notify your employer within a reasonable time, and a valid Solo Parent ID.',
          'Unused leave is not converted to cash unless you and your employer agreed to it beforehand.',
        ],
      },
      {
        heading: 'Service incentive leave: 5 days a year',
        points: [
          'Every employee with at least one year of service gets 5 days of service incentive leave with pay every year.',
          'It does not apply if you already get at least 5 days of paid vacation leave, or if you work in an establishment that regularly employs fewer than 10 employees, or one exempted by the Secretary of Labor.',
        ],
      },
    ],
  },
  fil: {
    title: 'Maternity, paternity, solo parent at service incentive leave sa Pilipinas',
    description:
      'Ilang araw ng leave ang ibinibigay ng batas: 105 araw na maternity leave, 7 araw na paternity leave, 7 araw na solo parent leave, at 5 araw na service incentive leave, at kung sino ang qualified sa bawat isa.',
    intro:
      'May itinakdang minimum na bilang ng bayad na leave ang batas para sa mga manggagawa sa ilang sitwasyon. Puwedeng magbigay ng higit ang employer, hindi kailanman kulang. Narito ang ibinibigay ng bawat batas.',
    sections: [
      {
        heading: 'Maternity leave: 105 araw',
        points: [
          '105 araw sa live birth, normal man o caesarean; 120 araw sa qualified na solo parent; 60 araw sa miscarriage o emergency termination of pregnancy.',
          'Babayaran ng SSS ang maternity benefit kung may hindi bababa sa 3 buwanang hulog ka sa 12 buwan bago ang semester ng panganganak. May salary differential din mula sa employer ang mga empleyado, maliban sa ilang exemption.',
          'Puwede mong ibigay ang hanggang 7 araw ng leave mo sa ama ng bata, kasal man o hindi, o sa qualified na alternate caregiver. Mababawasan ang sarili mong leave ng parehong bilang ng araw.',
        ],
        note: 'Nasa gabay sa SSS maternity ang buong patakaran, mga dokumento at paano mag-apply.',
      },
      {
        heading: 'Paternity leave: 7 araw na may buong bayad',
        points: [
          'Bawat kasal na lalaking empleyado, sa pribado o gobyerno, ay may 7 araw na paternity leave na may buong bayad.',
          'Sakop nito ang unang 4 na panganganak ng kanyang legal na asawa na kasama niyang nakatira. Kasama ang miscarriage bilang panganganak.',
          'Dapat niyang abisuhan ang employer tungkol sa pagbubuntis ng asawa at sa inaasahang petsa ng panganganak.',
        ],
        note: 'Puwedeng pagmultahin nang hanggang ₱25,000 o makulong nang 30 araw hanggang 6 na buwan ang lalabag na employer.',
      },
      {
        heading: 'Solo parent leave: hanggang 7 working days kada taon',
        points: [
          'May hanggang 7 working days na bayad na parental leave kada taon ang mga solo parent sa pribado o gobyerno, bukod pa sa ibang leave.',
          'Kailangan ng hindi bababa sa 6 na buwang serbisyo, abisuhan ang employer sa makatwirang panahon, at valid na Solo Parent ID.',
          'Hindi ginagawang cash ang hindi nagamit na leave maliban kung napagkasunduan ninyo ng employer bago pa.',
        ],
      },
      {
        heading: 'Service incentive leave: 5 araw kada taon',
        points: [
          'Bawat empleyadong may hindi bababa sa isang taong serbisyo ay may 5 araw na service incentive leave na may bayad kada taon.',
          'Hindi ito sakop kung may 5 araw o higit ka nang bayad na vacation leave, o kung nagtatrabaho ka sa establisimyentong karaniwang may mas mababa sa 10 empleyado, o sa exempted ng Secretary of Labor.',
        ],
      },
    ],
  },
};
