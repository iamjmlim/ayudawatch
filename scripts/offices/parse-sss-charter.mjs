// Parses the SSS Citizen's Charter branch directory (pdftotext -table output) into records.
import { readFileSync, writeFileSync } from 'node:fs';

const lines = readFileSync(process.argv[2], 'utf8').replace(/\f/g, '').split(/\r?\n/).filter((l) => l.trim());
const isPhone = (s) => /^\+63\b|^\(?0?\d{2,4}\)?[\s-]?\d{3,4}|^\d{6,}|^\d{4}[\s-]?\d{3,4}/.test(s) && !/[a-z]{3,}/i.test(s.replace(/loc|local/gi, ''));
const isEmailPart = (s) => /@/.test(s) || (/^[a-z0-9.\-]+$/.test(s) && /[a-z]/.test(s)); // emails and their wrapped tails are lowercase

const records = [];
let cur = null;
let division = '';
for (const line of lines) {
  if (/^(SSS Local Branches|Branch\s+Complete Address|\s*Number\s+Address)/.test(line)) continue;
  const segs = [...line.matchAll(/\S+(?: \S+)*/g)].map((m) => ({ col: m.index, text: m[0] }));
  const starts = segs[0]?.col === 0;
  const hasStart = /\+63|@/.test(line);
  // A wrapped email (the previous branch's email not finished yet) continues the same branch.
  const emailUnfinished = cur && !/\.ph$/.test(cur.email.join(''));
  if (starts && hasStart && !emailUnfinished) {
    cur = { name: [], address: [], phone: [], email: [], division };
    records.push(cur);
  }
  if (!cur) continue;
  for (const s of segs) {
    if (s.col === 0) cur.name.push(s.text);
    else if (isEmailPart(s.text) && s.col > 40) cur.email.push(s.text);
    else if (isPhone(s.text) && s.col > 35) cur.phone.push(s.text);
    else cur.address.push(s.text);
  }
}

const out = [];
for (const r of records) {
  const name = r.name.join(' ').replace(/\s+/g, ' ').trim();
  const rec = {
    name,
    address: r.address.join(' ').replace(/\s+/g, ' ').replace(/\s+,/g, ',').trim(),
    phone: r.phone.join(' ').replace(/\s+/g, ' ').replace(/\+63 \((\d+)\) (\d)/g, '+63 ($1) $2').trim(),
    email: r.email.join('').replace(/\s+/g, ''),
  };
  if (/DIVISION|GROUP/.test(name)) {
    division = name;
    rec.kind = 'division';
  }
  out.push({ ...rec, division: rec.kind ? '' : division });
}

// Known layout quirks in the PDF table, checked against the -table text by hand.
for (const r of out) {
  // A phone prefix that drifted into the address column belongs to the phone.
  const stray = r.address.match(/\s*(\+63 \(\d+\))\s*/);
  if (stray) {
    r.address = r.address.replace(stray[0], ' ').replace(/\s+/g, ' ').trim();
    r.phone = `${stray[1]} ${r.phone}`.trim();
  }
  if (r.email === 'bacolodeast@sss.gov.ph') {
    r.name = 'BACOLOD EAST';
    r.address = r.address.replace(/^EAST /, '');
  }
  if (r.email === 'bacolod@sss.gov.ph') {
    r.address = r.address.replace('BRGY. (POB.)', 'BRGY. 17 (POB.)');
    r.phone = r.phone.replace(/^17 /, '');
  }
}
writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
const branches = out.filter((r) => !r.kind);
console.log('records', out.length, 'branches', branches.length, 'divisions', out.length - branches.length);
console.log('missing email', branches.filter((r) => !/@sss\.gov\.ph$/.test(r.email)).map((r) => `${r.name}=${r.email}`).join(' | '));
console.log('missing phone', branches.filter((r) => !r.phone).map((r) => r.name).join(' | '));
console.log('short address', branches.filter((r) => r.address.length < 20).map((r) => `${r.name}=${r.address}`).join(' | '));
