'use client';

import { useId, useState } from 'react';
import { sssMsc } from '@/lib/contributions';
import { monthlyAmortization } from '@/lib/housing-loan';
import type { Locale } from '@/lib/i18n';
import { Field, Result, inputClass, peso, toNumber } from './calc-ui';

// SSS Salary Loan page (read 2026-12-02): one-month loan = average of the 12 latest posted MSCs under the
// Regular SS Program, rounded to the next higher MSC (Regular SS tops out at ₱20,000); two-month loan = twice
// that; 8% a year (10% for renewals after a penalty condonation) on the diminishing balance; 24 equal
// monthly payments; 1% service fee and pro-rated interest deducted from the proceeds.
const REGULAR_SS_MAX = 20_000;
const MONTHS = 24;

const T = {
  en: {
    salary: 'Your average monthly salary in the last 12 months',
    salaryHint: 'We convert it to your SSS monthly salary credit (MSC). Only the Regular SS part, up to ₱20,000, counts for the loan.',
    type: 'Loan type',
    one: 'One-month loan (at least 36 contributions)',
    two: 'Two-month loan (at least 72 contributions)',
    rate: 'Interest rate',
    r8: '8% a year: first loan or normal renewal',
    r10: '10% a year: renewal after a penalty condonation in the last 5 years',
    result: 'Estimated loan amount',
    sub: (msc: string, fee: string, monthly: string) => `Based on a salary credit of ${msc}. SSS deducts a 1% service fee (${fee}) and pro-rated interest from what you receive. You pay about ${monthly} a month for 24 months.`,
    note: 'If you apply for less, SSS lends the lower amount. Any unpaid balance on earlier SSS short-term loans is also deducted from the proceeds.',
    empty: 'Enter your average monthly salary to see an estimate.',
  },
  fil: {
    salary: 'Karaniwang buwanang sahod mo sa huling 12 buwan',
    salaryHint: 'Kino-convert namin ito sa SSS monthly salary credit (MSC) mo. Ang bahaging Regular SS lang, hanggang ₱20,000, ang binibilang sa loan.',
    type: 'Uri ng loan',
    one: 'One-month loan (hindi bababa sa 36 na hulog)',
    two: 'Two-month loan (hindi bababa sa 72 na hulog)',
    rate: 'Interest rate',
    r8: '8% kada taon: unang loan o karaniwang renewal',
    r10: '10% kada taon: renewal matapos ang penalty condonation sa huling 5 taon',
    result: 'Tantiyang halaga ng loan',
    sub: (msc: string, fee: string, monthly: string) => `Batay sa salary credit na ${msc}. Ibabawas ng SSS ang 1% na service fee (${fee}) at pro-rated na interes sa matatanggap mo. Mga ${monthly} ang hulog mo kada buwan sa loob ng 24 na buwan.`,
    note: 'Kung mas maliit ang ia-apply mo, iyon ang ipapautang ng SSS. Ibabawas din sa proceeds ang anumang hindi pa bayad sa mga naunang SSS short-term loan.',
    empty: 'Ilagay ang karaniwang buwanang sahod mo para makita ang tantiya.',
  },
};

export function SssSalaryLoanCalculator({ locale }: { locale: Locale }) {
  const t = T[locale];
  const id = useId();
  const [salary, setSalary] = useState('');
  const [months, setMonths] = useState<1 | 2>(1);
  const [rate, setRate] = useState<8 | 10>(8);

  const s = toNumber(salary);
  const ready = s > 0;
  const msc = ready ? Math.min(sssMsc(s, 'employed'), REGULAR_SS_MAX) : 0;
  const loan = msc * months;
  const monthly = ready ? monthlyAmortization(loan, rate, MONTHS / 12) : 0;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <Field id={`${id}-s`} label={t.salary} hint={t.salaryHint}>
        <input id={`${id}-s`} inputMode="decimal" placeholder="₱" className={inputClass} value={salary} onChange={(e) => setSalary(e.target.value)} />
      </Field>

      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">{t.type}</legend>
        {([1, 2] as const).map((m) => (
          <label key={m} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-border px-4 py-2.5 has-[:checked]:border-primary">
            <input type="radio" name={`${id}-type`} className="size-4 accent-[var(--primary)]" checked={months === m} onChange={() => setMonths(m)} />
            <span>{m === 1 ? t.one : t.two}</span>
          </label>
        ))}
      </fieldset>

      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">{t.rate}</legend>
        {([8, 10] as const).map((r) => (
          <label key={r} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-border px-4 py-2.5 has-[:checked]:border-primary">
            <input type="radio" name={`${id}-rate`} className="size-4 accent-[var(--primary)]" checked={rate === r} onChange={() => setRate(r)} />
            <span>{r === 8 ? t.r8 : t.r10}</span>
          </label>
        ))}
      </fieldset>

      {!ready ? (
        <p className="text-sm text-muted-foreground">{t.empty}</p>
      ) : (
        <Result
          label={t.result}
          value={peso(loan)}
          sub={
            <>
              <p>{t.sub(peso(msc), peso(loan * 0.01), peso(monthly))}</p>
              <p className="mt-2">{t.note}</p>
            </>
          }
        />
      )}
    </div>
  );
}
