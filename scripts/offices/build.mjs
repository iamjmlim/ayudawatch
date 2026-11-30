// Builds lib/offices/offices.json from the official lists saved in scripts/offices/raw/:
//   sss.json                   SSS 2026 Citizen's Charter, Branch Directory (parse-sss-charter.mjs)
//   philhealth-directory.html  https://www.philhealth.gov.ph/about_us/directory/
//   dfa.json                   https://consular.dfa.gov.ph/directory-co/ (read in a browser; the site blocks scripts)
//
//   node scripts/offices/build.mjs
//
// Every office gets a place (a Metro Manila city or a province) from its address. Offices that
// can't be placed are listed so the rules in areas.mjs can be extended.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { CITY_TO_PROVINCE, NCR, PROVINCES } from './areas.mjs';

const RAW = new URL('./raw/', import.meta.url);
const read = (f) => readFileSync(new URL(f, RAW), 'utf8');

// ---------- text helpers ----------
const KEEP_UPPER = new Set(['ARMM', 'KBC', 'SSS', 'GF', 'LGF', 'UGF', 'SM', 'CCP', 'BEPZ', 'DMW', 'NRA', 'CDO', 'EPZA', 'NLEX', 'SLEX', 'ECC', 'CSI', 'JP', 'NE', 'II', 'III', 'IV', 'VI', 'VII', 'VIII', 'IX', 'XI', 'XII', 'XIII', 'BHF', 'MECC', 'FPJ', 'LTO', 'PEZA', 'ABQ', 'AFAB', 'DOLE', 'NHA', 'POEA', 'RTC', 'DFA', 'LHIO', 'PRO', 'CAR', 'NCR', 'BARMM', 'MIMAROPA', 'PSA', 'ERL', 'BPI', 'BDO', 'PNB', 'LBP', 'DBP', 'C3', 'SSIA', 'CM', 'JC', 'ML']);
const SMALL = new Set(['de', 'del', 'ng', 'sa', 'and', 'of', 'cor.', 'cor']);
function titleCase(s) {
  return s
    .toLowerCase()
    .split(/(\s+|(?<=[-/(])|(?=[-/)]))/)
    .map((w, i) => {
      const up = w.toUpperCase();
      if (!/[a-zñ]/.test(w)) return w;
      if (/^\d+(st|nd|rd|th)[.,]?$/.test(w)) return w; // 2nd, 3rd
      if (/^([a-z]\.){1,3}[a-z]?\.?,?$/.test(w)) return up; // J.P., S.T.
      const bare = up.replace(/[.,]$/, '');
      if (KEEP_UPPER.has(bare) || /\d/.test(w) || /&/.test(w)) return up;
      // Short all-consonant tokens are acronyms (KBC), except common abbreviations.
      if (/^[B-DF-HJ-NP-TV-XZ]{2,4}$/.test(bare) && !/[.]/.test(w) && !['BLDG', 'BRGY', 'ST', 'STS', 'FLR', 'PRK', 'HWY', 'HTS', 'BLVD', 'MT', 'DR', 'JR', 'SR', 'BRGYS'].includes(bare)) return up;
      if (i > 0 && SMALL.has(w)) return w;
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join('')
    .replace(/\bMc([a-z])/g, (_, c) => `Mc${c.toUpperCase()}`)
    .replace(/\bSta\./g, 'Sta.')
    .replace(/\bSto\./g, 'Sto.');
}
const clean = (s) => s.replace(/\s+/g, ' ').replace(/\s+,/g, ',').trim();
const slug = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// ---------- place detection ----------
const norm = (s) => ` ${s.toUpperCase().replace(/Ñ/g, 'N').replace(/\s+/g, ' ')} `;
const lastIndex = (hay, re) => {
  let m;
  let at = -1;
  const g = new RegExp(re.source, 'g');
  while ((m = g.exec(hay))) at = m.index;
  return at;
};
const wordRe = (k) => new RegExp(`(?<![A-Z])${k.replace(/Ñ/g, 'N').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Z])`);
// Province names that are also common street or city names: only count them when not followed by these.
const NOT_PROVINCE_AFTER = { QUEZON: / (CITY|AVE|AVENUE|BLVD|BOULEVARD|ST|STREET|BLDG|WING)\b/, RIZAL: / (AVE|AVENUE|ST|STREET|BLVD|BOULEVARD|EXT|MEMORIAL|SHOPPING|PARK)\b/, CAGAYAN: / DE ORO/, AURORA: / (BLVD|BOULEVARD|ST|STREET|AVE|AVENUE)\b/, QUIRINO: / (HIGHWAY|HI-WAY|AVE|AVENUE|ST|STREET)\b/, ISABELA: / CITY/, COTABATO: / CITY/, SAMAR: / (ST|STREET)\b/ };
const NOT_PROVINCE_BEFORE = { RIZAL: /(J\.? ?P\.?|JOSE|DR\.?) $/, COTABATO: /(SOUTH|NORTH) $/, SAMAR: /(EASTERN|NORTHERN|WESTERN) $/, LEYTE: /SOUTHERN $/ };

function placeOf(address) {
  const a = norm(address);
  let best = null;
  for (const [s, , keys] of NCR) for (const k of keys) {
    const i = lastIndex(a, wordRe(k));
    if (i >= 0 && (!best || i > best.i)) best = { i, slug: s };
  }
  if (best) return best.slug;
  for (const [s, name] of [...PROVINCES].sort((x, y) => y[1].length - x[1].length)) {
    const key = name.toUpperCase();
    const re = wordRe(key);
    const g = new RegExp(re.source, 'g');
    let m;
    while ((m = g.exec(a))) {
      const after = a.slice(m.index + key.length);
      const before = a.slice(0, m.index);
      if (NOT_PROVINCE_AFTER[key]?.test(after.slice(0, 14))) continue;
      if (NOT_PROVINCE_BEFORE[key]?.test(before.slice(-12))) continue;
      if (!best || m.index > best.i) best = { i: m.index, slug: s };
    }
  }
  if (best) return best.slug;
  for (const [city, prov] of Object.entries(CITY_TO_PROVINCE)) {
    const i = lastIndex(a, wordRe(city));
    if (i >= 0 && (!best || i > best.i)) best = { i, slug: prov };
  }
  return best?.slug ?? null;
}

// ---------- SSS ----------
const offices = [];
for (const r of JSON.parse(read('sss.json'))) {
  if (r.kind) continue; // division and operations-group offices are administrative
  const name = titleCase(r.name.replace(/- /g, '-').replace(/ -/g, '-'));
  offices.push({
    agency: 'sss',
    name: `SSS ${name}`,
    type: 'branch',
    address: titleCase(clean(r.address)),
    phones: r.phone ? [clean(r.phone)] : [],
    emails: [{ email: r.email.toLowerCase() }],
  });
}

// ---------- PhilHealth ----------
const TYPE = (t) => {
  const s = t.toLowerCase();
  if (s.includes('regional')) return 'regional-office';
  if (s.includes('local health insurance')) return 'lhio';
  if (s.includes('satellite')) return 'satellite-office';
  if (s.includes('express')) return 'philhealth-express';
  if (s.includes('service desk')) return 'service-desk';
  if (s.includes('business center')) return 'business-center';
  if (s.includes('one stop')) return 'one-stop-center';
  if (s.includes('branch')) return 'branch-office';
  return 'office';
};
const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8217;|&rsquo;|â€™/g, '’')
    .replace(/&ntilde;/g, 'ñ')
    .replace(/&Ntilde;/g, 'Ñ')
    .replace(/<[^>]+>/g, '');
const html = read('philhealth-directory.html');
for (const block of html.split(/<div class="pro[^"]*">/).slice(1)) {
  const region = decode(block.match(/<h2>([\s\S]*?)<\/h2>/)?.[1] ?? '').trim();
  let type = '';
  let name = '';
  for (const m of block.matchAll(/<h4>([\s\S]*?)<\/h4>|<h6>([\s\S]*?)<\/h6>|<p class="address">([\s\S]*?)<\/p>/g)) {
    if (m[1] !== undefined) {
      type = decode(m[1]).trim();
      name = '';
    } else if (m[2] !== undefined) name = decode(m[2]).trim();
    else {
      const parts = m[3].split(/<br\s*\/?>/i).map((p) => clean(decode(p))).filter(Boolean);
      const emailParts = parts.filter((p) => /@/.test(p));
      const phoneParts = parts.filter((p) => !/@/.test(p) && /\(\d|\d{3}[\s-]\d{3,4}|^0\d{3}/.test(p) && !/[a-z]{4,}/i.test(p.replace(/loc(al)?/gi, '')));
      let addr = parts.filter((p) => !emailParts.includes(p) && !phoneParts.includes(p)).join(', ');
      // Some entries end with their schedule ("Office hours: Mon-Fri 8am-5pm", "Open every 4th Wednesday").
      const hours = [];
      const sched = addr.match(/,?\s*((?:Office hours:|Open every|Every|Schedule:)[\s\S]*)$/i);
      if (sched) {
        hours.push(clean(sched[1].replace(/^Office hours:\s*/i, '')));
        addr = addr.slice(0, sched.index);
      }
      const t = TYPE(type);
      offices.push({
        agency: 'philhealth',
        name: name || region,
        type: t,
        ...(hours.length ? { hours } : {}),
        address: clean(addr).replace(/,,+/g, ',').replace(/,\s*$/, ''),
        phones: phoneParts,
        emails: emailParts.flatMap((p) => p.split(/[;,/\s]+/)).filter((e) => /@/.test(e)).map((email) => ({ email })),
        region,
      });
      name = '';
    }
  }
}

// ---------- DFA ----------
for (const r of JSON.parse(read('dfa.json'))) {
  let address = r.a;
  const emails = r.e.map((x) => {
    const [label, email] = x.includes('|') ? x.split('|') : ['', x];
    return { email, ...(label ? { label } : {}) };
  });
  // One office lists its email inside the address paragraph.
  const inAddr = address.match(/,?\s*\(([^)]+)\)\s*(\S+@\S+)$/);
  if (inAddr) {
    address = address.slice(0, inAddr.index);
    emails.push({ email: inAddr[2], label: inAddr[1] });
  }
  offices.push({
    agency: 'dfa',
    name: `DFA ${titleCase(r.n)}`,
    type: 'consular-office',
    address: clean(address),
    phones: [clean(r.p)],
    emails,
    hours: r.h,
    map: r.m,
  });
}

// ---------- places, ids, checks ----------
const ids = new Set();
const unplaced = [];
for (const o of offices) {
  o.place = placeOf(o.address) ?? placeOf(o.name);
  if (!o.place) unplaced.push(`${o.agency}: ${o.name} | ${o.address}`);
  let id = slug(`${o.agency} ${o.name.replace(/^(SSS|DFA) /, '')}`);
  while (ids.has(id)) id += '-2';
  ids.add(id);
  o.id = id;
  delete o.region;
}

const PLACES = [
  ...NCR.map(([s, name]) => ({ slug: s, name, group: 'Metro Manila' })),
  ...PROVINCES.map(([s, name, group]) => ({ slug: s, name, group })),
].filter((p) => offices.some((o) => o.place === p.slug));

mkdirSync(new URL('../../lib/offices/', import.meta.url), { recursive: true });
writeFileSync(new URL('../../lib/offices/offices.json', import.meta.url), JSON.stringify({ places: PLACES, offices }, null, 1) + '\n');

const by = (k) => offices.reduce((m, o) => ((m[o[k]] = (m[o[k]] ?? 0) + 1), m), {});
console.log('offices', offices.length, by('agency'));
console.log('places with offices', PLACES.length);
console.log('unplaced', unplaced.length);
for (const u of unplaced) console.log('  ', u);
