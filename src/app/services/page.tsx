import type { Metadata } from "next";

import { FinalCTA } from "@/components/home/FinalCTA";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ButtonLink } from "@/components/shared/ButtonLink";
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
        title="Services"
        description="Five ways we help businesses work smarter: from automating repetitive tasks to building the software your team runs on."
      />
      <Section>
        <h2 className="sr-only">All services</h2>
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} {...s} />
          ))}
          <article className="flex flex-col justify-center gap-6 rounded-xl bg-mist p-7">
            <div>
              <h3 className="text-title font-semibold">Not sure which one fits?</h3>
              <p className="mt-2 text-muted">
                Describe the problem you want solved. In a free consultation we&apos;ll suggest which service, or mix of
                services, makes sense.
              </p>
            </div>
            <ButtonLink href="/contact" variant="secondary" className="self-start">
              Book a free consultation
            </ButtonLink>
          </article>
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
