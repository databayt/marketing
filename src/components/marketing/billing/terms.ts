// Per-student pricing and the schools already on Balqalam. Mirrors kun decision
// D-20261129-pricing-minimum-quarters (amends D-20261117): 24 SAR per student a year,
// all-in, no VAT line, with a 6,000 SAR minimum a year that covers the first 250
// students; each student above 250 adds 24 SAR. Paid in 4 equal instalments of 25%,
// on the last day of four consecutive months: the month billing starts (the end of
// the free period, or the contract start if there is none) and the three after it.

export interface Tier {
  upTo: number; // students up to here (inclusive) cost `rate` each
  rate: number; // SAR a student a year
}

// One rate for every student: 24 SAR a year (6,000 SAR ÷ 250 students). Kept as a
// one-tier table so the invoice basis reads "48 × 24".
export const SAR_PER_STUDENT_YEAR = 24;
export const TIERS: readonly Tier[] = [{ upTo: Infinity, rate: SAR_PER_STUDENT_YEAR }];
export const OWN_CONTRACT_OVER = 1000; // above this a school gets its own contract (customSAR may override)
export const MIN_STUDENTS = 250; // the minimum charge covers this many students
export const MIN_ANNUAL_SAR = MIN_STUDENTS * SAR_PER_STUDENT_YEAR; // 6,000 SAR a year
export const INSTALMENTS = 4;
export const INSTALMENT_SHARE = 1 / INSTALMENTS; // 25% each

// Live-class fair use, hours a month, by school size.
export const LIVE_HOURS = [
  { upTo: 250, hours: 100 },
  { upTo: 500, hours: 200 },
  { upTo: Infinity, hours: 400 },
] as const;
export const liveHours = (students: number) => LIVE_HOURS.find((l) => students <= l.upTo)!.hours;

export type PayIn = "sar-bank" | "sdg-bankak";

export interface Deal {
  school: string; // the school's legal name, in the document's language
  signatory: string; // who signs for the school
  subdomain: string; // <subdomain>.balqalam.com
  students: number;
  start: string; // setup day, YYYY-MM-DD
  freeMonths: number;
  yearEnd: string; // last day of the school year, YYYY-MM-DD
  payIn: PayIn;
  customSAR?: number; // the agreed annual amount when the school is over 1,000 students
  bankAccount: string; // the account payments go to (bank IBAN, or Bankak)
  licence?: string; // the school's licence / commercial register number, if given
}

const YEAR_END = "2027-06-30";

type Preset = { id: string; label: { ar: string; en: string }; deal: { ar: Deal; en: Deal } };

const both = (base: Omit<Deal, "school" | "signatory">, ar: [string, string], en: [string, string]) => ({
  ar: { ...base, school: ar[0], signatory: ar[1] },
  en: { ...base, school: en[0], signatory: en[1] },
});

export const PRESETS: Preset[] = [
  {
    // Dammam, KSA. No free period: the contract runs 2026-11-01 to the end of the school
    // year; paid in riyals by bank transfer, 30 Nov, 31 Dec, 31 Jan, 28 Feb.
    id: "alabidae",
    label: { ar: "مدارس الإبداع", en: "Al-Ibda Schools" },
    deal: both(
      { subdomain: "alabidae", students: 48, start: "2026-11-01", freeMonths: 0, yearEnd: YEAR_END, payIn: "sar-bank", bankAccount: "" },
      ["مدارس الإبداع أونلاين", ""],
      ["Al-Ibda Online Schools", ""],
    ),
  },
  {
    id: "kingfahd",
    label: { ar: "مدارس الملك فهد", en: "King Fahd Schools" },
    deal: both(
      { subdomain: "kingfahd", students: 14, start: "2026-11-08", freeMonths: 1, yearEnd: YEAR_END, payIn: "sdg-bankak", bankAccount: "" },
      ["مدارس الملك فهد", "أحمد بهاء"],
      ["King Fahd Schools", "Ahmed Baha"],
    ),
  },
  {
    id: "new",
    label: { ar: "مدرسة جديدة", en: "New school" },
    deal: both(
      { subdomain: "", students: 100, start: new Date().toISOString().slice(0, 10), freeMonths: 1, yearEnd: YEAR_END, payIn: "sar-bank", bankAccount: "" },
      ["", ""],
      ["", ""],
    ),
  },
];

export function addMonths(iso: string, months: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1 + months, 1));
  const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(d, last));
  return date.toISOString().slice(0, 10);
}

export interface Payment {
  n: number; // 1-based
  date: string;
  share: number;
  amount: number; // SAR
}

export const isCustom = (deal: Deal) => deal.students > OWN_CONTRACT_OVER;

export function annualSAR(deal: Deal): number {
  if (isCustom(deal) && deal.customSAR) return round2(deal.customSAR);
  return round2(Math.max(MIN_ANNUAL_SAR, deal.students * SAR_PER_STUDENT_YEAR));
}

// Under 250 students the school pays the minimum.
export const atMinimum = (deal: Deal) => !isCustom(deal) && deal.students <= MIN_STUDENTS;

// The last day of the month `iso` falls in.
export const endOfMonth = (iso: string) => {
  const [y, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
};

// Billing starts when the free period ends. The four quarters fall on the last day of
// that month and of each of the three months after it.
export function schedule(deal: Deal): Payment[] {
  const first = addMonths(deal.start, deal.freeMonths);
  const amount = round2(annualSAR(deal) * INSTALMENT_SHARE);
  return Array.from({ length: INSTALMENTS }, (_, i) => ({
    n: i + 1,
    date: endOfMonth(addMonths(first.slice(0, 8) + "01", i)),
    share: INSTALMENT_SHARE,
    amount,
  }));
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export type Lang = "ar" | "en";

// The Figma template sets Arabic in Arabic-Indic digits; English keeps Latin ones.
const locale = (lang: Lang) => (lang === "ar" ? "ar-u-nu-arab" : "en-US");

export const num = (n: number, lang: Lang, decimals = 0) =>
  n.toLocaleString(locale(lang), { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

// Whole riyals print bare; a fraction keeps two decimals.
export const sar = (n: number, lang: Lang) => {
  const d = n % 1 ? 2 : 0;
  return lang === "ar" ? `${num(n, lang, d)} ريال` : `${num(n, lang, d)} SAR`;
};

export const pct = (share: number, lang: Lang) => {
  const v = share * 100;
  return lang === "ar" ? `${num(v, lang, v % 1 ? 1 : 0)}٪` : `${v}%`;
};

export const formatDate = (iso: string, lang: Lang) =>
  iso
    ? new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang === "ar" ? "ar-u-nu-arab" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : "";
