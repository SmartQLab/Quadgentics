import { FAQList } from "@/components/services/ServiceFAQ";
import { Section } from "@/components/shared/Section";
import { homeFaq } from "@/content/home";

export function HomeFAQ() {
  return (
    <Section labelledBy="home-faq-title" className="border-t border-line">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 id="home-faq-title" className="text-headline font-semibold text-balance">
            Questions before you get in touch
          </h2>
        </div>
        <div className="lg:col-span-8">
          <FAQList items={homeFaq} />
        </div>
      </div>
    </Section>
  );
}
