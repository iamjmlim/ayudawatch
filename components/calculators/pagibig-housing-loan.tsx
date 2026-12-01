'use client';

import { useId, useState } from 'react';
import { HOUSING_LOAN_MAX, HOUSING_LOAN_MAX_YEARS, HOUSING_RATES, monthlyAmortization } from '@/lib/housing-loan';
import type { Locale } from '@/lib/i18n';
import { Field, Result, inputClass, peso, toNumber } from './calc-ui';

const T = {
  en: {
    amount: 'Loan amount',
    amountHint: 'Pag-IBIG lends up to ₱10,000,000 per member.',
    tooHigh: 'The most Pag-IBIG lends is ₱10,000,000.',
    years: 'Loan term (years)',
    yearsHint: 'Up to 30 years, and you must be no older than 70 when the loan ends.',
    badYears: 'Enter 1 to 30 years.',
    rate: 'Interest rate',
    rateHint: 'Rates until December 31, 2026. Promo rates apply to the first 3 years only, then your loan is repriced.',
    custom: 'Custom rate (%)',
    result: 'Estimated monthly amortization',
    sub: (total: string, interest: string, years: number) => `Over ${years} years you would pay ${total} in total, of which ${interest} is interest, if the rate stayed the same.`,
    note:
      'This is principal and interest only. Pag-IBIG adds mortgage redemption and fire insurance, and sets aside one month’s amortization as a Housing Loan Reserve Payment when the loan is released. Your actual loan amount also depends on your income, the property’s appraised value and Pag-IBIG’s evaluation.',
    empty: 'Enter a loan amount and term to see an estimate.',
  },
  fil: {
    amount: 'Halaga ng loan',
    amountHint: 'Nagpapautang ang Pag-IBIG nang hanggang ₱10,000,000 kada miyembro.',
    tooHigh: '₱10,000,000 ang pinakamalaking ipinapautang ng Pag-IBIG.',
    years: 'Tagal ng loan (taon)',
    yearsHint: 'Hanggang 30 taon, at hindi ka dapat lalampas sa 70 taong gulang pagtatapos ng loan.',
    badYears: 'Maglagay ng 1 hanggang 30 taon.',
    rate: 'Interest rate',
    rateHint: 'Mga rate hanggang Disyembre 31, 2026. Sa unang 3 taon lang ang promo rate, saka ire-reprice ang loan mo.',
    custom: 'Sariling rate (%)',
    result: 'Tantiyang buwanang hulog (amortization)',
    sub: (total: string, interest: string, years: number) => `Sa loob ng ${years} taon, ${total} ang kabuuang babayaran mo, at ${interest} dito ay interes, kung hindi magbabago ang rate.`,
    note:
      'Principal at interes lang ito. Nagdadagdag ang Pag-IBIG ng mortgage redemption at fire insurance, at nagtatabi ng isang buwang hulog bilang Housing Loan Reserve Payment pag-release ng loan. Nakadepende rin ang aktuwal na halaga ng loan mo sa kita mo, sa appraised value ng property at sa pagsusuri ng Pag-IBIG.',
    empty: 'Maglagay ng halaga at tagal ng loan para makita ang tantiya.',
  },
};

export function PagibigHousingLoanCalculator({ locale }: { locale: Locale }) {
  const t = T[locale];
  const id = useId();
  const [amount, setAmount] = useState('');
  const [years, setYears] = useState('30');
  const [rateId, setRateId] = useState(HOUSING_RATES[0].id);
  const [customRate, setCustomRate] = useState('');

  const p = toNumber(amount);
  const y = toNumber(years);
  const rate = rateId === 'custom' ? toNumber(customRate) : (HOUSING_RATES.find((r) => r.id === rateId)?.rate ?? NaN);
  const amountOk = Number.isNaN(p) || p <= HOUSING_LOAN_MAX;
  const yearsOk = Number.isNaN(y) || (Number.isInteger(y) && y >= 1 && y <= HOUSING_LOAN_MAX_YEARS);
  const ready = p > 0 && amountOk && y >= 1 && yearsOk && rate >= 0 && Number.isFinite(rate);
  const monthly = ready ? monthlyAmortization(p, rate, y) : 0;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-a`} label={t.amount} hint={amountOk ? t.amountHint : t.tooHigh}>
          <input id={`${id}-a`} inputMode="decimal" placeholder="₱" className={inputClass} value={amount} onChange={(e) => setAmount(e.target.value)} aria-invalid={!amountOk} />
        </Field>
        <Field id={`${id}-y`} label={t.years} hint={yearsOk ? t.yearsHint : t.badYears}>
          <input id={`${id}-y`} inputMode="numeric" className={inputClass} value={years} onChange={(e) => setYears(e.target.value)} aria-invalid={!yearsOk} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-r`} label={t.rate} hint={t.rateHint}>
          <select id={`${id}-r`} className={inputClass} value={rateId} onChange={(e) => setRateId(e.target.value)}>
            {HOUSING_RATES.map((r) => (
              <option key={r.id} value={r.id}>
                {r[locale]}
              </option>
            ))}
            <option value="custom">{t.custom}</option>
          </select>
        </Field>
        {rateId === 'custom' && (
          <Field id={`${id}-c`} label={t.custom}>
            <input id={`${id}-c`} inputMode="decimal" placeholder="%" className={inputClass} value={customRate} onChange={(e) => setCustomRate(e.target.value)} />
          </Field>
        )}
      </div>

      {!ready ? (
        <p className="text-sm text-muted-foreground">{t.empty}</p>
      ) : (
        <Result
          label={t.result}
          value={peso(monthly)}
          sub={
            <>
              <p>{t.sub(peso(monthly * y * 12), peso(monthly * y * 12 - p), y)}</p>
              <p className="mt-2">{t.note}</p>
            </>
          }
        />
      )}
    </div>
  );
}
