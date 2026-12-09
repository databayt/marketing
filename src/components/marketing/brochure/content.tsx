"use client";

import type { Locale } from "@/components/internationalization/config";
import { SheetBook } from "../profile/book";
import { brochure } from "./data";
import { SHEETS } from "./sheet";

export default function BrochureContent(props: {
  lang: Locale;
  title: string;
  description: string;
  download: string;
}) {
  return (
    <SheetBook
      {...props}
      pdf={`/brochure/balqalam-brochure-${props.lang}.pdf`}
      sheets={SHEETS}
      data={brochure[props.lang === "ar" ? "ar" : "en"]}
    />
  );
}
