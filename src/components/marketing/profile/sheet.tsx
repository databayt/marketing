import type { ReactNode } from "react";
import type { CSSProperties } from "react";
import { bricolage, figtree, plexArabic } from "./fonts";
import { cn } from "@/lib/utils";
import { Hexagon } from "@/components/marketing/card/card-face";
import { CONTACT, type Profile } from "./data";

export type Dir = "ltr" | "rtl";
type SheetProps = { data: Profile; dir: Dir; className?: string };

// Layout, rhythm and colour blocking follow the thmanyah font site (hero, the answer, traits
// cards, families rows, trials, mint CTA + footer). Only the layout is reused: type is Geist /
// Rubik, never the thmanyah fonts (their licence forbids embedding them in a PDF).
const GREEN = "#00bc6d";
const GREEN_TEXT = "#008f52"; // darker green for small text; brand green stays on fills and rules
const MINT = "#9fe5b1";
const MINT_SOFT = "#afe3b6";

// 210 × 297 mm sheet, sized in mm/pt so the screen preview and the PDF share one markup.
const sheet =
  "relative h-[297mm] w-[210mm] shrink-0 overflow-hidden bg-white text-black [print-color-adjust:exact] [-webkit-print-color-adjust:exact]";

// Body in Figtree / Plex Arabic; headings and big words in Bricolage (Plex in Arabic).
const BODY = { ltr: figtree.style.fontFamily, rtl: plexArabic.style.fontFamily };
const DISPLAY_FONT = { ltr: bricolage.style.fontFamily, rtl: plexArabic.style.fontFamily };
const DISPLAY = "[font-family:var(--pf-display)]";

function Frame({
  dir,
  className,
  children,
  bg,
  dark,
}: {
  dir: Dir;
  className?: string;
  children: ReactNode;
  bg?: string;
  dark?: boolean;
}) {
  return (
    <section
      dir={dir}
      lang={dir === "rtl" ? "ar" : "en"}
      data-profile-sheet
      style={
        { fontFamily: BODY[dir], backgroundColor: bg, "--pf-display": DISPLAY_FONT[dir] } as CSSProperties
      }
      className={cn(sheet, "[&_h2]:[font-family:var(--pf-display)]", dark && "text-white", className)}
    >
      {children}
    </section>
  );
}

function Eyebrow({ children, rtl, color = GREEN_TEXT }: { children: ReactNode; rtl: boolean; color?: string }) {
  return (
    <div className="flex items-center gap-[3mm]">
      <span className="h-[0.5mm] w-[10mm]" style={{ backgroundColor: GREEN }} />
      <span
        className={cn("text-[8pt] font-semibold leading-none", !rtl && "uppercase tracking-[0.2em]")}
        style={{ color }}
      >
        {children}
      </span>
    </div>
  );
}

function Interior({
  data,
  dir,
  n,
  className,
  dark,
  bar,
  children,
}: SheetProps & { n: number; dark?: boolean; bar?: boolean; children: ReactNode }) {
  return (
    <Frame dir={dir} className={className} dark={dark} bg={dark ? "#000" : undefined}>
      <div className="absolute inset-x-[18mm] bottom-[22mm] top-[18mm] flex flex-col">{children}</div>
      <div
        className={cn(
          "absolute inset-x-[18mm] bottom-[9mm] flex items-center justify-between border-t pt-[3mm] text-[7.5pt] leading-none",
          dark ? "border-white/20 text-neutral-400" : "border-black/10 text-neutral-500",
        )}
      >
        {bar ? (
          <span className="flex items-center gap-[2mm]">
            <Hexagon className="size-[4mm] text-black" />
            <span
              className="text-[8.5pt] font-bold tracking-[-0.03em] text-black"
              dir="ltr"
              style={{ fontFamily: bricolage.style.fontFamily }}
            >
              Databayt
            </span>
            <span className="ms-[2mm]">{data.footer}</span>
          </span>
        ) : (
          <span>{data.footer}</span>
        )}
        <span>
          {data.page} {n}
        </span>
      </div>
    </Frame>
  );
}

/* 1 · Cover = HeroBlock: green page, small label, a two-line display headline with its last
   word on the highlight bar, one black pill — all on the start edge. */
