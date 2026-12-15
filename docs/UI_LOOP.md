# UI improvement loop

A build → critique → fix loop for quadgentics.com. Each round, a fresh reviewer who has not seen the code judges the site as a paying client would, from screenshots (375px and 1440px) and the running production build. The biggest problems get fixed first. A round only ships after `npm run check`, `npm run test:e2e`, and a screenshot audit (console errors, broken links, horizontal scroll) all pass.

Stop condition: every score 9+ and the reviewer says "I would contact them", or 6 rounds, or 2 rounds in a row without improvement.

## Target visitor

A business owner or operations lead, mostly in Pakistan, choosing a software house for a website, an ERP/internal system, a SaaS product, automation (WhatsApp bots, chatbots, AI agents) or design work. They are spending their own money, have probably been burned by an agency before, and are comparing 3–5 firms in a few minutes each, often on a phone.

### Their doubts

- "What exactly do you build, and is my problem one of them?"
- "Are you a real company? Who is behind this? Where are you?"
- "Have you built anything like this before? Can I see it?"
- "How does working with you go? What happens after I send a message?"
- "Will I be stuck with something only you can maintain?"
- "What does it cost, and how do I avoid committing before I know?"
- "How fast will you reply, and can I just talk to someone (WhatsApp/phone)?"

### What we can answer honestly today

| Doubt | Honest answer available in the repo |
| --- | --- |
| What you build | Five published services with one-line outcomes (`src/content/services.ts`) |
| Real company / where | Karachi, Pakistan; email `info@quadgentics.com`; phone `+92 310 2104511`; partnership with Antech Solution |
| How working together goes | Contact → short call to understand goals → approach proposed and work scoped before development begins (service FAQ, contact page "what happens next") |
| Low-risk first step | Free consultation (existing CTA) |
| Past work | **Not yet.** No approved projects, testimonials or numbers exist. The site says so honestly. |

### Proof we need from the business (cannot be invented)

1. 2–3 projects that clients have approved for publication: name or anonymised industry, the problem, what was built, and a screenshot.
2. Any client quote with written permission to use it, including name, role and company.
3. Team or founder names and photos, and optionally LinkedIn links.
4. Registered company details (SECP/NTN) or an office address if you're willing to publish them.
5. Social profiles (LinkedIn, GitHub, Behance/Dribbble for the design work).
6. Real reply-time commitment and pricing approach (e.g. "fixed quote after discovery"), if management agrees to state them.

## Design plan

**Concept: show the work, not a metaphor.** The hero shows real interface pieces for each service: a WhatsApp-style bot chat, a website frame, an ERP table, a SaaS dashboard skeleton and a brand/type sheet. They are rendered as server HTML/SVG, so they are visible at first paint, legible, and need no WebGL. That one composed panel is the bold element. Everything around it stays quiet.

### Color (brand: navy + logo purple/blue)

| Token | Hex | Use |
| --- | --- | --- |
| Navy (ink) | `#101827` | Dark sections, headings, primary buttons |
| Purple | `#6A2EF0` | Accent: links, focus, key highlights on light surfaces (6.4:1 on white) |
| Lilac | `#B9A4FF` | Accent on navy |
| Lavender mist | `#F4F2FC` | Alternate section background |
| Slate | `#475467` | Muted text (7:1 on white); no opacity-based dimming |
| Logo blue | `#1070FF` | Decorative only, in the logo gradient |

### Type

- Headings: **Saira Semi Condensed** at 600 weight. Its squared shapes echo the QUADGENTICS wordmark.
- Body: **Manrope** (already in use).
- Scale is a ratio of 1.25 from a 17–18px base: display 40→72px, headline 30→48px, title 20→24px, small 14px.
- Sentence case everywhere, no uppercase eyebrow labels, body copy capped near 65 characters.

### Spacing

- One section rhythm: `--section-y: clamp(4rem, 3rem + 4vw, 7rem)` (64–112px).
- Heading to content: 40px (56px on desktop).
- Hero padding is the header height plus a modest gap; no tall empty bands.

### Page structure (home)

1. **Hero:** a plain headline saying what we build and for whom, a one-line supporting sentence, the primary CTA (free consultation) and a secondary one (services). A large visual shows the five services as real UI fragments.
2. **Services:** five rows, each with the name, a one-line outcome and a link. The whole row is clickable.
3. **How we work:** four honest steps (get in touch → discovery call → scoped proposal → build) taken from existing copy.
4. **Why us:** short, concrete, no icon circles.
5. **FAQ:** answers objections using only facts we have (how to start, tailoring, location/remote, what happens after contact).
6. **Partnership:** Antech Solution.
7. **Final CTA:** free consultation, plus direct email/phone.

