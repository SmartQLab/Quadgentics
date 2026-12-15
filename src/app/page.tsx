import type { Metadata } from "next";

import { FinalCTA } from "@/components/home/FinalCTA";
import { Founders } from "@/components/home/Founders";
import { HomeFAQ } from "@/components/home/HomeFAQ";
import { Hero } from "@/components/home/Hero";
import { HowWeWork } from "@/components/home/HowWeWork";
import { ServicesSection } from "@/components/home/ServicesSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { getServices, getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";

export const metadata: Metadata = pageMetadata({
  title: "Quadgentics: websites, software and automation from Karachi",
  description:
    "Quadgentics is a Karachi software house building websites, custom software and ERP, SaaS products, AI automation and design for growing businesses. Free first consultation.",
  path: "/",
  absoluteTitle: true,
});

export default async function HomePage() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: settings.companyName,
          url: absoluteUrl("/"),
          logo: absoluteUrl("/logo-icon.png"),
          description: settings.description,
          slogan: settings.tagline,
          areaServed: settings.markets,
          ...(settings.contactEmail ? { email: settings.contactEmail } : {}),
          ...(settings.social.length ? { sameAs: settings.social.map((s) => s.href) } : {}),
        }}
      />
      <Hero email={settings.contactEmail} />
      <ServicesSection services={services} />
      <HowWeWork />
      <Founders />
      <HomeFAQ />
      <FinalCTA />
    </>
  );
}
