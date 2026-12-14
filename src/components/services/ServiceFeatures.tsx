import type { Feature } from "@/types/content";

/** Renders a feature grid. Returns nothing when there is no verified data. */
export function FeatureGrid({ items }: { items: Feature[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="grid gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => (
        <li key={f.title} className="bg-paper p-7 lg:p-9">
          <h3 className="text-title font-semibold">{f.title}</h3>
          <p className="mt-3 text-muted">{f.description}</p>
        </li>
      ))}
    </ul>
  );
}

/** Verified features only — the section disappears when the list is empty. */
export function ServiceFeatures({ features }: { features: Feature[] }) {
  if (features.length === 0) return null;
  return (
    <section aria-labelledby="features-title" className="bg-paper section-y">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <h2 id="features-title" className="text-headline font-semibold">
          Key capabilities
        </h2>
        <div className="mt-14">
          <FeatureGrid items={features} />
        </div>
      </div>
    </section>
  );
}
