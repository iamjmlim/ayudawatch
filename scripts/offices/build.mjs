// Builds lib/offices/offices.json from the official lists saved in scripts/offices/raw/:
//   sss.json                   SSS 2026 Citizen's Charter, Branch Directory (parse-sss-charter.mjs)
//   philhealth-directory.html  https://www.philhealth.gov.ph/about_us/directory/
//   dfa.json                   https://consular.dfa.gov.ph/directory-co/ (read in a browser; the site blocks scripts)
//   bir-rdo.json               https://www.bir.gov.ph/contactus, Regional/District Offices (saved from the page in a browser)
//   nbi.kml                    NBI Clearance Map on https://nbi.gov.ph/clearance-office-locator/
//   psa-crs.json               PSA CRS outlet pages, psa.gov.ph/directory/census-serbilis-center-* (saved in a browser)
//   lto.json                   LTO regional directory tables, https://lto.gov.ph/directory/ (saved in a browser)
//   gsis.json                  https://www.gsis.gov.ph/contact-gsis/, "List of All GSIS Branches and Extension Offices" (as of June 16, 2025)
//   pagibig.json               https://www.pagibigfund.gov.ph/branches.html (the branch locator's store list, saved in a browser)
//   dswd.json                  https://www.dswd.gov.ph/directory-fo/ (DSWD Field Offices, read in a browser)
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
  // A Metro Manila match wins unless a province name comes later in the address (e.g. "Sampaloc, San Rafael, Bulacan").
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

// ---------- BIR ----------
// bir-rdo.json: the "Regional/District Offices" directory on https://www.bir.gov.ph/contactus, one entry per
// revenue region (text as shown on the page). Staff names are left out; only office details are kept.
const PHONE = /\(?\+?\d{0,3}\)?\s*\(?0?\d{1,4}\)?[\s-]*\d{3,4}[\s-]*\d{2,4}(?:[\s-]*\d{2})?/g;
for (const text of Object.values(JSON.parse(read('bir-rdo.json')))) {
  const body = text.slice(text.search(/REVENUE DISTRICT OFFICES/i));
  for (const part of body.split(/(?=Revenue District Office No\.)/i).slice(1)) {
    const lines = part.split('\n').map((l) => l.trim()).filter(Boolean);
    const m = lines[0].match(/Revenue District Office No\.\s*([\dA-Z]+)\s*[-–]?\s*(.*)$/i);
    if (!m) continue;
    const address = clean(part.match(/Office Address\s*:?\s*([^\n]+)/i)?.[1] ?? '');
    const reg = [...part.matchAll(/([\w.\-]+@bir\.gov\.ph)/gi)].map((x) => x[1].toLowerCase()).find((e) => /css/.test(e));
    const phones = [];
    for (const l of lines) {
      if (/@|Office Address|Area of Jurisdiction/i.test(l)) continue;
      for (const n of l.match(PHONE) ?? []) {
        const num = clean(n);
        if (num.replace(/\D/g, '').length >= 7 && !phones.includes(num)) phones.push(num);
      }
    }
    const ji = part.search(/Area of Jurisdiction/i);
    const covers = ji >= 0 ? clean(part.slice(ji).replace(/Area of Jurisdiction\s*:?/i, '')).replace(/^[-–]\s*/, '') : '';
    offices.push({
      agency: 'bir',
      name: `BIR RDO ${m[1]}, ${clean(m[2])}`,
      type: 'rdo',
      address,
      phones: phones.slice(0, 4),
      emails: reg ? [{ email: reg, label: 'taxpayer registration' }] : [],
      ...(covers ? { covers } : {}),
    });
  }
}

