import type { CategorySlug } from '../i18n';
import { holidayPayGuide } from './holiday-pay.ts';
import { nationalIdGuide } from './national-id.ts';
import { nbiClearanceGuide } from './nbi-clearance.ts';
import { passportGuide } from './passport.ts';
import { psaBirthCertificateGuide } from './psa-birth-certificate.ts';
import { policeClearanceGuide } from './police-clearance.ts';
import { tinGuide } from './tin.ts';
import { driversLicenseGuide } from './drivers-license.ts';
import { dswdAicsGuide } from './dswd-aics.ts';
import { fourPsGuide } from './4ps.ts';
import { tupadGuide } from './tupad.ts';
import { pagibigMplGuide } from './pagibig-mpl.ts';
import { owwaBenefitsGuide } from './owwa-benefits.ts';
import { sssOfwGuide } from './sss-ofw.ts';
import { seniorCitizenBenefitsGuide } from './senior-citizen-benefits.ts';
import { pwdIdBenefitsGuide } from './pwd-id-benefits.ts';
import { soloParentGuide } from './solo-parent.ts';
import { sssNumberRegistrationGuide } from './sss-number-registration.ts';
import { philhealthRegistrationGuide } from './philhealth-registration.ts';
import { pagibigRegistrationGuide } from './pagibig-registration.ts';
import { pagibigHousingLoanGuide } from './pagibig-housing-loan.ts';
import { minimumWageGuide } from './minimum-wage.ts';
import { pagibigMp2 } from './pagibig-mp2.ts';
import { philhealthSeniorCitizens } from './philhealth-senior-citizens.ts';
import { retirementPayGuide } from './retirement-pay.ts';
import { separationPayGuide } from './separation-pay.ts';
import { sssCalamityLoan } from './sss-calamity-loan.ts';
import { sssDeathBenefit } from './sss-death-benefit.ts';
import { sssDisabilityBenefit } from './sss-disability-benefit.ts';
import { sssVoluntaryMember } from './sss-voluntary-member.ts';
import { sssFuneralBenefit } from './sss-funeral-benefit.ts';
import { sssMaternityBenefit } from './sss-maternity-benefit.ts';
import { sssRetirementBenefit } from './sss-retirement-benefit.ts';
import { sssSalaryLoan } from './sss-salary-loan.ts';
import { sssSicknessBenefit } from './sss-sickness-benefit.ts';
import { sssUnemploymentBenefit } from './sss-unemployment-benefit.ts';
import { thirteenthMonthPay } from './thirteenth-month-pay.ts';
import { leaveBenefitsGuide } from './leave-benefits.ts';
import { sssPensionLoanGuide } from './sss-pension-loan.ts';
import { gsisMplFlexGuide } from './gsis-mpl-flex.ts';
import { collegeFreeTuitionGuide } from './college-free-tuition.ts';
import { psaMarriageCenomarGuide } from './psa-marriage-cenomar.ts';
import { dtiBusinessNameGuide } from './dti-business-name.ts';
import { dostScholarshipGuide } from './dost-scholarship.ts';
import { philhealthYakapGuide } from './philhealth-yakap.ts';
import { birthCertificateCorrectionGuide } from './birth-certificate-correction.ts';
import { prcLicenseRenewalGuide } from './prc-license-renewal.ts';
import { avoidScamsGuide } from './avoid-scams.ts';
import type { Guide } from './types.ts';

export type { Guide, GuideSection, GuideText } from './types.ts';

// Add new guides here. Order = order on the Guides page.
export const GUIDES: Guide[] = [
  thirteenthMonthPay, // first while 13th month pay season lasts (Dec 24 deadline)
  holidayPayGuide, // second: December holidays
  sssSalaryLoan,
  sssRetirementBenefit,
  sssSicknessBenefit,
  sssMaternityBenefit,
  sssUnemploymentBenefit,
  sssFuneralBenefit,
  sssCalamityLoan,
  sssDisabilityBenefit,
  sssDeathBenefit,
  sssVoluntaryMember,
  philhealthSeniorCitizens,
  pagibigMp2,
  separationPayGuide,
  retirementPayGuide,
  passportGuide,
  nationalIdGuide,
  nbiClearanceGuide,
  psaBirthCertificateGuide,
  policeClearanceGuide,
  tinGuide,
  driversLicenseGuide,
  dswdAicsGuide,
  fourPsGuide,
  tupadGuide,
  pagibigMplGuide,
  owwaBenefitsGuide,
  sssOfwGuide,
  seniorCitizenBenefitsGuide,
  pwdIdBenefitsGuide,
  soloParentGuide,
  sssNumberRegistrationGuide,
  philhealthRegistrationGuide,
  pagibigRegistrationGuide,
  pagibigHousingLoanGuide,
  minimumWageGuide,
  leaveBenefitsGuide,
  sssPensionLoanGuide,
  gsisMplFlexGuide,
  collegeFreeTuitionGuide,
  psaMarriageCenomarGuide,
  dtiBusinessNameGuide,
  dostScholarshipGuide,
  philhealthYakapGuide,
  birthCertificateCorrectionGuide,
  prcLicenseRenewalGuide,
  avoidScamsGuide,
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function guidesFor(category: CategorySlug): Guide[] {
  return GUIDES.filter((g) => g.category === category);
}
