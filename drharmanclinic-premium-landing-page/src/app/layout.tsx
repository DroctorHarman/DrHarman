import type { Metadata } from "next";
import type { ReactNode } from "react";
import { isRtl } from "@/lib/i18n";
import { getRequestLang } from "@/lib/server-lang";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dr-harman.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dr. Harman Saber Nanekeli's Clinic | General & Laparoscopic Surgeon, Erbil",
  description:
    "Board-certified Senior Specialist in General & Laparoscopic Surgery in Erbil (MBChB, FICMS-GS, FICS, FMAS, DMAS, FGIE, FLBS). Gallbladder, hernia, thyroid, breast, colorectal laser and bariatric surgery at CMC Private Hospital.",
  openGraph: {
    type: "website",
    title: "Dr. Harman Saber Nanekeli — General & Laparoscopic Surgeon, Erbil",
    description:
      "Iraqi Board-certified (FICMS-GS) · FICS · CMC Private Hospital, Koya Street, Erbil. Clinic Sat–Wed 16:00–19:30. Call +964 750 357 7951.",
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getRequestLang();
  return (
    <html lang={lang} dir={isRtl(lang) ? "rtl" : "ltr"} suppressHydrationWarning>
      <body className="bg-canvas text-ink antialiased">{children}</body>
    </html>
  );
}
