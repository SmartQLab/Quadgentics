import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";

import { HowWeWork } from "@/components/home/HowWeWork";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import { FeatureGrid, ServiceFeatures } from "@/components/services/ServiceFeatures";
import { RelatedServices } from "@/components/services/RelatedServices";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceScreenshots } from "@/components/services/ServiceScreenshots";
import { JsonLd } from "@/components/shared/JsonLd";
import { Section } from "@/components/shared/Section";
import { getService, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: "Service not found" };
  return pageMetadata({
    title: service.seoTitle ?? service.name,
    description: service.seoDescription ?? service.description,
    path: `/services/${service.slug}`,
    absoluteTitle: Boolean(service.seoTitle),
  });
}

function ListSection({ id, title, items }: { id: string; title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <Section labelledBy={id} className="border-t border-line">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id={id} className="text-headline font-semibold">
            {title}
          </h2>
        </div>
        <ul className="flex flex-wrap content-start gap-3 lg:col-span-8">
          {items.map((item) => (
            <li key={item} className="rounded-full border border-line px-5 py-2.5 font-medium">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const [service, services] = await Promise.all([getService(slug), getServices()]);
  if (!service) notFound();

  const serviceOptions = services.map(({ slug, name }) => ({ slug, name }));
  const related = services.map(({ slug, name, tagline }) => ({ slug, name, tagline }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Services", item: absoluteUrl("/services") },
            { "@type": "ListItem", position: 2, name: service.name, item: absoluteUrl(`/services/${service.slug}`) },
          ],
        }}
      />
      <ServiceHero service={service} />

      <Section labelledBy="challenge-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="challenge-title" className="text-headline font-semibold text-balance">
              Problems this solves
            </h2>
            <p className="mt-5 text-lead text-muted text-pretty">{service.overview}</p>
          </div>
          <ul className="border-t border-line lg:col-span-6 lg:col-start-7">
            {service.challenges.map((c) => (
              <li key={c} className="flex gap-4 border-b border-line py-5 text-lg">
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-accent-strong" strokeWidth={2} />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ServiceFeatures features={service.features} />
      <ServiceScreenshots service={service} />

      {service.useCases.length > 0 && (
        <Section labelledBy="usecases-title" className="border-t border-line">
          <h2 id="usecases-title" className="max-w-3xl text-headline font-semibold text-balance">
            What we can build for you
          </h2>
          <div className="mt-10 lg:mt-14">
            <FeatureGrid items={service.useCases} />
          </div>
        </Section>
      )}

      <ListSection id="integrations-title" title="Works with" items={service.integrations} />
      <ListSection id="deployment-title" title="Deployment options" items={service.deployment} />

      <HowWeWork />
      <ServiceFAQ items={service.faq} />
      <ServiceCTA service={service} services={serviceOptions} />
      <RelatedServices current={service.slug} services={related} />
    </>
  );
}