### Principles

- Every claim must be traceable to `src/content` or the client brief. Missing proof is stated plainly, never faked.
- One motion moment (hero entrance). Off under `prefers-reduced-motion`.
- Mobile first; tap targets ≥ 44px; AA contrast or better.
- Never enable `cacheComponents` or add `"use cache"` (breaks the Cloudflare deploy).

## Rounds

_Logged below, newest last._

### Round 1 (2026-12-14)

**Scores before (baseline, reviewer on the old site):** clarity 5 · visual 5 · trust 2 · UX 6 · mobile 5 · speed/a11y 4. Verdict: would not contact yet.

**Top reasons not to hire:**
1. No proof of work.
2. Large blank bands on many pages. The scroll-reveal never fired, so content looked missing.
3. Anonymous company (no people or address).
4. Generic copy.
5. Service list unfocused and inconsistent. The 3D hero also showed "Cloud Infrastructure" and "Cybersecurity", which are not offered.

**Changes:**
- Removed the WebGL hero (three.js, react-three-fiber, drei, postprocessing). Home load fell from ~15s to ~1s in the local audit.
- New server-rendered hero board with one legible panel per service. Its caption says it is illustrative, not client work.
- Hero copy now says what we build, for whom, and where. The hero shows the email as an alternative to the form.
- Home: the services checklist became five link rows with a one-line outcome each. Added "How we work" (four steps sourced from existing FAQ and contact copy) and an objection FAQ, including an honest "Can we see projects?" answer. Removed generic "Why choose us".
- Tokens: logo purple is now the accent, contrast is stronger (muted `#475467`), one `--section-y` rhythm, and Saira Semi Condensed for headings.
- Removed every uppercase eyebrow label, the scroll-reveal, grid-line backgrounds, fake 01/02 numbering on non-sequences, and Title Case headlines.
- Service names are consistent across nav, home, footer and cards (the footer is generated from the service data).
- Service pages: high-contrast panel visual, a "Problems this solves" section, "How we work" added, and the duplicate CTA section removed.
- About: mission and vision merged, the "Mobile Applications" chip removed (not offered), honest empty projects state.
- Contact: removed the closing band that had no button.

**Verification:**
- `npm run check`: pass.
- `npm run test:e2e`: 47/47 pass (axe caught one contrast issue in a new panel, now fixed).
- Audit: no horizontal scroll, no broken links, no console errors except the intentional 404 page.

**Remaining:** proof of work, named people, address, response time. These need input from the business (see "Proof we need").

### Round 2 (2026-12-14)

**Scores (reviewer on round-1 build):** clarity 7 · visual 6 · trust 3 · UX 7 · mobile 7 · speed/a11y 8 (all up from round 1). Verdict: would not contact yet.

**Top reasons not to hire:**
1. No published projects.
2. No named people.
3. No legitimacy signals: address, registration, WhatsApp.
4. Vague "partnership with Antech Solution".
5. No cost, timeline or engagement-model signal.

**Changes:**
- Hero board re-laid out as two by two plus a full-width design strip: no empty tiles, richer design panel. Mobile shows three panels, so the page is about 500px shorter.
- One CTA vocabulary: "Get a Free Consultation" for the main action, "Book a free consultation" in the header and closing bands. Form buttons now use the brand purple.
- Removed the vague partnership band from home; it is kept on About.
- New page title: "Quadgentics: websites, software and automation from Karachi". Services and About heroes are stacked so they read cleanly.
- Services grid: equal-height visuals, and a "Not sure which one fits?" tile fills the empty slot.
- Contact: on mobile the form now comes right after the intro; "What happens next" follows it.
- Footer: larger link text, duplicate link removed.

**Verification:**
- `npm run check`: pass.
- `npm run test:e2e`: 47/47. One run hit a timing flake in the link-crawl test, which passed alone and on a full rerun.
- Audit: clean.

**Remaining, needs business input:** case studies, named team, address or registration, WhatsApp number confirmation, response-time commitment, price or engagement model. Also optional: shorten the contact form. "Work email" and "Inquiry type" are asserted by e2e tests and the schema, so that change should be a deliberate product decision.

