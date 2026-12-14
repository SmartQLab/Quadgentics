import Link from "next/link";

import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import type { Product } from "@/types/content";

import { ServiceVisual } from "./ServiceVisual";

export function ServiceHero({ service }: { service: Product }) {
  return (
    <section aria-labelledby="service-title" className="hero-pad bg-ink text-white">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/services" className="link-underline hover:text-white">
                Services
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-white">
              {service.name}
            </li>
          </ol>
        </nav>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1 id="service-title" className="text-display font-semibold">
              {service.name}
            </h1>
            <p className="mt-5 text-title font-medium text-white">{service.tagline}</p>
            <p className="mt-4 max-w-xl text-lead text-ink-muted">{service.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#get-consultation" variant="inverse">
                Get a Free Consultation
              </ButtonLink>
              <ButtonLink href={`/contact?type=general&product=${service.slug}`} variant="ghost-inverse">
                Ask a Question
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ServiceVisual kind={service.visual} tone="dark" className="h-[22rem]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
