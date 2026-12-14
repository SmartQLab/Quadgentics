import { Section } from "@/components/shared/Section";
import { cn } from "@/lib/utils";

interface PartnershipProps {
  title: string;
  body: string;
  tone?: "ink" | "mist";
}

/** "Partnership" section — the brief's one approved partner, Antech Solution. */
export function Partnership({ title, body, tone = "ink" }: PartnershipProps) {
  const dark = tone === "ink";
  return (
    <Section tone={tone} labelledBy="partnership-title">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <p className={cn("text-sm font-semibold", dark ? "text-accent" : "text-accent-strong")}>
            In partnership with Antech Solution
          </p>
          <h2 id="partnership-title" className="mt-3 text-headline font-semibold text-balance">
            {title}
          </h2>
        </div>
        <p className={cn("text-lead text-pretty lg:col-span-5", dark ? "text-ink-muted" : "text-muted")}>{body}</p>
      </div>
    </Section>
  );
}
