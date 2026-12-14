import type { Metadata } from "next";
import { Suspense } from "react";

import { ContactForm } from "@/components/forms/ContactForm";
import { ContactFormFromParams } from "@/components/forms/ContactFormFromParams";
import { Container } from "@/components/shared/Container";
import { getServices, getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Talk to Quadgentics about a project, a free consultation or a partnership.",
  path: "/contact",
});

const nextSteps = [
  { title: "We review your message", text: "Your inquiry goes to the right person on our team." },
  { title: "We reply to your email", text: "We'll come back with questions or a proposed time to talk." },
  { title: "A focused conversation", text: "A short call to understand your goals and where we can help." },
];

export default async function ContactPage() {
  const [services, settings] = await Promise.all([getServices(), getSiteSettings()]);
  const options = services.map(({ slug, name }) => ({ slug, name }));

  return (
    <>
      <section aria-labelledby="contact-title" className="hero-pad bg-paper">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h1 id="contact-title" className="text-headline font-semibold text-balance">
              Let&apos;s talk about your project
            </h1>
            <p className="mt-5 text-lead text-muted">
              Have an idea, business challenge or project in mind? Get in touch with us and let&apos;s explore how we
              can help. The first consultation is free.
            </p>
          </div>

          <div
            id="form"
            className="sm:rounded-xl sm:border sm:border-line sm:bg-paper sm:p-10 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1"
          >
            <h2 className="sr-only">Contact form</h2>
            <Suspense fallback={<ContactForm products={options} />}>
              <ContactFormFromParams products={options} />
            </Suspense>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-title font-semibold">What happens next</h2>
            <ol className="mt-4 border-t border-line">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="flex gap-5 border-b border-line py-5">
                  <span className="font-display text-lg leading-6 font-bold text-accent-strong">{i + 1}</span>
                  <div>
                    <p className="font-semibold">{s.title}</p>
                    <p className="mt-1 text-sm text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            {(settings.contactEmail || settings.contactPhone || settings.address) && (
              <dl className="mt-8 space-y-4">
                {settings.contactEmail && (
                  <div>
                    <dt className="font-semibold">Email</dt>
                    <dd>
                      <a href={`mailto:${settings.contactEmail}`} className="link-underline text-accent-strong">
                        {settings.contactEmail}
                      </a>
                    </dd>
                  </div>
                )}
                {settings.contactPhone && (
                  <div>
                    <dt className="font-semibold">Phone</dt>
                    <dd>
                      <a href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`} className="link-underline text-accent-strong">
                        {settings.contactPhone}
                      </a>
                    </dd>
                  </div>
                )}
                {settings.address && (
                  <div>
                    <dt className="font-semibold">Office</dt>
                    <dd className="text-muted">{settings.address}</dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
