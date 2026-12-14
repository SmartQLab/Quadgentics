import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { BuildBoard } from "@/components/visuals/Panels";

export function Hero({ email }: { email?: string | null }) {
  return (
    <section aria-labelledby="hero-title" className="hero-pad bg-paper">
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h1 id="hero-title" className="text-display font-semibold text-balance lg:text-[3.75rem]">
            Websites, software and automation for startups and growing businesses.
          </h1>
          <p className="mt-6 max-w-[52ch] text-lead text-muted text-pretty">
            Quadgentics is a software house in Karachi. Tell us what is slowing your business down. We scope the right
            fix with you first, then build it.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Get a Free Consultation</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore Services
            </ButtonLink>
          </div>
          {email && (
            <p className="mt-5 text-sm text-muted">
              Prefer email? Write to{" "}
              <a href={`mailto:${email}`} className="font-semibold text-accent-strong underline underline-offset-4">
                {email}
              </a>
            </p>
          )}
        </div>
        <BuildBoard className="lg:col-span-7" />
      </Container>
    </section>
  );
}