export function CoverSheet({ data, dir, className }: SheetProps) {
  const rtl = dir === "rtl";
  const c = data.cover;
  const display = cn(DISPLAY, "text-[60pt] font-bold leading-[1.15]", !rtl && "tracking-[-0.03em]");
  return (
    <Frame dir={dir} className={className} bg={GREEN}>
      <div className="absolute inset-x-[20mm] top-[100mm] flex flex-col items-start gap-[8mm] text-start">
        <span className={cn("text-[12pt] font-medium leading-none", !rtl && "uppercase tracking-[0.2em]")}>
          {c.label} {c.year}
        </span>
        <div className="flex flex-col items-start">
          <span className={display}>{c.tagline}</span>
          <span className={display}>
            {c.lead && <>{c.lead} </>}
            <span className="relative inline-flex">
              <span
                aria-hidden
                className="absolute inset-x-[-2mm] bottom-[3.5mm] top-[5.5mm] rounded-[1.2mm]"
                style={{ backgroundColor: MINT }}
              />
              <span className="relative">{c.highlight}</span>
            </span>
          </span>
        </div>
      </div>

      <div className="absolute inset-x-[20mm] bottom-[22mm] flex justify-start">
        <span
          className="flex h-[12mm] items-center rounded-full bg-black px-[12mm] text-[11pt] font-medium leading-none text-white"
          dir="ltr"
          style={{ fontFamily: figtree.style.fontFamily }}
        >
          {c.url}
        </span>
      </div>
    </Frame>
  );
}

