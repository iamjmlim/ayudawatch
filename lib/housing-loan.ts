// Pag-IBIG housing loan rates, read 2026-12-02 from the Regular Housing Loan page (rate images "until
// December 31, 2026") and the Affordable Housing Loan page. The amortization formula reproduces
// Pag-IBIG's own sample: ₱950,000 at 3% for 30 years = ₱4,005.24 a month.

export const HOUSING_LOAN_CHECKED_ON = '2026-12-02';

export const HOUSING_LOAN_SOURCES = [
  { name: 'Pag-IBIG Fund: Regular Housing Loan and interest rates', url: 'https://www.pagibigfund.gov.ph/Availmentofnewloan.html' },
  { name: 'Pag-IBIG Fund: Affordable Housing Loan', url: 'https://www.pagibigfund.gov.ph/AffordableHousingLoan.html' },
];

export const HOUSING_LOAN_MAX = 10_000_000;
export const HOUSING_LOAN_MAX_YEARS = 30;

export type HousingRate = { id: string; rate: number; en: string; fil: string };

export const HOUSING_RATES: HousingRate[] = [
  { id: 'promo-low', rate: 4.5, en: '4.5% promo: loans up to ₱4.9M (first 3 years)', fil: '4.5% promo: loan hanggang ₱4.9M (unang 3 taon)' },
  { id: 'promo-high', rate: 5.75, en: '5.75% promo: loans over ₱4.9M to ₱10M (first 3 years)', fil: '5.75% promo: loan na lampas ₱4.9M hanggang ₱10M (unang 3 taon)' },
  { id: 'affordable', rate: 3, en: '3% Affordable Housing Loan: socialized homes (first 5 years)', fil: '3% Affordable Housing Loan: socialized na bahay (unang 5 taon)' },
  { id: 'r5', rate: 6.5, en: '6.5%: rate fixed for 5 years', fil: '6.5%: nakapirmi ang rate nang 5 taon' },
  { id: 'r10', rate: 7.125, en: '7.125%: rate fixed for 10 years', fil: '7.125%: nakapirmi ang rate nang 10 taon' },
  { id: 'r15', rate: 7.75, en: '7.75%: rate fixed for 15 years', fil: '7.75%: nakapirmi ang rate nang 15 taon' },
  { id: 'r20', rate: 8.5, en: '8.5%: rate fixed for 20 years', fil: '8.5%: nakapirmi ang rate nang 20 taon' },
  { id: 'r25', rate: 9.125, en: '9.125%: rate fixed for 25 years', fil: '9.125%: nakapirmi ang rate nang 25 taon' },
  { id: 'r30', rate: 9.75, en: '9.75%: rate fixed for 30 years', fil: '9.75%: nakapirmi ang rate nang 30 taon' },
];

/** Monthly amortization (principal and interest only, before insurance). */
export function monthlyAmortization(principal: number, annualRatePct: number, years: number): number {
  const n = years * 12;
  const i = annualRatePct / 1200;
  if (i === 0) return principal / n;
  return (principal * i) / (1 - Math.pow(1 + i, -n));
}
