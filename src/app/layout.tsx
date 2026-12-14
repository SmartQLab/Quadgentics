import type { Metadata, Viewport } from "next";
import { Manrope, Saira_Semi_Condensed } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getServices, getSiteSettings } from "@/lib/content";
import { getSiteUrl, isIndexingAllowed } from "@/lib/site-url";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// Display face for headings: squared forms echo the QUADGENTICS wordmark.
const saira = Saira_Semi_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-saira",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Quadgentics: websites, software and automation from Karachi",
    template: "%s | Quadgentics",
  },
  description:
    "Quadgentics is a Karachi-based software house focused on building innovative digital products and technology solutions through AI, software development, automation and creative design.",
  applicationName: "Quadgentics",
  openGraph: { siteName: "Quadgentics", type: "website", locale: "en" },
  twitter: { card: "summary_large_image" },
  robots: isIndexingAllowed() ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#101827",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [services, settings] = await Promise.all([getServices(), getSiteSettings()]);
  const navServices = services.map(({ name, slug, category }) => ({ name, slug, category }));

  return (
    <html lang="en" className={`${manrope.variable} ${saira.variable}`}>
      <body className="min-h-dvh antialiased">
        <Header services={navServices} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer settings={settings} services={navServices} />
      </body>
    </html>
  );
}
