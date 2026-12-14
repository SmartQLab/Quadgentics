import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { processSteps } from "@/content/home";

/** The engagement sequence, drawn as a connected timeline (vertical on mobile, horizontal on desktop). */
export function HowWeWork() {
  return (
    <Section tone="mist" labelledBy="process-title">
      <SectionHeading
        id="process-title"
        title="How we work"
        description="No commitment until you have seen a scoped plan. Here is what happens after you get in touch."
        className="[&_p]:text-muted"
      />
      <ol className="relative mt-10 grid gap-8 lg:mt-14 lg:grid-cols-4 lg:gap-6">
        {/* connecting rail */}
        <span
          aria-hidden
          className="absolute top-5 bottom-5 left-5 w-0.5 bg-accent-strong/25 lg:top-5 lg:right-[12.5%] lg:bottom-auto lg:left-[1.25rem] lg:h-0.5 lg:w-auto"
        />
        {processSteps.map((step, i) => (
          <li key={step.title} className="relative grid grid-cols-[2.5rem_1fr] gap-x-4 lg:block">
            <span
              aria-hidden
              className="relative z-10 flex size-10 items-center justify-center rounded-full bg-accent-strong font-display text-lg font-bold text-white ring-4 ring-mist"
            >
              {i + 1}
            </span>
            <div className="lg:mt-5 lg:pr-4">
              <h3 className="text-title font-semibold">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
