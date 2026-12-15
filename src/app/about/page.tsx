import type { Metadata } from "next";
import Link from "next/link";

import { CaseStudyCard } from "@/components/home/CaseStudies";
import { FinalCTA } from "@/components/home/FinalCTA";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TeamList } from "@/components/shared/TeamList";
import { team } from "@/content/team";
import { getCaseStudies, getServices, getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About & Projects",
  description:
    "Quadgentics is a Karachi-based software house focused on building innovative digital products and technology solutions.",
  path: "/about",
});

export default async function AboutPage() {
  const [studies, services, settings] = await Promise.all([getCaseStudies(), getServices(), getSiteSettings()]);
  return (
    <>
      <PageHero
        title="Meet Quadgentics"
        description="Quadgentics is a Karachi-based software house focused on building innovative digital products and technology solutions. We bring together software development, artificial intelligence, automation and creative design to help businesses transform ideas into reality."
      />

      <Section labelledBy="facts-title">
        <h2 id="facts-title" className="text-headline font-semibold">
          At a glance
        </h2>
        <dl className="mt-8 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-line py-5 sm:pr-6">
            <dt className="text-sm font-semibold text-accent-strong">Based in</dt>
            <dd className="mt-1 text-lg font-medium">Karachi, Pakistan</dd>
            <dd className="text-muted">Working with clients locally and remotely</dd>
          </div>
          <div className="border-b border-line py-5 sm:pr-6">
            <dt className="text-sm font-semibold text-accent-strong">What we build</dt>
            <dd className="mt-1">
              <ul className="space-y-0.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="link-underline">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="border-b border-line py-5 sm:pr-6">
            <dt className="text-sm font-semibold text-accent-strong">Partner</dt>
            <dd className="mt-1 text-lg font-medium">
              <a
                href="https://theantechsolution.cloud/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-accent-strong underline-offset-4 hover:text-accent-strong"
              >
                Antech Solution<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
            <dd className="text-muted">Extends the software, AI and digital services we can deliver</dd>
          </div>
          <div className="border-b border-line py-5">
            <dt className="text-sm font-semibold text-accent-strong">Talk to us</dt>
            {settings.contactEmail && (
              <dd className="mt-1">
                <a href={`mailto:${settings.contactEmail}`} className="link-underline">
                  {settings.contactEmail}
                </a>
              </dd>
            )}
            {settings.contactPhone && (
              <dd>
                <a href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`} className="link-underline">
                  {settings.contactPhone}
                </a>
              </dd>
            )}
          </div>
        </dl>
      </Section>

      <Section tone="mist" labelledBy="team-title">
        <SectionHeading
          id="team-title"
          title="The founders"
          description="Quadgentics is run by its four co-founders, the people you will work with."
          className="[&_p]:text-muted"
        />
        <div className="mt-8">
          <TeamList members={team} />
        </div>
      </Section>

      <Section labelledBy="mission-title" className="border-b border-line">
        <h2 id="mission-title" className="sr-only">
          Mission and vision
        </h2>
        <dl className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div className="border-t-2 border-accent-strong pt-5">
            <dt className="font-display text-title font-semibold">Our mission</dt>
            <dd className="mt-3 text-lead text-muted text-pretty">
              To empower businesses with innovative technology and creative digital solutions that make a lasting
              impact.
            </dd>
          </div>
          <div className="border-t-2 border-ink pt-5">
            <dt className="font-display text-title font-semibold">Our vision</dt>
            <dd className="mt-3 text-lead text-muted text-pretty">
              To become a trusted technology partner for businesses worldwide through innovation, quality and
              continuous growth.
            </dd>
          </div>
        </dl>
      </Section>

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
              ctaLabel="Book a free consultation"
              ctaHref="/contact"
            />
          )}
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
