import type { FAQItem } from "@/types/content";

import { sharedFaq } from "./services";

/**
 * "How we work" — every step restates something already promised elsewhere
 * on the site (service FAQ, contact page "what happens next", service copy).
 * Do not add durations, prices or guarantees here without management approval.
 */
export const processSteps = [
  {
    title: "Get in touch",
    text: "Send a message through the contact form, email or phone. Tell us what you want to build or fix.",
  },
  {
    title: "Short discovery call",
    text: "We reply to arrange a short call to understand your goals and where we can help.",
  },
  {
    title: "Scoped proposal",
    text: "We propose an approach and scope the work around what you actually need, before development begins.",
  },
  {
    title: "Build and extend",
    text: "We build what was agreed, structured so it can be extended as your business grows.",
  },
];

/** Home FAQ: the objections a first-time client raises, answered only with facts we can stand behind. */
export const homeFaq: FAQItem[] = [
  {
    question: "What does the free consultation involve?",
    answer:
      "A short conversation about your goals and your current setup. It costs nothing and does not commit you to anything; if we're a good fit, we follow up with a proposed approach.",
  },
  {
    question: "Can we see projects you have built?",
    answer:
      "We publish client work only with the client's written approval, and none is published on this site yet. On the consultation call we can walk you through relevant experience directly.",
  },
  {
    question: "Who will we be working with?",
    answer:
      "Quadgentics is run by its four co-founders in Karachi: Ubaid Farhan (CEO), Muhammad Noman (CTO), Rao Faizan Raza (COO) and Anoosh Ali (Creative Head). Their LinkedIn profiles are linked on this page and on our About page.",
  },
  ...sharedFaq,
];
