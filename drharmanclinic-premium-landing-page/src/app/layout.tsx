import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/inter";
import "@fontsource-variable/vazirmatn";
import { isRtl } from "@/lib/i18n";
import { SEO_META, SITE_URL } from "@/lib/seo";
import { getRequestLang } from "@/lib/server-lang";
import { SITE_VARIANT } from "@/lib/variant";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_META.en.title,
    template: "%s",
  },
  description: SEO_META.en.description,
  applicationName: "Dr. Harman Saber Nanekeli's Clinic",
  authors: [{ name: "Dr. Harman Saber Nanekeli", url: "https://orcid.org/0009-0005-2460-2297" }],
  creator: "Dr. Harman Saber Nanekeli",
  publisher: "Dr. Harman Saber Nanekeli's Clinic — CMC Private Hospital",
  verification: {
    google: "nyPLehKEiiOjca28ayfBITVGKoN5enbQVAYpHRLdyfo",
  },
  formatDetection: {
    telephone: true,
    address: false,
    email: false,
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getRequestLang();
  return (
    <html lang={lang} dir={isRtl(lang) ? "rtl" : "ltr"} data-variant={SITE_VARIANT} suppressHydrationWarning>
      <body className="bg-canvas text-ink antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
