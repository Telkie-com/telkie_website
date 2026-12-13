import { Card } from "./card";
import { Container } from "./container";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const features = [
  {
    title: "The whole setup, done properly",
    description:
      "Your WeChat Official Account, the official integration, your menus and guest journey — set up end to end by people who know WeChat's rules.",
  },
  {
    title: "One workflow, translation built in",
    description:
      "Guests message you on WeChat, and your team replies from one place. Built-in translation means no one needs to read or write Simplified Chinese — and every conversation is recorded for follow-up.",
  },
  {
    title: "Consultants, not just software",
    description:
      "Our consultants shape the system around your hotel's guest journey and way of working, and train your team to run it.",
  },
  {
    title: "Support across time zones",
    description:
      "Offices in Hong Kong, Vancouver and Washington DC — we support your hotel and your head office during your working day, not ours.",
  },
];

const steps = [
  "We review your WeChat readiness and set up your WeChat Official Account and integration.",
  "Your staff reply to guests through Telkie's web workflow, with translation support.",
  "You review every conversation — and we stay with your team through training and support.",
];

export function Features() {
  return (
    <section id="product" className="scroll-mt-28 py-12 sm:scroll-mt-24 sm:py-16">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why Telkie"
            title="A specialist team and a proper system — not another inbox"
          />
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {features.map(({ title, description }) => (
            <Card key={title} surface="raised" className="p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-accent-text">{title}</h3>
              <p className="mt-2 leading-relaxed text-fg-muted">{description}</p>
            </Card>
          ))}
        </div>

        <Card className="mt-8 p-6 sm:p-7">
          <h3 className="text-lg font-semibold text-accent-text">Built to grow with you</h3>
          <p className="mt-2 leading-relaxed text-fg-muted">
            CRM and PMS integration are on our roadmap. Our AI-ready software is built to
            connect with AI agents as they mature.
          </p>
        </Card>

        <div id="how-it-works" className="mt-14 scroll-mt-28 sm:scroll-mt-24">
          <h2 className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
            How it works
          </h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-8">
            {steps.map((step, index) => (
              <li key={step} className="leading-relaxed text-fg-muted">
                <span aria-hidden="true" className="mb-2 block text-4xl font-semibold text-accent">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
