import type { Metadata } from "next";
import { getDictionary } from "@/components/internationalization/dictionaries";
import type { Locale } from "@/components/internationalization/config";
import { pageMetadata } from "@/lib/seo";
import BrochureContent from "@/components/marketing/brochure/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { title, description } = (await getDictionary(lang)).metadata.pages.brochure;
  // Unlisted: a link for schools and the sales team, kept out of the index and the sitemap.
  return { ...pageMetadata({ lang, path: "/brochure", title, description }), robots: { index: false } };
}

export default async function Brochure({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const { title, description } = (await getDictionary(lang)).metadata.pages.brochure;
  return (
    <BrochureContent
      lang={lang}
      title={title}
      description={description}
      download={lang === "ar" ? "تنزيل PDF" : "Download PDF"}
    />
  );
}