### Round 3 (2026-12-14)

**Scores (reviewer on round-2 build):** clarity 8 · visual 6 · trust 3 · UX 7 · mobile 7 · speed/a11y 7. Total 38, same as round 2, so no improvement. The speed/a11y point was lost on a false "empty h3" report: the headings contain text plus a screen-reader "Step n:" prefix. The real defect behind it was hero cards caught mid-fade in full-page captures.

**Top reasons not to hire:**
1. Empty projects page.
2. No people.
3. Unexplained partner.
4. No pricing signal.
5. Thin, repetitive service pages.

**Changes:**
- Hero entrance is now movement-only and never hides content.
- "How we work" is a light connected timeline, which breaks the dark-band rhythm.
- About: new "At a glance" facts (location, services, partner, contact), all sourced from content. Removed the standalone partnership band.
- Service pages: an "Often combined with" cross-links block; the use-case section is now on paper so it doesn't sit next to the mist timeline.
- Consultation form label changed from "What would you like to see?" to "Message".
- Clearer home meta description.

**Verification:** `npm run check` pass · e2e 47/47 · audit clean.

### Round 4 (2026-12-14)

**Scores (reviewer on round-3 build):** clarity 8 · visual 6 · trust 3 · UX 7 · mobile 7 · speed/a11y 8. Total 39, up 1. Verdict: would not contact yet.

**Top reasons not to hire:**
1. No proof of work.
2. No faces or legal identity.
3. No price or engagement model.
4. Five services with no visible specialism.
5. Thin service pages (no stack, timelines or integrations).

All but the layout points need real information from the business.

**Changes:**
- Hero names who it is for: "startups and growing businesses", from the existing FAQ.
- The consultation CTA stays visible in the mobile header ("Free call").
- Form label "Work email" changed to "Email", plus its error message. The e2e tests now assert the new wording; same checks, none removed.
- Removed the repeated "How we work" block from service pages.
- One shared closing band (About no longer has its own copy).
- The services "Not sure which fits?" tile fills its grid cell.

**Verification:** `npm run check` pass · e2e 47/47 · audit clean.

### Round 5 (2026-12-14): final critique, loop stopped

**Scores (reviewer on round-4 build):** clarity 8 · visual 6 · trust 3 · UX 7 · mobile 7 · speed/a11y 8. Total 39, same as round 4. Verdict: would not contact yet.

**Why stopped before round 6:** scores have plateaued (38 → 38 → 39 → 39). Every reviewer since round 2 names the same blockers, and all of them need real information from the business: published projects, named people, a legal identity and address, and pricing or engagement terms. Design and copy changes cannot raise trust further without inventing proof, which the rules forbid.

**Score history:**

| Round | Clarity | Visual | Trust | UX | Mobile | Speed/a11y |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline | 5 | 5 | 2 | 6 | 5 | 4 |
| 2 | 7 | 6 | 3 | 7 | 7 | 8 |
| 3 | 8 | 6 | 3 | 7 | 7 | 7 |
| 4 | 8 | 6 | 3 | 7 | 7 | 8 |
| 5 | 8 | 6 | 3 | 7 | 7 | 8 |

**Production issue found (not caused by this work):** the live site serves `robots: noindex, nofollow`, `Disallow: /` and canonical URLs pointing at `http://localhost:3000`. Set `NEXT_PUBLIC_SITE_URL=https://quadgentics.com` and `NEXT_PUBLIC_ALLOW_INDEXING=true` in the Cloudflare Workers build environment, then redeploy.

**Next steps that need the business** (each would raise trust or UX):
1. 1–3 projects with written client approval, or anonymised write-ups the client approves ("inventory system for a Karachi textile trader"), or the team's own products, demos or GitHub.
2. ~~Team~~ added (2026-12-15): four co-founders with roles, photos and LinkedIn links, on Home and About.
3. Registered entity (SECP/NTN) and an office address.
4. Pricing approach (ranges or minimum engagement), payment milestones, code ownership and post-launch support terms. These can then become FAQ answers.
5. Whether `+92 310 2104511` is on WhatsApp (if so, add a wa.me link), and a reply-time commitment.
6. ~~Link to Antech Solution~~ added (theantechsolution.cloud). Still useful: what the partnership covers.
7. Product decisions: make Country optional and merge "Inquiry type" with "Interested service". Both are asserted by the schema and e2e tests, so they are deliberate changes, not loop tweaks.
