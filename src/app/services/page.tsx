import type { Metadata } from "next";

import { FinalCTA } from "@/components/home/FinalCTA";
import { ServiceCard } from "@/components/services/ServiceCard";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "From intelligent automation to custom software, Quadgentics provides digital solutions that help businesses work smarter and grow faster.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHero
        title="Technology built to help you grow."
        description="From intelligent automation to custom software, we provide digital solutions that help businesses work smarter and grow faster."
      />
      <Section>
        <h2 className="sr-only">All services</h2>
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} {...s} />
          ))}
        </div>
      </Section>
      <FinalCTA
        title="Not sure which service you need?"
        description="Tell us the problem. We'll help you choose the right approach in a free consultation."
        ctaLabel="Get a Free Consultation"
      />
    </>
  );
}
