import Link from "next/link";

import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TeamList } from "@/components/shared/TeamList";
import { team } from "@/content/team";

export function Founders() {
  return (
    <Section labelledBy="founders-title">
      <SectionHeading
        id="founders-title"
        title="The people you'll work with"
        description="Quadgentics is run by its four co-founders in Karachi."
        className="[&_p]:text-muted"
      />
      <div className="mt-8 lg:mt-10">
        <TeamList members={team} />
      </div>
      <Link href="/about" className="mt-8 inline-block font-semibold text-accent-strong underline underline-offset-4">
        More about Quadgentics
      </Link>
    </Section>
  );
}
