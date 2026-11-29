// The Balqalam A4 template (Figma «A4 — بالقلم», the school-requirements doc):
// black feather square + contact block, «بالقلم — <title>», numbered section
// headings, open tables with a dark head rule and hairline rows, a grey running
// header on later pages and «١ من ٢» bottom-left. Everything is sized in mm so
// the screen preview and the printed PDF are the same markup.

import { cn } from "@/lib/utils";
import { BRAND, COMPANY, COPY } from "./copy";
import { type Deal, type Lang, MIN_ANNUAL_SAR, MIN_STUDENTS, TIERS, addMonths, annualSAR, atMinimum, formatDate, isCustom, liveHours, num, pct, sar, schedule } from "./terms";

const FONT = { fontFamily: '"thmanyah sans", var(--font-rubik), system-ui, sans-serif' };

function Page({
  lang,
  n,
  of,
  running,
  dense,
  children,
}: {
  lang: Lang;
  n: number;
  of: number;
  running?: string; // grey title line on pages after the first
  dense?: boolean; // the two-page contract: smaller type, tighter margins
  children: React.ReactNode;
}) {
  return (
    <article
      dir={lang === "ar" ? "rtl" : "ltr"}
      lang={lang}
      data-doc=""
      style={FONT}
      className={cn(
        "relative flex h-[297mm] w-[210mm] flex-col overflow-hidden bg-white text-black",
        dense ? "px-[12mm] pb-[12mm] pt-[9mm] text-[8.6pt] leading-[1.5]" : "px-[13mm] pb-[16mm] pt-[11mm] text-[11pt] leading-[1.9]",
      )}
    >
      {running && (
        <header
          className={cn(
            "border-b border-neutral-300 text-neutral-500",
            dense ? "pb-[2.5mm] text-[8.5pt]" : "-mt-[1mm] pb-[4mm] pt-[4mm] text-[10pt]",
          )}
        >
          {running}
        </header>
      )}
      {children}
      <footer className={cn("absolute end-[13mm] text-neutral-500", dense ? "bottom-[7mm] text-[8pt]" : "bottom-[13mm] text-[9pt]")}>
        {COPY[lang].page(n, of)}
      </footer>
    </article>
  );
}

function Letterhead({ lang }: { lang: Lang }) {
  return (
    <header className="flex items-center gap-[7mm]">
      <div className="flex size-[27mm] shrink-0 items-center justify-center bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element -- must print crisp */}
        <img src="/marketing/feather.png" alt="" className="size-[15mm] invert" />
      </div>
      <div className="text-[12pt] leading-[1.45]">
        <p className="text-[15pt] font-bold">{BRAND[lang].name}</p>
        <p>{BRAND[lang].tagline}</p>
        <p><bdi>{BRAND.email}</bdi></p>
        <p><bdi dir="ltr">{BRAND.phone}</bdi></p>
      </div>
    </header>
  );
}

const Title = ({ children }: { children: React.ReactNode }) => (
  <h1 className="mt-[16mm] text-[15pt] font-bold leading-tight">{children}</h1>
);

function Section({ lang, n, title, first, children }: { lang: Lang; n: number; title: string; first?: boolean; children: React.ReactNode }) {
  return (
    <section className={first ? "mt-[9mm]" : "mt-[10mm]"}>
      <h2 className="text-[15pt] font-bold leading-tight">
        {num(n, lang)}. {title}
      </h2>
      <div className="mt-[4mm]">{children}</div>
    </section>
  );
}

