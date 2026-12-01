import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import RevealOnScroll from "@/components/RevealOnScroll";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const sans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const SITE = "46 The Harley Street Implant Centre";

export const metadata: Metadata = {
  title: { default: SITE, template: `%s · ${SITE}` },
  description:
    "Dental implants and oral surgery at 46 Harley Street, London. Dr Anthony James is the lead clinician. Call the clinic to arrange a consultation.",
  icons: { icon: "/assets/logo-mark.png" },
  // Preview build for a pitch: keep it out of Google so it never competes
  // with the clinic's real website.
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <RevealOnScroll />
      </body>
    </html>
  );
}
