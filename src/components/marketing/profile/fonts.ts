import { Bricolage_Grotesque, Figtree, IBM_Plex_Sans_Arabic } from "next/font/google";

// The seek pairing (~/seek src/components/atom/fonts.ts): Bricolage Grotesque for
// display, Figtree for body, IBM Plex Sans Arabic for Arabic. All OFL, so the PDF
// may embed them.
export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
export const figtree = Figtree({ subsets: ["latin"], display: "swap" });
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});
