import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { siteSettings } from "@/content/site";

interface FinalCTAProps {
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function FinalCTA({
  title = "Have an idea? Let's build it.",
  description = "Book a free consultation. We'll talk through your goals and suggest a practical first step.",
  ctaLabel = "Book a free consultation",
  ctaHref = "/contact",
}: FinalCTAProps) {
  const { contactEmail, contactPhone } = siteSettings;
  return (
    <section aria-labelledby="final-cta-title" className="section-y bg-ink text-white">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 id="final-cta-title" className="text-display font-semibold text-balance lg:col-span-7">
            {title}
          </h2>
          <div className="lg:col-span-5">
            <p className="text-lead text-ink-muted">{description}</p>
            <ButtonLink href={ctaHref} variant="inverse" className="mt-6">
              {ctaLabel}
            </ButtonLink>
            {(contactEmail || contactPhone) && (
              <p className="mt-5 text-sm text-ink-muted">
                Or reach us directly:{" "}
                {contactEmail && (
                  <a href={`mailto:${contactEmail}`} className="font-semibold text-white underline underline-offset-4">
                    {contactEmail}
                  </a>
                )}
                {contactEmail && contactPhone && " or "}
                {contactPhone && (
                  <a
                    href={`tel:${contactPhone.replace(/\s+/g, "")}`}
                    className="font-semibold whitespace-nowrap text-white underline underline-offset-4"
                  >
                    {contactPhone}
                  </a>
                )}
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
