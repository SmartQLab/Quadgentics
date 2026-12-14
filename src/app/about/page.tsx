import type { Metadata } from "next";

import { CaseStudyCard } from "@/components/home/CaseStudies";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Partnership } from "@/components/home/Partnership";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getCaseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About & Projects",
  description:
    "Quadgentics is a Karachi-based software house focused on building innovative digital products and technology solutions.",
  path: "/about",
});

export default async function AboutPage() {
  const studies = await getCaseStudies();
  return (
    <>
      <PageHero
        title="Meet Quadgentics"
        description="Quadgentics is a Karachi-based software house focused on building innovative digital products and technology solutions. We bring together software development, artificial intelligence, automation and creative design to help businesses transform ideas into reality."
      />

      <Section labelledBy="mission-title">
        <h2 id="mission-title" className="sr-only">
          Mission and vision
        </h2>
        <dl className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div className="border-t-2 border-accent-strong pt-6">
            <dt className="font-display text-title font-semibold">Our mission</dt>
            <dd className="mt-3 text-lead text-muted text-pretty">
              To empower businesses with innovative technology and creative digital solutions that make a lasting
              impact.
            </dd>
          </div>
          <div className="border-t-2 border-ink pt-6">
            <dt className="font-display text-title font-semibold">Our vision</dt>
            <dd className="mt-3 text-lead text-muted text-pretty">
              To become a trusted technology partner for businesses worldwide through innovation, quality and
              continuous growth.
            </dd>
          </div>
        </dl>
      </Section>

      <Partnership
        title="Strong partnerships, greater possibilities."
        body="Quadgentics collaborates with Antech Solution to expand its capabilities and deliver a wider range of software, AI and digital services."
      />

      <Section id="projects" labelledBy="projects-title">
        <SectionHeading
          id="projects-title"
          title="Our projects"
          description="We publish client work only with the client's written approval."
          align="split"
        />
        <div className="mt-10">
          {studies.length > 0 ? (
            <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {studies.map((s) => (
                <CaseStudyCard key={s.slug} study={s} />
              ))}
            </ul>
          ) : (
            <EmptyState
              title="No client projects are published yet."
              description="Case studies will appear here once clients approve them. Until then, ask us on a free consultation call and we'll walk you through relevant experience."
              ctaLabel="Ask about our experience"
              ctaHref="/contact"
            />
          )}
        </div>
      </Section>

      <FinalCTA
        title="Let's create something exceptional."
        description="Have a project in mind? We'd love to hear about it."
        ctaLabel="Start a Project"
      />
    </>
  );
}
