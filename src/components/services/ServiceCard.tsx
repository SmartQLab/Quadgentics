import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Product } from "@/types/content";

import { ServiceVisual } from "./ServiceVisual";

type ServiceCardProps = Pick<Product, "name" | "slug" | "category" | "tagline" | "description" | "visual">;

/** Whole card is one link target; the title carries the accessible name. */
export function ServiceCard({ name, slug, tagline, description, visual }: ServiceCardProps) {
  return (
    <article className="group relative flex h-full flex-col">
      <ServiceVisual kind={visual} />
      <h3 className="mt-6 text-title font-semibold">
        <Link href={`/services/${slug}`} className="after:absolute after:inset-0">
          {name}
        </Link>
      </h3>
      <p className="mt-2 font-semibold text-text">{tagline}</p>
      <p className="mt-2 text-muted">{description}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-accent-strong">
        View service
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}
