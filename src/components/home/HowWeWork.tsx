import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { processSteps } from "@/content/home";

export function HowWeWork() {
  return (
    <Section tone="ink" labelledBy="process-title">
      <SectionHeading
        id="process-title"
        title="How we work"
        description="No commitment until you have seen a scoped plan. Here is what happens after you get in touch."
        align="split"
        className="[&_p]:text-ink-muted"
      />
      <ol className="mt-10 grid gap-px overflow-hidden rounded-xl bg-ink-line sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <li key={step.title} className="bg-ink p-6 lg:p-7">
            <span className="font-display text-4xl leading-none font-bold text-accent" aria-hidden>
              {i + 1}
            </span>
            <h3 className="mt-5 text-title font-semibold">
              <span className="sr-only">Step {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 text-ink-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
