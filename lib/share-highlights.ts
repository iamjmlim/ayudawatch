import type { Locale } from './i18n';

// Key facts shown on Facebook / Messenger share cards. Every number comes from the page it belongs to
// (calculator explainers in lib/calculator-content*.ts and the guides in lib/guides/), already checked
// against the official sources. `big` is the headline number; `facts` are up to 3 short lines.

export type Highlight = { big?: { value: string; label: string }; facts: string[] };
type ByLocale = Record<Locale, Highlight>;

export const CALCULATOR_HIGHLIGHTS: Record<string, ByLocale> = {
  'thirteenth-month': {
    en: { big: { value: '÷ 12', label: 'total basic pay, January–December' }, facts: ['Tax-free up to ₱90,000', 'Pro-rated even if you resigned', 'Deadline: December 24'] },
    fil: { big: { value: '÷ 12', label: 'kabuuang basic pay, Enero–Disyembre' }, facts: ['Walang tax hanggang ₱90,000', 'May pro-rated kahit nag-resign', 'Deadline: Disyembre 24'] },
  },
  'holiday-pay': {
    en: { big: { value: '200%', label: 'working on a regular holiday' }, facts: ['Special day worked: 130%', 'Regular holiday + rest day: 260%', 'Not worked, regular holiday: 100%'] },
    fil: { big: { value: '200%', label: 'pagtatrabaho sa regular holiday' }, facts: ['Special day, nagtrabaho: 130%', 'Regular holiday + rest day: 260%', 'Hindi nagtrabaho, regular holiday: 100%'] },
  },
  'take-home-pay': {
    en: { big: { value: '₱22,611', label: 'take-home on a ₱25,000 salary' }, facts: ['Minus SSS, PhilHealth, Pag-IBIG', 'TRAIN law tax table', 'No tax on ₱250,000 a year or less'] },
    fil: { big: { value: '₱22,611', label: 'take-home sa ₱25,000 na sahod' }, facts: ['Bawas SSS, PhilHealth, Pag-IBIG', 'Tax table ng TRAIN law', 'Walang tax sa ₱250,000 pababa kada taon'] },
  },
  contributions: {
    en: { big: { value: '₱2,075', label: 'employee share on a ₱25,000 salary' }, facts: ['SSS 15% of salary credit', 'PhilHealth 5%, shared equally', 'Pag-IBIG up to ₱200 each'] },
    fil: { big: { value: '₱2,075', label: 'bahagi ng empleyado sa ₱25,000 na sahod' }, facts: ['SSS 15% ng salary credit', 'PhilHealth 5%, hati ng empleyado at employer', 'Pag-IBIG hanggang ₱200 bawat isa'] },
  },
  'sss-salary-loan': {
    en: { big: { value: '₱20,000', label: 'about the most for a one-month SSS salary loan' }, facts: ['₱40,000 for a two-month loan', '8% a year, 24 monthly payments', '₱20,000 ≈ ₱905 a month'] },
    fil: { big: { value: '₱20,000', label: 'halos pinakamalaki sa one-month SSS salary loan' }, facts: ['₱40,000 sa two-month loan', '8% kada taon, 24 na buwanang hulog', '₱20,000 ≈ ₱905 kada buwan'] },
  },
  'pagibig-housing-loan': {
    en: { big: { value: '4.5%', label: 'Pag-IBIG promo rate for loans up to ₱4.9M' }, facts: ['Borrow up to ₱10 million', 'Pay for up to 30 years', '₱1M for 30 years ≈ ₱5,067 a month'] },
    fil: { big: { value: '4.5%', label: 'promo rate ng Pag-IBIG sa loan hanggang ₱4.9M' }, facts: ['Humiram hanggang ₱10 milyon', 'Bayaran hanggang 30 taon', '₱1M sa 30 taon ≈ ₱5,067 kada buwan'] },
  },
  'pagibig-mp2': {
    en: { big: { value: '7.12%', label: 'MP2 dividend rate for 2025' }, facts: ['₱500 a month → about ₱35,921 in 5 years', 'Dividends are tax-free', 'Minimum ₱500 per remittance'] },
    fil: { big: { value: '7.12%', label: 'MP2 dividend rate sa 2025' }, facts: ['₱500 kada buwan → mga ₱35,921 sa 5 taon', 'Walang tax ang dibidendo', '₱500 ang pinakamababang hulog'] },
  },
  'sss-pension': {
    en: { big: { value: '120', label: 'monthly contributions for a pension' }, facts: ['Retire at 60, or 65 while working', 'Pensions up 10% in 2025 and 2026', '₱1,000 additional benefit a month'] },
    fil: { big: { value: '120', label: 'buwanang hulog para sa pension' }, facts: ['Magretiro sa 60, o 65 kahit nagtatrabaho', 'Tumaas nang 10% noong 2025 at 2026', '₱1,000 na dagdag kada buwan'] },
  },
  'sss-maternity': {
    en: { big: { value: '₱70,000', label: 'maximum for a live birth (105 days)' }, facts: ['₱80,000 for solo parents (120 days)', '₱40,000 for miscarriage (60 days)', 'Just 3 contributions in 12 months'] },
    fil: { big: { value: '₱70,000', label: 'pinakamataas sa live birth (105 araw)' }, facts: ['₱80,000 sa solo parent (120 araw)', '₱40,000 sa miscarriage (60 araw)', 'Kahit 3 hulog lang sa 12 buwan'] },
  },
  'sss-sickness': {
    en: { big: { value: '₱600', label: 'maximum a day (90% of daily salary credit)' }, facts: ['At least 4 days confined', 'Up to 120 days a year', '3 contributions in 12 months'] },
    fil: { big: { value: '₱600', label: 'pinakamataas kada araw (90% ng daily salary credit)' }, facts: ['Hindi bababa sa 4 na araw na naka-confine', 'Hanggang 120 araw kada taon', '3 hulog sa 12 buwan'] },
  },
  'overtime-pay': {
    en: { big: { value: '+25%', label: 'per overtime hour on an ordinary day' }, facts: ['Rest day: +30%', 'Night shift (10 PM–6 AM): +10%', '₱800 a day, 10 hours → ₱1,050'] },
    fil: { big: { value: '+25%', label: 'kada oras ng overtime sa ordinaryong araw' }, facts: ['Rest day: +30%', 'Night shift (10 PM–6 AM): +10%', '₱800 kada araw, 10 oras → ₱1,050'] },
  },
  'separation-pay': {
    en: { big: { value: '1 month', label: 'per year of service (redundancy)' }, facts: ['½ month a year: retrenchment, closure, illness', 'Minimum is always 1 month’s pay', 'None by law if you resigned'] },
    fil: { big: { value: '1 buwan', label: 'kada taon ng serbisyo (redundancy)' }, facts: ['½ buwan kada taon: retrenchment, pagsasara, sakit', 'Laging hindi bababa sa 1 buwang sahod', 'Wala sa batas kung nag-resign'] },
  },
  'retirement-pay': {
    en: { big: { value: '22.5 days', label: 'pay per year of service (RA 7641)' }, facts: ['Age 60 to 65', 'At least 5 years with the employer', 'Separate from your SSS pension'] },
    fil: { big: { value: '22.5 araw', label: 'na sahod kada taon ng serbisyo (RA 7641)' }, facts: ['Edad 60 hanggang 65', 'Hindi bababa sa 5 taon sa employer', 'Hiwalay sa SSS pension mo'] },
  },
};

