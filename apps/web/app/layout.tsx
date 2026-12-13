import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Azeret_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { BRAND, KEYWORDS, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, TEAM, memberUrl } from "@/lib/site";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const azeret = Azeret_Mono({
  variable: "--font-azeret",
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
});

const TITLE = `${SITE_NAME}: ${SITE_TAGLINE.toLowerCase()}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: KEYWORDS,
  authors: TEAM.map((person) => ({ name: person.name, url: memberUrl(person) })),
  creator: "TAPat team",
  category: "finance",
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_PH", title: TITLE, description: SITE_DESCRIPTION, url: "/" },
  twitter: { card: "summary_large_image", title: TITLE, description: SITE_DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: BRAND.surface,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${azeret.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
