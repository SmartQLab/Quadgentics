import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { Product } from "@/types/content";

type ServiceRow = Pick<Product, "name" | "slug" | "tagline">;

/** Services overview: one row per published service, each a link to its page. */
export function ServicesSection({ services }: { services: ServiceRow[] }) {
  return (
    <Section id="services" labelledBy="services-title" className="pt-0">
      <SectionHeading
        id="services-title"
        title="What we build"
        description="Five services, each focused on one outcome for your business."
        align="split"
      />
      <ul className="mt-10 border-t border-line lg:mt-14">
        {services.map((s) => (
          <li key={s.slug} className="border-b border-line">
            <Link
              href={`/services/${s.slug}`}
              className="group grid gap-1 py-5 transition-colors hover:bg-mist focus-visible:bg-mist sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-4 sm:py-6"
            >
              <span className="font-display text-title font-semibold text-ink sm:col-span-5">{s.name}</span>
              <span className="text-muted sm:col-span-6">{s.tagline}</span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong sm:col-span-1 sm:mt-0 sm:justify-self-end">
                <span className="sm:sr-only">View service</span>
                <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