// Contribution tables (lib/contributions.ts, official SSS, PhilHealth and Pag-IBIG schedules).
export const TABLE_HIGHLIGHTS: Record<string, ByLocale> = {
  'sss-contribution-table': {
    en: { big: { value: '15%', label: 'of your monthly salary credit' }, facts: ['Employee 5%, employer 10%', 'Salary credit ₱5,000 to ₱35,000', 'Schedule effective January 2025'] },
    fil: { big: { value: '15%', label: 'ng monthly salary credit mo' }, facts: ['Empleyado 5%, employer 10%', 'Salary credit ₱5,000 hanggang ₱35,000', 'Schedule mula Enero 2025'] },
  },
  'philhealth-contribution-table': {
    en: { big: { value: '5%', label: 'of monthly basic salary' }, facts: ['Shared equally with your employer', 'Floor ₱10,000, ceiling ₱100,000', 'Employee pays ₱250 to ₱2,500'] },
    fil: { big: { value: '5%', label: 'ng buwanang basic salary' }, facts: ['Hati kayo ng employer mo', '₱10,000 pinakamababa, ₱100,000 pinakamataas', '₱250 hanggang ₱2,500 ang bahagi mo'] },
  },
  'pagibig-contribution-table': {
    en: { big: { value: '₱200', label: 'most an employee pays a month' }, facts: ['2% from you, 2% from your employer', 'On up to ₱10,000 of salary', 'You can always save more'] },
    fil: { big: { value: '₱200', label: 'pinakamalaking hulog ng empleyado kada buwan' }, facts: ['2% mula sa iyo, 2% mula sa employer', 'Sa hanggang ₱10,000 na sahod', 'Puwede laging mag-ipon nang higit pa'] },
  },
};

