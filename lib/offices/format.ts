// Formatting helpers for office contact details (no data imports, so they can be tested on their own).

/** Phone numbers in a contact line, for tap-to-call links. */
export function dialable(line: string): { label: string; tel: string }[] {
  const out: { label: string; tel: string }[] = [];
  for (const m of line.matchAll(/(\+63\s*)?(\(?0?\d{2,4}\)?[\s-]?)?\d{3,4}[\s-]?\d{3,4}(?:[\s-]?\d{3,4})?/g)) {
    const raw = m[0].trim();
    const digits = raw.replace(/\D/g, '');
    if (digits.length < 7) continue;
    let national: string;
    if (raw.startsWith('+63')) national = digits.slice(2).replace(/^0/, ''); // "+63 (02) 8…" → "28…"
    else if (digits.startsWith('0')) national = digits.slice(1);
    else if (digits.length === 8) national = `2${digits}`; // Metro Manila landline written without (02)
    else continue; // a short local number without its area code can't be dialed reliably
    if (national.length < 9) continue;
    out.push({ label: raw, tel: `+63${national}` });
  }
  return out;
}