// Open table: medium head, dark rule under it, hairline rows.
function Table({
  head,
  rows,
  widths,
  bold = 1,
  numeric = [],
  dense,
}: {
  head: readonly string[];
  rows: React.ReactNode[][];
  widths: string[];
  bold?: number; // the column set in bold (the row's label)
  numeric?: number[];
  dense?: boolean;
}) {
  return (
    <table className={cn("w-full table-fixed border-collapse", dense ? "text-[8.4pt] leading-[1.45]" : "text-[10.5pt] leading-[1.75]")}>
      <colgroup>
        {widths.map((w, i) => (
          <col key={i} style={{ width: w }} />
        ))}
      </colgroup>
      <thead>
        <tr className="border-b border-black">
          {head.map((h, i) => (
            <th key={i} className={cn(dense ? "pb-[1.2mm] pe-[3mm]" : "pb-[2.5mm] pe-[4mm]", "text-start align-bottom font-medium", numeric.includes(i) && "tabular-nums")}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, ri) => (
          <tr key={ri} className="border-b border-neutral-300">
            {r.map((c, i) => (
              <td key={i} className={cn(dense ? "py-[1.25mm] pe-[3mm]" : "py-[3.2mm] pe-[4mm]", "align-top", i === bold && "font-bold", numeric.includes(i) && "tabular-nums")}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const blank = "____________________";
const host = (d: Deal) => (d.subdomain ? `${d.subdomain}.balqalam.com` : "________.balqalam.com");

// Compact pieces for the two-page contract.
function DenseSection({ lang, n, title, children }: { lang: Lang; n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-[4.5mm]">
      <h2 className="text-[11pt] font-bold leading-tight">
        {num(n, lang)}. {title}
      </h2>
      <div className="mt-[1.8mm]">{children}</div>
    </section>
  );
}

export function contractNumber(deal: Deal) {
  return `DB-${deal.start.slice(0, 4)}-${(deal.subdomain || "SCHOOL").toUpperCase()}`;
}

export function ContractSheet({ deal, lang }: { deal: Deal; lang: Lang }) {
  const t = COPY[lang].contract;
  const co = COMPANY[lang];
  const pay = schedule(deal);
  const school = deal.school || blank;
  const clauses = t.clauses({
    start: formatDate(deal.start, lang),
    trialEnd: formatDate(addMonths(deal.start, deal.freeMonths), lang),
    firstDue: formatDate(pay[0].date, lang),
    lastDue: formatDate(pay[pay.length - 1].date, lang),
    freeMonths: t.months(deal.freeMonths),
    hasFree: deal.freeMonths > 0,
    rate: num(TIERS[0].rate, lang),
    minimum: sar(MIN_ANNUAL_SAR, lang),
    minStudents: num(MIN_STUDENTS, lang),
    students: num(deal.students, lang),
    total: sar(annualSAR(deal), lang),
    quarter: sar(pay[0].amount, lang),
    atMinimum: atMinimum(deal),
    custom: isCustom(deal),
    yearEnd: formatDate(deal.yearEnd, lang),
    payIn: deal.payIn,
  });
  const termRows = clauses.map(([head, body], i) => [num(i + 1, lang), head, body]);
  const widths = ["5%", "19%", "76%"];
  const split = termRows.length - 3; // page 2 keeps the last three clauses
  const a = t.annex;
  const muted = "text-neutral-600";

  return (
    <>
      <Page lang={lang} n={1} of={2} dense>
        <header className="flex items-center justify-between gap-[6mm]">
          <div className="flex items-center gap-[5mm]">
            <div className="flex size-[17mm] shrink-0 items-center justify-center bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element -- must print crisp */}
              <img src="/marketing/feather.png" alt="" className="size-[9.5mm] invert" />
            </div>
            <div className="leading-[1.4]">
              <p className="text-[12pt] font-bold">{BRAND[lang].name}</p>
              <p>{BRAND[lang].tagline}</p>
              <p className={muted}>
                <bdi>{BRAND.email}</bdi> · <bdi dir="ltr">{BRAND.phone}</bdi>
              </p>
            </div>
          </div>
          <div className="text-end leading-[1.6]">
            <p>
              {t.number}: <bdi className="font-medium">{contractNumber(deal)}</bdi>
            </p>
            <p>
              {t.dated}: {formatDate(deal.start, lang)}
            </p>
          </div>
        </header>
        <h1 className="mt-[6mm] text-[14pt] font-bold leading-tight">{t.title}</h1>

        <DenseSection lang={lang} n={1} title={t.parties}>
          <Table
            dense
            head={lang === "ar" ? ["#", "الطرف", "البيانات"] : ["#", "Party", "Details"]}
            widths={widths}
            rows={[
              [
                num(1, lang),
                t.first,
                <>
                  <span className="font-medium">{co.name}</span>{lang === "ar" ? "، " : ", "}{t.provider}
                  <br />
                  <span className={muted}>
                    {co.reg}. {co.office}. {co.rep}. <bdi>{COMPANY.email}</bdi>
                  </span>
                </>,
              ],
              [
                num(2, lang),
                t.second,
                <>
                  <span className="font-medium">{school}</span> {t.school}
                  {deal.signatory && <> — {deal.signatory}</>}
                  <br />
                  <span className={muted}>
                    <bdi>{host(deal)}</bdi> · {t.licence}: {deal.licence || "____________"} · {lang === "ar" ? "البريد" : "Email"}: ____________________
                  </span>
                </>,
              ],
            ]}
          />
          <p className="mt-[2mm]">{t.preamble}</p>
        </DenseSection>

        <DenseSection lang={lang} n={2} title={t.terms}>
          <Table dense head={t.termCols} widths={widths} rows={termRows.slice(0, split)} />
        </DenseSection>
      </Page>

      <Page lang={lang} n={2} of={2} running={t.title} dense>
        <div className="mt-[3mm]">
          <Table dense head={t.termCols} widths={widths} rows={termRows.slice(split)} />
        </div>

        <DenseSection lang={lang} n={3} title={t.schedule}>
          <Table
            dense
            head={t.scheduleCols}
            widths={["5%", "45%", "20%", "30%"]}
            bold={-1}
            numeric={[3]}
            rows={pay.map((p) => [num(p.n, lang), formatDate(p.date, lang), pct(p.share, lang), sar(p.amount, lang)])}
          />
          <p className="mt-[1.2mm] text-[8pt] text-neutral-500">{t.estimate(sar(MIN_ANNUAL_SAR, lang))}</p>
        </DenseSection>

        <DenseSection lang={lang} n={4} title={a.title}>
          <div className="space-y-[1.6mm]">
            <p>
              <span className="font-bold">{a.included}: </span>
              {a.includedText}
            </p>
            <p>
              <span className="font-bold">{a.support}: </span>
              {a.supportText}
            </p>
            <Table dense head={a.supportCols} widths={["44%", "24%", "32%"]} bold={0} rows={a.supportRows} />
            <p>
              <span className="font-bold">{a.fair}: </span>
              {a.fairText(a.hours(num(liveHours(deal.students), lang)))}
            </p>
            <p>
              <span className="font-bold">{a.paid}: </span>
              {a.paidText}
            </p>
          </div>
        </DenseSection>

        <DenseSection lang={lang} n={5} title={t.signatures}>
          <div className="grid grid-cols-2 gap-[10mm]">
            {[
              { who: t.signFor(t.providerShort), name: co.signer, role: co.role, signed: true },
              { who: t.signFor(school), name: deal.signatory, role: "", signed: false },
            ].map(({ who, name, role, signed }) => (
              <div key={who} className="space-y-[2.6mm]">
                <p className="font-bold">{who}</p>
                <p className="border-b border-neutral-300 pb-[0.5mm]">{t.name}: {name}</p>
                <p className="border-b border-neutral-300 pb-[0.5mm]">{t.role}: {role}</p>
                <p className="relative border-b border-neutral-300 pb-[0.5mm]">
                  {t.signature}:
                  {signed && (
                    // eslint-disable-next-line @next/next/no-img-element -- must print crisp
                    <img src="/marketing/signature.png" alt="" className="absolute -bottom-[1mm] start-[18mm] h-[11mm] w-auto" />
                  )}
                </p>
                <p className="border-b border-neutral-300 pb-[0.5mm]">{t.date}:</p>
                <p className="h-[9mm] border-b border-neutral-300 pb-[0.5mm]">{t.stamp}:</p>
              </div>
            ))}
          </div>
        </DenseSection>
      </Page>
    </>
  );
}

// "48 × 24": the students times the rate.
function tierParts(students: number, lang: Lang) {
  const parts: string[] = [];
  let from = 0;
  for (const { upTo, rate } of TIERS) {
    const count = Math.min(students, upTo) - from;
    if (count > 0) parts.push(`${num(count, lang)} × ${num(rate, lang)}`);
    from = upTo;
  }
  return parts.join(" + ") || "—";
}

export function invoiceNumber(deal: Deal, n: number) {
  return `DB-${deal.start.slice(0, 4)}-${(deal.subdomain || "SCHOOL").toUpperCase()}-${n}`;
}

export function InvoiceSheet({ deal, lang, n, issued }: { deal: Deal; lang: Lang; n: number; issued: string }) {
  const t = COPY[lang].invoice;
  const p = schedule(deal)[n - 1];
  const no = invoiceNumber(deal, n);
  const basis = isCustom(deal) && deal.customSAR
    ? t.custom
    : atMinimum(deal)
      ? t.minimum(num(deal.students, lang))
      : t.basis(num(deal.students, lang), tierParts(deal.students, lang));

  return (
    <Page lang={lang} n={1} of={1}>
      <Letterhead lang={lang} />
      <Title>{t.title}</Title>

      <Section lang={lang} n={1} title={t.details} first>
        <Table
          head={lang === "ar" ? ["#", "البند", "القيمة"] : ["#", "Item", "Value"]}
          widths={["7%", "28%", "65%"]}
          rows={[
            [num(1, lang), t.number, <bdi key="no">{no}</bdi>],
            [num(2, lang), t.issued, formatDate(issued, lang)],
            [num(3, lang), t.due, formatDate(p.date, lang)],
            [num(4, lang), t.to, <>{deal.school || blank}{deal.signatory && <> — {deal.signatory}</>}<br /><bdi className="text-neutral-600">{host(deal)}</bdi></>],
          ]}
        />
      </Section>

      <Section lang={lang} n={2} title={t.items}>
        <Table
          head={t.cols}
          widths={["7%", "38%", "25%", "10%", "20%"]}
          numeric={[4]}
          rows={[[num(1, lang), t.line(n), basis, pct(p.share, lang), sar(p.amount, lang)]]}
        />
        <div className="flex items-baseline justify-between border-b-2 border-black py-[3mm]">
          <span className="text-[12pt] font-bold">{t.total}</span>
          <span className="text-[15pt] font-bold tabular-nums">{sar(p.amount, lang)}</span>
        </div>
      </Section>

      <Section lang={lang} n={3} title={t.payment}>
        <p>{t.pay(deal.payIn)}</p>
        <p className="mt-[2mm] text-[13pt] font-bold tabular-nums">
          {deal.bankAccount ? <bdi dir="ltr">{deal.bankAccount}</bdi> : <span className="text-[10.5pt] font-normal text-neutral-500">{t.noAccount}</span>}
        </p>
        <p className="mt-[2mm] text-[9.5pt] text-neutral-500">{t.ref(no)}</p>
      </Section>
    </Page>
  );
}