export const GUIDE_HIGHLIGHTS: Record<string, ByLocale> = {
  'thirteenth-month-pay': CALCULATOR_HIGHLIGHTS['thirteenth-month'],
  'holiday-pay': CALCULATOR_HIGHLIGHTS['holiday-pay'],
  'pagibig-mp2': CALCULATOR_HIGHLIGHTS['pagibig-mp2'],
  'pagibig-housing-loan': CALCULATOR_HIGHLIGHTS['pagibig-housing-loan'],
  'separation-pay': CALCULATOR_HIGHLIGHTS['separation-pay'],
  'retirement-pay': CALCULATOR_HIGHLIGHTS['retirement-pay'],
  'sss-maternity-benefit': CALCULATOR_HIGHLIGHTS['sss-maternity'],
  'sss-sickness-benefit': CALCULATOR_HIGHLIGHTS['sss-sickness'],
  'sss-retirement-benefit': CALCULATOR_HIGHLIGHTS['sss-pension'],
  'passport-requirements': {
    en: { big: { value: '₱950', label: 'regular passport fee (₱1,200 expedited)' }, facts: ['Online appointment required', 'PSA birth certificate + 1 valid ID', 'Valid 10 years for adults'] },
    fil: { big: { value: '₱950', label: 'regular na bayad sa passport (₱1,200 expedited)' }, facts: ['Kailangan ng online appointment', 'PSA birth certificate + 1 valid ID', '10 taon ang bisa para sa adult'] },
  },
  'national-id-registration': {
    en: { big: { value: '1+', label: 'years old can register' }, facts: ['PSA birth certificate + 1 government ID', 'No expiration for Filipinos', 'ePhilID and Digital ID have the same validity'] },
    fil: { big: { value: '1+', label: 'taong gulang puwedeng magparehistro' }, facts: ['PSA birth certificate + 1 government ID', 'Walang expiration para sa Pilipino', 'Pareho ang bisa ng ePhilID at Digital ID'] },
  },
  'nbi-clearance': {
    en: { big: { value: '₱130', label: 'clearance fee, plus e-payment charge' }, facts: ['Apply online, then visit a branch', 'Bring 2 valid government IDs', 'Free for first-time jobseekers'] },
    fil: { big: { value: '₱130', label: 'bayad sa clearance, dagdag ang e-payment' }, facts: ['Mag-apply online, saka pumunta sa branch', 'Magdala ng 2 valid government ID', 'Libre sa first-time jobseeker'] },
  },
  'psa-birth-certificate': {
    en: { big: { value: '₱330', label: 'per copy, delivered nationwide' }, facts: ['Order online through PSA Serbilis', '3–4 working days in Metro Manila', 'Only you or immediate family can request'] },
    fil: { big: { value: '₱330', label: 'kada kopya, may delivery sa buong bansa' }, facts: ['Mag-order online sa PSA Serbilis', '3–4 working days sa Metro Manila', 'Ikaw o immediate family lang ang puwedeng mag-request'] },
  },
  'tin-registration': {
    en: { big: { value: 'Free', label: 'TIN and your first TIN ID card' }, facts: ['New hires: register within 10 days', 'Online through ORUS or at your RDO', 'BIR Form 1902 or 1904'] },
    fil: { big: { value: 'Libre', label: 'ang TIN at unang TIN ID card' }, facts: ['Bagong hire: magparehistro sa loob ng 10 araw', 'Online sa ORUS o sa RDO mo', 'BIR Form 1902 o 1904'] },
  },
  'police-clearance': {
    en: { big: { value: '₱150', label: 'clearance fee, plus convenience fee' }, facts: ['Apply at pnpclearance.ph', 'Bring 1 valid government ID', 'Renew without appearing within 3 years'] },
    fil: { big: { value: '₱150', label: 'bayad sa clearance, dagdag ang convenience fee' }, facts: ['Mag-apply sa pnpclearance.ph', 'Magdala ng 1 valid government ID', 'Mag-renew nang hindi pumupunta sa loob ng 3 taon'] },
  },
  'drivers-license': {
    en: { big: { value: '₱685', label: 'new non-professional license' }, facts: ['Student permit first: ₱250, age 16+', 'Practical course + 2 exams', 'Renewal ₱585, late penalty from ₱75'] },
    fil: { big: { value: '₱685', label: 'bagong non-professional license' }, facts: ['Student permit muna: ₱250, edad 16+', 'Practical course + 2 exam', 'Renewal ₱585, multa sa late mula ₱75'] },
  },
  'senior-citizen-benefits': {
    en: { big: { value: '20%', label: 'senior citizen discount, no VAT' }, facts: ['₱1,000 monthly social pension if indigent', '₱10,000 at 80, 85, 90 and 95', '₱100,000 at 100'] },
    fil: { big: { value: '20%', label: 'discount ng senior citizen, walang VAT' }, facts: ['₱1,000 kada buwan na social pension kung indigent', '₱10,000 sa edad 80, 85, 90 at 95', '₱100,000 sa edad 100'] },
  },
  'pwd-id-benefits': {
    en: { big: { value: '20%', label: 'PWD discount, no VAT' }, facts: ['Medicines, fares, restaurants, hospitals', 'Apply at your PDAO or social welfare office', 'Express lanes everywhere'] },
    fil: { big: { value: '20%', label: 'discount ng PWD, walang VAT' }, facts: ['Gamot, pamasahe, restawran, ospital', 'Mag-apply sa PDAO o social welfare office', 'Express lane kahit saan'] },
  },
  'solo-parent': {
    en: { big: { value: '₱1,000', label: 'monthly subsidy for solo parents earning minimum wage or below' }, facts: ['Free Solo Parent ID, valid 1 year', '10% off baby needs until age 6', '7 days paid parental leave'] },
    fil: { big: { value: '₱1,000', label: 'buwanang subsidy sa solo parent na minimum wage pababa' }, facts: ['Libreng Solo Parent ID, valid 1 taon', '10% discount sa gamit ng bata hanggang 6 taon', '7 araw na parental leave na may bayad'] },
  },
  'sss-number-registration': {
    en: { big: { value: 'SS no.', label: 'get it online in minutes' }, facts: ['Apply online, link valid 5 days', 'Activate My.SSS within 30 days', 'Make it permanent with a PSA birth certificate or ID'] },
    fil: { big: { value: 'SS no.', label: 'makukuha online sa ilang minuto' }, facts: ['Mag-apply online, 5 araw valid ang link', 'I-activate ang My.SSS sa loob ng 30 araw', 'Gawing permanent gamit ang PSA birth certificate o ID'] },
  },
  'philhealth-registration': {
    en: { big: { value: 'PIN', label: 'your PhilHealth ID number' }, facts: ['Employees: submit the PMRF to HR', 'Self-employed: submit it at a PhilHealth office', 'Then use the Member Portal'] },
    fil: { big: { value: 'PIN', label: 'ang PhilHealth ID number mo' }, facts: ['Empleyado: isumite ang PMRF sa HR', 'Self-employed: isumite sa opisina ng PhilHealth', 'Saka gamitin ang Member Portal'] },
  },
  'pagibig-registration': {
    en: { big: { value: '₱200', label: 'monthly Pag-IBIG contribution, matched by employers' }, facts: ['Register online for your MID number', 'Self-employed: ₱400 a month', '6.62% dividend for 2025'] },
    fil: { big: { value: '₱200', label: 'buwanang hulog sa Pag-IBIG, tatapatan ng employer' }, facts: ['Mag-register online para sa MID number', 'Self-employed: ₱400 kada buwan', '6.62% dibidendo para sa 2025'] },
  },
  'minimum-wage': {
    en: { big: { value: '₱755', label: 'daily minimum wage in NCR' }, facts: ['₱582 in Metro Cebu', '₱540 in Davao', 'Kasambahay in NCR: ₱7,800 a month'] },
    fil: { big: { value: '₱755', label: 'arawang minimum wage sa NCR' }, facts: ['₱582 sa Metro Cebu', '₱540 sa Davao', 'Kasambahay sa NCR: ₱7,800 kada buwan'] },
  },
  'leave-benefits': {
    en: {"big":{"value":"105","label":"days of paid maternity leave"},"facts":["7 days paternity leave with full pay","Up to 7 days solo parent leave a year","5 days service incentive leave"]},
    fil: {"big":{"value":"105","label":"araw na bayad na maternity leave"},"facts":["7 araw na paternity leave, buong bayad","Hanggang 7 araw na solo parent leave kada taon","5 araw na service incentive leave"]},
  },
  'sss-pension-loan': {
    en: {"big":{"value":"₱300,000","label":"most a retiree pensioner can borrow"},"facts":["Up to 12 times your monthly pension","10% interest a year","Apply on My.SSS"]},
    fil: {"big":{"value":"₱300,000","label":"pinakamalaking mahihiram ng retiree pensioner"},"facts":["Hanggang 12 beses ng buwanang pension","10% na interes kada taon","Mag-apply sa My.SSS"]},
  },
  'gsis-mpl-flex': {
    en: {"big":{"value":"14x","label":"your basic monthly salary, the most you can borrow"},"facts":["Pick a term of 1 to 15 years","Pays off your old GSIS loans","Apply on GSIS Touch"]},
    fil: {"big":{"value":"14x","label":"ng buwanang basic salary, pinakamalaking mahihiram"},"facts":["Pumili ng 1 hanggang 15 taong termino","Binabayaran ang lumang GSIS loan","Mag-apply sa GSIS Touch"]},
  },
  'college-free-tuition': {
    en: {"big":{"value":"₱0","label":"tuition in state and local colleges"},"facts":["TES: ₱20,000 a year (₱27,000 private)","Tulong Dunong: ₱7,500 a semester","First undergraduate degree only"]},
    fil: {"big":{"value":"₱0","label":"tuition sa state at local colleges"},"facts":["TES: ₱20,000 kada taon (₱27,000 pribado)","Tulong Dunong: ₱7,500 kada semestre","Para sa unang undergraduate degree"]},
  },
  'psa-marriage-cenomar': {
    en: {"big":{"value":"₱330","label":"PSA marriage certificate, delivered"},"facts":["CENOMAR: ₱430 delivered","₱130 viewable online","3 to 4 working days in Metro Manila"]},
    fil: {"big":{"value":"₱330","label":"PSA marriage certificate, ide-deliver"},"facts":["CENOMAR: ₱430 ide-deliver","₱130 kung viewable online","3 hanggang 4 na working days sa Metro Manila"]},
  },
  'dti-business-name': {
    en: {"big":{"value":"₱200","label":"DTI business name fee for a barangay scope"},"facts":["₱500 city, ₱1,000 regional, ₱2,000 national","Plus ₱30 documentary stamp tax","Valid for 5 years"]},
    fil: {"big":{"value":"₱200","label":"bayad sa DTI business name, saklaw na barangay"},"facts":["₱500 lungsod, ₱1,000 rehiyon, ₱2,000 buong bansa","Dagdag na ₱30 documentary stamp tax","5 taon ang bisa"]},
  },
  'dost-scholarship': {
    en: {"big":{"value":"STEM","label":"students, or top 5% of other strands"},"facts":["DOST-SEI undergraduate scholarship","Qualifying exam required","No college units yet"]},
    fil: {"big":{"value":"STEM","label":"estudyante, o top 5% ng ibang strand"},"facts":["DOST-SEI undergraduate scholarship","May qualifying exam","Wala pang college units"]},
  },
  'philhealth-yakap': {
    en: {"big":{"value":"₱20,000","label":"of free medicines a year, per member and per dependent"},"facts":["Free check-ups and lab tests","Free cancer screening on referral","Private clinics: ₱900 a year at most"]},
    fil: {"big":{"value":"₱20,000","label":"na libreng gamot kada taon, bawat miyembro at dependent"},"facts":["Libreng check-up at laboratoryo","Libreng cancer screening kapag nirefer","Pribadong clinic: hanggang ₱900 kada taon"]},
  },
  'birth-certificate-correction': {
    en: {"big":{"value":"No court","label":"needed for clerical errors in your birth certificate"},"facts":["Misspelled names and places","Day and month of birth, and sex","File with your local civil registrar"]},
    fil: {"big":{"value":"Walang korte","label":"para sa clerical error sa birth certificate"},"facts":["Maling spelling ng pangalan at lugar","Araw at buwan ng kapanganakan, at kasarian","Mag-file sa local civil registrar"]},
  },
  'prc-license-renewal': {
    en: {"big":{"value":"Online","label":"PRC license renewal through LERIS"},"facts":["2x2 photo, white background","CPD undertaking accepted until Dec 31, 2026","Pick up or have it shipped"]},
    fil: {"big":{"value":"Online","label":"pag-renew ng PRC license sa LERIS"},"facts":["2x2 na litrato, puting background","Tinatanggap ang CPD undertaking hanggang Dis. 31, 2026","Kunin o ipadala"]},
  },
  'avoid-scams': {
    en: {"big":{"value":"Free","label":"services scammers charge you for"},"facts":["Centenarian cash gifts: no deductions","PRC appointment slots are free","Report to the agency hotline"]},
    fil: {"big":{"value":"Libre","label":"na serbisyong sinisingil ng scammer"},"facts":["Cash gift ng centenarian: walang bawas","Libre ang appointment slot sa PRC","I-report sa hotline ng ahensya"]},
  },
  'dswd-aics': {
    en: { big: { value: 'AICS', label: 'DSWD help in a crisis' }, facts: ['Medical, burial, food, fare, cash relief', 'Apply at a DSWD Field Office', 'Amount set by a social worker'] },
    fil: { big: { value: 'AICS', label: 'tulong ng DSWD sa oras ng krisis' }, facts: ['Medical, libing, pagkain, pamasahe, cash relief', 'Mag-apply sa DSWD Field Office', 'Social worker ang magtatakda ng halaga'] },
  },
  '4ps-pantawid': {
    en: { big: { value: '₱750', label: 'health and nutrition grant per family' }, facts: ['₱300 to ₱700 per child in school', '₱600 rice subsidy', '85% school attendance required'] },
    fil: { big: { value: '₱750', label: 'health at nutrition grant kada pamilya' }, facts: ['₱300 hanggang ₱700 kada anak na nag-aaral', '₱600 rice subsidy', '85% attendance sa eskwela'] },
  },
  'dole-tupad': {
    en: { big: { value: '10–30', label: 'days of emergency community work' }, facts: ['For displaced and underemployed workers', 'PPE, micro-insurance and TUPAD ID', 'One household member a year'] },
    fil: { big: { value: '10–30', label: 'araw ng emergency na trabaho sa komunidad' }, facts: ['Para sa nawalan ng trabaho at underemployed', 'PPE, micro-insurance at TUPAD ID', 'Isang miyembro ng sambahayan kada taon'] },
  },
  'pagibig-multi-purpose-loan': {
    en: { big: { value: '90%', label: 'of your Pag-IBIG Regular Savings' }, facts: ['MPL: 1.4583% a month', 'Calamity Loan: 5.95% a year', '12 monthly savings to qualify'] },
    fil: { big: { value: '90%', label: 'ng iyong Pag-IBIG Regular Savings' }, facts: ['MPL: 1.4583% kada buwan', 'Calamity Loan: 5.95% kada taon', '12 buwanang hulog para maging qualified'] },
  },
  'owwa-benefits': {
    en: { big: { value: '₱200,000', label: 'OWWA accidental death benefit' }, facts: ['₱20,000 burial gratuity', 'MEDplus up to ₱50,000', '₱20,000 Balik-Pinas livelihood aid'] },
    fil: { big: { value: '₱200,000', label: 'death benefit ng OWWA kung aksidente' }, facts: ['₱20,000 para sa libing', 'MEDplus hanggang ₱50,000', '₱20,000 Balik-Pinas para sa kabuhayan'] },
  },
  'sss-for-ofws': {
    en: { big: { value: '₱8,000', label: 'minimum salary credit for land-based OFWs' }, facts: ['SSS is compulsory for OFWs', 'Jan–Sep due Dec 31', 'Oct–Dec due Jan 31'] },
    fil: { big: { value: '₱8,000', label: 'minimum salary credit ng land-based na OFW' }, facts: ['Sapilitan ang SSS para sa OFW', 'Ene–Set bago mag-Dis 31', 'Okt–Dis bago mag-Ene 31'] },
  },
  'sss-salary-loan': {
    en: { big: { value: '36', label: 'contributions for a one-month loan' }, facts: ['8% a year on the diminishing balance', '1% service fee', 'Apply online in My.SSS'] },
    fil: { big: { value: '36', label: 'hulog para sa one-month loan' }, facts: ['8% kada taon sa lumiliit na balanse', '1% na service fee', 'Mag-apply online sa My.SSS'] },
  },
  'sss-calamity-loan': {
    en: { big: { value: '7%', label: 'interest a year, 24 monthly payments' }, facts: ['For areas under a state of calamity', '36 contributions, 6 in the last 12 months', '1% service fee'] },
    fil: { big: { value: '7%', label: 'interes kada taon, 24 na buwanang hulog' }, facts: ['Para sa lugar na may state of calamity', '36 na hulog, 6 sa huling 12 buwan', '1% na service fee'] },
  },
  'sss-funeral-benefit': {
    en: { big: { value: '₱60,000', label: 'maximum funeral benefit' }, facts: ['₱20,000 to ₱60,000 with 36+ contributions', '₱12,000 with fewer than 36', 'Can be filed online'] },
    fil: { big: { value: '₱60,000', label: 'pinakamataas na funeral benefit' }, facts: ['₱20,000 hanggang ₱60,000 kung 36+ hulog', '₱12,000 kung kulang sa 36', 'Puwedeng mag-file online'] },
  },
  'sss-death-benefit': {
    en: { big: { value: '36', label: 'contributions for a lifetime pension' }, facts: ['Fewer than 36: lump sum', 'For the spouse and dependent children', '₱1,000 additional benefit a month'] },
    fil: { big: { value: '36', label: 'hulog para sa habambuhay na pension' }, facts: ['Kulang sa 36: lump sum', 'Para sa asawa at mga dependent na anak', '₱1,000 na dagdag kada buwan'] },
  },
  'sss-disability-benefit': {
    en: { big: { value: '36', label: 'contributions for a monthly pension' }, facts: ['Fewer than 36: lump sum', 'Minimum pension ₱1,000 to ₱2,400', '₱1,000 + ₱500 extra a month'] },
    fil: { big: { value: '36', label: 'hulog para sa buwanang pension' }, facts: ['Kulang sa 36: lump sum', 'Pinakamababang pension ₱1,000 hanggang ₱2,400', '₱1,000 + ₱500 na dagdag kada buwan'] },
  },
  'sss-unemployment-benefit': {
    en: { big: { value: '36', label: 'contributions, 12 in the last 18 months' }, facts: ['Involuntary job loss, age 60 or below', 'File within 1 year', 'Once every 3 years'] },
    fil: { big: { value: '36', label: 'hulog, 12 sa huling 18 buwan' }, facts: ['Nawalan ng trabaho nang hindi kusa, edad 60 pababa', 'Mag-file sa loob ng 1 taon', 'Isang beses kada 3 taon'] },
  },
  'sss-voluntary-member': {
    en: { big: { value: '₱750', label: 'a month at the ₱5,000 minimum salary credit' }, facts: ['No form needed: pick it when paying', 'Choose your own salary credit', 'Missed months can’t be paid later'] },
    fil: { big: { value: '₱750', label: 'kada buwan sa ₱5,000 na minimum salary credit' }, facts: ['Walang form: piliin sa pagbabayad', 'Pumili ng sariling salary credit', 'Hindi na mababayaran ang lumaktaw na buwan'] },
  },
  'philhealth-senior-citizens': {
    en: { big: { value: '60+', label: 'Filipinos covered by PhilHealth' }, facts: ['Premiums paid from the Sin Tax Law', 'Register through OSCA or PhilHealth', 'Benefits deducted from your bill'] },
    fil: { big: { value: '60+', label: 'na Pilipinong sakop ng PhilHealth' }, facts: ['Bayad ang premium mula sa Sin Tax Law', 'Magparehistro sa OSCA o PhilHealth', 'Ibinabawas ang benepisyo sa bill'] },
  },
};
