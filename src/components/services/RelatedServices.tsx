import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/shared/Section";

interface RelatedServicesProps {
  current: string;
  services: { slug: string; name: string; tagline: string }[];
}

/** Cross-links to the other services: most projects combine more than one. */
export function RelatedServices({ current, services }: RelatedServicesProps) {
  const others = services.filter((s) => s.slug !== current);
  if (others.length === 0) return null;
  return (
    <Section labelledBy="related-title" className="border-t border-line">
      <h2 id="related-title" className="text-headline font-semibold">
        Often combined with
      </h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {others.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="group flex h-full flex-col rounded-xl border border-line p-5 transition-colors hover:border-accent-strong focus-visible:border-accent-strong"
            >
              <span className="font-display text-lg font-semibold">{s.name}</span>
              <span className="mt-1 mb-4 flex-1 text-sm text-muted">{s.tagline}</span>
              <ArrowRight
                aria-hidden
                className="size-5 text-accent-strong transition-transform group-hover:translate-x-1"
              />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