/* 2 · Who we are = "The Answer": image + light text with a bold closing line, facts below */
export function AboutSheet({ data, dir, className }: SheetProps) {
  const rtl = dir === "rtl";
  const a = data.about;
  const body = a.paragraphs.slice(0, -1);
  const closing = a.paragraphs[a.paragraphs.length - 1];
  return (
    <Interior data={data} dir={dir} n={2} className={className}>
      <div className="mb-[8mm] flex flex-col gap-[3mm]">
        <Eyebrow rtl={rtl}>{a.eyebrow}</Eyebrow>
        <h2 className={cn("m-0 text-[20pt] font-light leading-[1.25]", !rtl && "tracking-[-0.03em]")}>{a.title}</h2>
      </div>

      <div className="flex items-stretch gap-[9mm]">
        <div className="relative w-[52%] shrink-0 overflow-hidden rounded-[6mm] bg-[#00bc6d]">
          {/* eslint-disable-next-line @next/next/no-img-element -- eager so the PDF never captures a blank image */}
          <img
            src="/marketing/site/space.webp"
            alt="Space, a Databayt product"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-[4mm] py-[2mm]">
          {body.map((p) => (
            <p key={p} className="m-0 text-[10pt] font-light leading-[1.75]">
              {p}
            </p>
          ))}
          <p className="m-0 text-[10pt] font-bold leading-[1.75]">{closing}</p>
        </div>
      </div>

      <div className="mt-[9mm]">
        <div className="mb-[2mm] text-[11pt] font-semibold">{a.factsTitle}</div>
        <dl className="m-0 border-t border-black">
          {a.facts.map((f) => (
            <div key={f.k} className="grid grid-cols-[46mm_1fr] gap-[4mm] border-b border-black/15 py-[2.3mm]">
              <dt className="m-0 text-[8.5pt] font-light leading-[1.5] text-neutral-600">{f.k}</dt>
              <dd className="m-0 text-[9.5pt] font-medium leading-[1.5]">{f.ltr ? <bdi>{f.v}</bdi> : f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Interior>
  );
}

/* 3 · Services = traits cards: large rounded tiles, a big heading word and a short line */
export function ServicesSheet({ data, dir, className }: SheetProps) {
  const rtl = dir === "rtl";
  const s = data.services;
  const [first, ...rest] = s.items;
  const tile = (it: (typeof s.items)[number], active: boolean, big?: boolean) => (
    <div
      key={it.word}
      className={cn("flex flex-col justify-between rounded-[7mm] p-[7mm]", big ? "h-[62mm]" : "h-[58mm]")}
      style={{ backgroundColor: active ? GREEN : MINT_SOFT }}
    >
      <span className={cn(DISPLAY, "font-bold leading-none", big ? "text-[34pt]" : "text-[26pt]", !rtl && "tracking-[-0.04em]")}>
        {it.word}
      </span>
      <div className="flex flex-col gap-[1.5mm]">
        <div className="text-[10pt] font-semibold leading-[1.35]">{it.title}</div>
        <div className="text-[9pt] font-light leading-[1.6]">{it.body}</div>
      </div>
    </div>
  );
  return (
    <Interior data={data} dir={dir} n={3} className={className}>
      <div className="mb-[7mm] flex flex-col gap-[3mm]">
        <Eyebrow rtl={rtl}>{s.eyebrow}</Eyebrow>
        <h2 className={cn("m-0 text-[22pt] font-bold leading-[1.2]", !rtl && "tracking-[-0.03em]")}>{s.title}</h2>
        <p className="m-0 max-w-[140mm] text-[10.5pt] font-light leading-[1.7]">{s.intro}</p>
      </div>
      <div className="grid grid-cols-2 gap-[4mm]">
        <div className="col-span-2">{tile(first, true, true)}</div>
        {rest.map((it) => tile(it, false))}
      </div>
    </Interior>
  );
}

/* 4 · Work = families rhythm: one ruled row per product, big name, line, URL, image */
export function WorkSheet({ data, dir, className }: SheetProps) {
  const rtl = dir === "rtl";
  const w = data.work;
  return (
    <Interior data={data} dir={dir} n={4} className={className}>
      <div className="mb-[5mm] flex flex-col gap-[3mm]">
        <Eyebrow rtl={rtl}>{w.eyebrow}</Eyebrow>
        <h2 className={cn("m-0 text-[22pt] font-bold leading-[1.2]", !rtl && "tracking-[-0.03em]")}>{w.title}</h2>
        <p className="m-0 max-w-[140mm] text-[10pt] font-light leading-[1.6]">{w.intro}</p>
      </div>
      <div className="flex flex-1 flex-col border-t border-[#808080]">
        {w.items.map((it, i) => (
          <div key={it.url} className="flex flex-1 items-center gap-[6mm] border-b border-[#808080] py-[2.5mm]">
            <div className="flex min-w-0 flex-1 flex-col gap-[1.4mm]">
              <span className="text-[7.5pt] font-semibold leading-none" style={{ color: GREEN_TEXT }}>
                {it.sector}
              </span>
              <span className={cn(DISPLAY, "text-[22pt] font-bold leading-[1.05]", !rtl && "tracking-[-0.04em]")}>{it.name}</span>
              <span className="text-[8.5pt] font-light leading-[1.5]">{it.line}</span>
              <bdi className="text-[8pt] font-medium leading-none">{it.url}</bdi>
            </div>
            <div
              className="relative h-[27mm] w-[44mm] shrink-0 overflow-hidden rounded-[4mm]"
              style={{ backgroundColor: i % 2 ? MINT_SOFT : GREEN }}
            >
              {it.image ? (
                // eslint-disable-next-line @next/next/no-img-element -- eager so the PDF never captures a blank image
                <img
                  src={it.image}
                  alt={it.name}
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={cn(DISPLAY, "text-[30pt] font-bold leading-none")}>{Array.from(it.name)[0]}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-[3mm] text-[8pt] font-light text-neutral-500">{w.note}</div>
    </Interior>
  );
}

/* 5 · How we work = "Trials": a black page, eyebrow, headline, lede, a row of true numbers */
export function HowSheet({ data, dir, className }: SheetProps) {
  const rtl = dir === "rtl";
  const h = data.how;
  return (
    <Interior data={data} dir={dir} n={5} className={className} dark>
      <Eyebrow rtl={rtl} color={MINT}>
        {h.eyebrow}
      </Eyebrow>
      <h2 className={cn("m-0 mt-[4mm] text-[28pt] font-bold leading-[1.18]", !rtl && "tracking-[-0.04em]")}>{h.title}</h2>
      <p className="m-0 mt-[4mm] max-w-[140mm] text-[10.5pt] font-light leading-[1.7] text-neutral-300">{h.lede}</p>

      <div className="mt-[10mm] grid grid-cols-5 gap-[3mm] border-t border-white/25 pt-[6mm]">
        {h.stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-[2mm]">
            <span
              className="text-[30pt] font-bold leading-none tracking-[-0.04em]"
              style={{ color: MINT, fontFamily: bricolage.style.fontFamily }}
              dir="ltr"
            >
              {s.n}
            </span>
            <span className="text-[8pt] font-light leading-[1.45] text-neutral-300">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-[10mm] text-[11pt] font-semibold">{h.stepsTitle}</div>
      <ol className="m-0 mt-[3mm] list-none border-t border-white/25 p-0">
        {h.steps.map((s, i) => (
          <li key={s.title} className="flex items-center gap-[5mm] border-b border-white/15 py-[3mm]">
            <span
              className="flex size-[8mm] shrink-0 items-center justify-center rounded-full text-[10pt] font-bold text-black"
              style={{ backgroundColor: MINT, fontFamily: bricolage.style.fontFamily }}
              dir="ltr"
            >
              {i + 1}
            </span>
            <div className="flex flex-col gap-[0.8mm]">
              <span className="text-[10.5pt] font-semibold leading-[1.4]">{s.title}</span>
              <span className="text-[9pt] font-light leading-[1.5] text-neutral-300">{s.body}</span>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-auto grid grid-cols-2 gap-[8mm]">
        {h.principles.map((p) => (
          <div key={p.title}>
            <div className="mb-[1.2mm] text-[9.5pt] font-semibold leading-[1.4]">{p.title}</div>
            <div className="text-[8.5pt] font-light leading-[1.55] text-neutral-300">{p.body}</div>
          </div>
        ))}
      </div>
      <div className="mt-[6mm] flex flex-wrap items-center gap-[2.5mm]" dir="ltr">
        <span className="me-[2mm] text-[8.5pt] font-semibold">{h.stackTitle}</span>
        {h.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-white/30 px-[3.5mm] py-[1.6mm] text-[8.5pt] font-medium leading-none"
            style={{ fontFamily: bricolage.style.fontFamily }}
          >
            {s}
          </span>
        ))}
      </div>
    </Interior>
  );
}

/* 6 · Team + contact = mint CTA card, then the footer bar */
export function TeamSheet({ data, dir, className }: SheetProps) {
  const rtl = dir === "rtl";
  const t = data.team;
  const rows: [string, string][] = [
    [t.labels.email, CONTACT.email],
    [t.labels.sales, CONTACT.sales],
    [t.labels.phone, CONTACT.phone],
    [t.labels.web, CONTACT.web],
  ];
  return (
    <Interior data={data} dir={dir} n={6} className={className} bar>
      <div className="mb-[7mm] flex flex-col gap-[3mm]">
        <Eyebrow rtl={rtl}>{t.eyebrow}</Eyebrow>
        <h2 className={cn("m-0 text-[22pt] font-bold leading-[1.2]", !rtl && "tracking-[-0.03em]")}>{t.title}</h2>
      </div>

      <div className="flex flex-col gap-[1.5mm] border-t border-black pt-[4mm]">
        <div className={cn(DISPLAY, "text-[20pt] font-bold leading-[1.2]", !rtl && "tracking-[-0.03em]")}>{t.founder.name}</div>
        <div className="text-[9pt] font-semibold" style={{ color: GREEN_TEXT }}>
          {t.founder.role}
        </div>
        <div className="max-w-[150mm] text-[10pt] font-light leading-[1.7]">{t.founder.bio}</div>
      </div>

      <div className="mb-[3mm] mt-[7mm] text-[11pt] font-semibold">{t.teamTitle}</div>
      <div className="grid grid-cols-3 gap-[4mm]">
        {t.roles.map((r) => (
          <div key={r.title} className="rounded-[5mm] p-[4.5mm]" style={{ backgroundColor: MINT_SOFT }}>
            <div className="mb-[1.5mm] text-[9.5pt] font-semibold leading-[1.4]">{r.title}</div>
            <div className="text-[8.5pt] font-light leading-[1.55]">{r.body}</div>
          </div>
        ))}
      </div>

      <div className="mt-auto rounded-[9mm] p-[8mm]" style={{ backgroundColor: MINT }}>
        <div className={cn(DISPLAY, "mb-[4mm] text-[20pt] font-bold leading-[1.2]", !rtl && "tracking-[-0.03em]")}>
          {t.contactTitle}
        </div>
        <div className="flex items-stretch justify-between gap-[8mm]">
          <dl className="m-0 flex flex-1 flex-col">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[34mm_1fr] gap-[3mm] border-b border-black/20 py-[2.3mm]">
                <dt className="m-0 text-[8.5pt] font-light">{k}</dt>
                <dd className="m-0 text-[9.5pt] font-semibold">
                  <bdi>{v}</bdi>
                </dd>
              </div>
            ))}
            <div className="grid grid-cols-[34mm_1fr] gap-[3mm] py-[2.3mm]">
              <dt className="m-0 text-[8.5pt] font-light">{t.labels.address}</dt>
              <dd className="m-0 text-[9.5pt] font-semibold leading-[1.5]">{t.address}</dd>
            </div>
          </dl>
          <div className="flex w-[36mm] shrink-0 flex-col items-center justify-center gap-[2mm]">
            <div className="rounded-[4mm] bg-white p-[2mm]">
              {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, must print crisp */}
              <img src="/databayt-qr.svg" alt="QR" loading="eager" decoding="sync" className="size-[32mm]" />
            </div>
            <span className="text-center text-[7.5pt] font-light leading-[1.4]">{t.scan}</span>
          </div>
        </div>
      </div>
    </Interior>
  );
}

export const SHEETS = [CoverSheet, AboutSheet, ServicesSheet, WorkSheet, HowSheet, TeamSheet];
