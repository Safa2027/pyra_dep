import type { Metadata, Viewport } from "next";
import { Anton, DM_Sans, Space_Mono } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title, description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: site.url, siteName: site.name, locale: "fr_FR", type: "website", images: ["/brand/og.png"] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/brand/og.png"] },
};
export const viewport: Viewport = { themeColor: "#E7D8C4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" dir="ltr" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:bg-ink focus:p-3 focus:text-paper">Aller au contenu</a>
        {children}
      </body>
    </html>
  );
}
