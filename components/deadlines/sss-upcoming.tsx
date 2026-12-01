'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/lib/i18n';

// The next few SSS deadlines for self-employed members, computed from today's date in the browser.
// Rule (sss.gov.ph/self-employed): the last day of the month after the applicable month; if that is a
// Saturday or Sunday, the next working day. Holidays can move it further; the note below says so.

type Row = { month: string; due: string; moved: boolean };

function rows(locale: Locale, today: Date): Row[] {
  const lang = locale === 'fil' ? 'fil-PH' : 'en-PH';
  const monthFmt = new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const dayFmt = new Intl.DateTimeFormat(lang, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const out: Row[] = [];
  // Start with the applicable month whose deadline has not passed yet.
  let y = today.getFullYear();
  let m = today.getMonth() - 1; // last month's contribution is due at the end of this month
  for (let k = 0; out.length < 4 && k < 8; k++, m++) {
    const applicable = new Date(Date.UTC(y, m, 1));
    const last = new Date(Date.UTC(applicable.getUTCFullYear(), applicable.getUTCMonth() + 2, 0)); // last day of next month
    const due = new Date(last);
    while (due.getUTCDay() === 0 || due.getUTCDay() === 6) due.setUTCDate(due.getUTCDate() + 1);
    const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    if (due.getTime() < todayUtc) continue;
    out.push({ month: monthFmt.format(applicable), due: dayFmt.format(due), moved: due.getTime() !== last.getTime() });
  }
  return out;
}

export function SssUpcoming({ locale }: { locale: Locale }) {
  const [list, setList] = useState<Row[] | null>(null);
  useEffect(() => setList(rows(locale, new Date())), [locale]);
  const fil = locale === 'fil';
  if (!list) return null;
  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-paper text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-2 font-medium">{fil ? 'Hulog para sa' : 'Contribution for'}</th>
            <th scope="col" className="px-4 py-2 font-medium">{fil ? 'Deadline' : 'Pay by'}</th>
          </tr>
        </thead>
        <tbody>
          {list.map((r) => (
            <tr key={r.month} className="border-t border-border">
              <td className="px-4 py-2.5">{r.month}</td>
              <td className="px-4 py-2.5 font-medium">
                {r.due}
                {r.moved && <span className="ml-1 text-xs font-normal text-muted-foreground">{fil ? '(inilipat mula weekend)' : '(moved from a weekend)'}</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
