import type { Metadata } from "next";
import { getDictionary } from "@/components/internationalization/dictionaries";
import type { Locale } from "@/components/internationalization/config";
import { pageMetadata } from "@/lib/seo";
import ProfileContent from "@/components/marketing/profile/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { title, description } = (await getDictionary(lang)).metadata.pages.profile;
  // Unlisted: a link for tender evaluators and clients, kept out of the index and the sitemap.
  return { ...pageMetadata({ lang, path: "/profile", title, description }), robots: { index: false } };
}

export default async function Profile({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const { title, description } = (await getDictionary(lang)).metadata.pages.profile;
  return (
    <ProfileContent
      lang={lang}
      title={title}
      description={description}
      download={lang === "ar" ? "تنزيل PDF" : "Download PDF"}
    />
  );
}