// ---------- NBI ----------
// nbi.kml: the NBI Clearance Map embedded on https://nbi.gov.ph/clearance-office-locator/ (Google My Maps
// export). Only sites marked as clearance locations are kept. The map lists no phone numbers.
const kml = read('nbi.kml');
const xml = (s) => s.replace(/&amp;/g, '&').replace(/&apos;|&#39;/g, '’').replace(/&quot;/g, '"').trim();
for (const pm of kml.matchAll(/<Placemark>([\s\S]*?)<\/Placemark>/g)) {
  const p = pm[1];
  const field = (n) => xml(p.match(new RegExp(`<Data name="${n}">\\s*<value>([\\s\\S]*?)</value>`))?.[1] ?? '');
  if (!/^yes$/i.test(field('Clearance_Location'))) continue;
  const name = xml(p.match(/<name>([\s\S]*?)<\/name>/)?.[1] ?? '');
  offices.push({
    agency: 'nbi',
    name: /^NBI\b/i.test(name) ? name : `NBI ${name}`,
    type: /district/i.test(field('Office_Type')) ? 'nbi-district-office' : 'nbi-clearance-center',
    address: clean(field('Address')),
    phones: [],
    emails: [],
  });
}

// ---------- PSA ----------
// psa-crs.json: the PSA Civil Registry System (CRS) outlet pages on psa.gov.ph/directory/census-serbilis-center-*
// (Metro Manila, Luzon, Visayas, Mindanao), saved from the pages in a browser. Each entry is: outlet name,
// head of office (left out), phone lines, address.
for (const text of Object.values(JSON.parse(read('psa-crs.json')))) {
  for (const entry of text.split(/\n?\t/).slice(1)) {
    const lines = [];
    for (const l of entry.split('\n').map((x) => x.trim())) {
      if (/^PSA (CENTRAL|FIELD) OFFICES/.test(l)) break;
      if (l) lines.push(l);
    }
    if (lines.length < 3) continue;
    const phoneLines = lines.filter((l) => /^(Telephone|Mobile|Tel|Fax)/i.test(l));
    const address = lines.slice(2).filter((l) => !phoneLines.includes(l)).at(-1) ?? '';
    const phones = phoneLines.flatMap((l) => l.replace(/(Telephone|Mobile Number|Fax)\s*:/gi, '|').split('|')).map(clean).filter(Boolean);
    offices.push({
      agency: 'psa',
      name: /^PSA\b/i.test(lines[0]) ? titleCase(lines[0]) : `PSA ${titleCase(lines[0])}`,
      type: 'crs-outlet',
      address: clean(address),
      phones,
      emails: [],
    });
  }
}

// ---------- LTO ----------
// lto.json: the regional directory tables on https://lto.gov.ph/directory/, saved from the page in a browser.
// Only public-facing offices are kept (district, extension and licensing offices, license renewal offices).
// Emails are left out: the page hides them behind Cloudflare's email protection. Central Visayas rows were
// re-read separately (its header says "Office Addres"). Rows whose table has no
// address column (the address cell holds an email) are skipped. Chiefs' names are not used.
for (const r of JSON.parse(read('lto.json'))) {
  if (!/(district office|extension office|licensing center|licensing extension|renewal office|dlro)/i.test(r.n)) continue;
  if (!r.a || /@|protected/.test(r.a)) continue;
  const name = clean(r.n);
  offices.push({
    agency: 'lto',
    name: /^LTO\b/i.test(name) ? titleCase(name) : `LTO ${/^[A-Z0-9 ,.'()-]+$/.test(name) ? titleCase(name) : name}`,
    type: /licens|renewal|dlro/i.test(name) ? 'lto-licensing' : /extension/i.test(name) ? 'lto-extension' : 'lto-district',
    address: clean(r.a),
    phones: r.p ? [clean(r.p)] : [],
    emails: [],
  });
}

// ---------- GSIS ----------
// gsis.json: the GSIS branch and extension office list on the Contact Us page. Staff names are left out.
for (const r of JSON.parse(read('gsis.json'))) {
  offices.push({
    agency: 'gsis',
    name: `GSIS ${r.n}`,
    type: 'gsis-office',
    address: clean(r.a),
    phones: r.p ? [clean(r.p)] : [],
    emails: r.e.split(/,\s*/).filter(Boolean).map((email) => ({ email })),
    ...(r.c ? { covers: clean(r.c) } : {}),
  });
}

// ---------- DSWD ----------
// dswd.json: DSWD Field Offices directory (one per region; BARMM has none). Staff names are left out, and a
// phone line the page repeats from another office is left blank.
for (const r of JSON.parse(read('dswd.json'))) {
  offices.push({
    agency: 'dswd',
    name: `DSWD ${r.n}`,
    type: 'dswd-field-office',
    address: clean(r.a),
    phones: r.p ? [clean(r.p)] : [],
    emails: [],
  });
}

// ---------- Pag-IBIG ----------
// pagibig.json: every store in the Pag-IBIG branch locator. Overseas offices and an internal technical
// support office are left out. The locator gives coordinates, used for the map link.
const PAGIBIG_TYPE = (n) =>
  /CHQ/.test(n) ? 'head-office'
  : /Business Hub|JELP|Housing/i.test(n) ? 'pagibig-business-hub'
  : /Service Desk/i.test(n) ? 'service-desk'
  : /Member Services Office|\bMSO\b/i.test(n) ? 'member-services-office'
  : /OSSCO/.test(n) ? 'pagibig-ossco'
  : /Branch|Ayala Malls/i.test(n) ? 'branch'
  : 'office';
for (const r of JSON.parse(read('pagibig.json'))) {
  if (r.r === 'OVERSEAS' || /Technical and Administrative Support/i.test(r.n)) continue;
  offices.push({
    agency: 'pagibig',
    name: `Pag-IBIG ${r.n.replace(/^Pag-IBIG\s+/i, '')}`,
    type: PAGIBIG_TYPE(r.n),
    address: clean(r.a),
    phones: r.p ? [clean(r.p)] : [],
    emails: r.e ? [{ email: r.e }] : [],
    ...(r.y && r.x ? { map: `https://www.google.com/maps/search/?api=1&query=${r.y},${r.x}` } : {}),
  });
}

// ---------- places, ids, checks ----------
const ids = new Set();
const unplaced = [];
for (const o of offices) {
  o.place = placeOf(o.address) ?? placeOf(o.name);
  if (!o.place) unplaced.push(`${o.agency}: ${o.name} | ${o.address}`);
  let id = slug(`${o.agency} ${o.name.replace(/^(SSS|DFA|BIR|NBI|PSA|LTO|GSIS|DSWD|Pag-IBIG) /, '')}`);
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
