import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Harman Saber Nanekeli's Clinic | General & Laparoscopic Surgeon, Erbil",
  description:
    "Board-certified Senior Specialist in General & Laparoscopic Surgery in Erbil (MBChB, FICMS-GS, FICS, FMAS, DMAS, FGIE, FLBS). Gallbladder, hernia, thyroid, breast, colorectal laser and bariatric surgery at CMC Private Hospital.",
  openGraph: {
    title: "Dr. Harman Saber Nanekeli's Clinic — Erbil",
    description: "Specialist General & Laparoscopic Surgeon, CMC Private Hospital, Erbil.",
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
