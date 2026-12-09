"use client";

import type { Locale } from "@/components/internationalization/config";
import { SheetBook } from "./book";
import { profile } from "./data";
import { SHEETS } from "./sheet";

export default function ProfileContent(props: {
  lang: Locale;
  title: string;
  description: string;
  download: string;
}) {
  return (
    <SheetBook
      {...props}
      pdf={`/profile/databayt-profile-${props.lang}.pdf`}
      sheets={SHEETS}
      data={profile[props.lang === "ar" ? "ar" : "en"]}
    />
  );
}
