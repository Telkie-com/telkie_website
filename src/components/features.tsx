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

export function Features() {
  return (
    <section id="product" className="section-spacing">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why Telkie"
            title="A specialist team and a proper system — not another inbox"
          />
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {features.map(({ title, description }) => (
            <Card key={title}>
              <h3 className="text-lg text-accent-text">{title}</h3>
              <p className="mt-2 leading-relaxed text-fg-muted">{description}</p>
            </Card>
          ))}
        </div>

        <Card surface="tinted" className="mt-8">
          <h3 className="text-lg text-accent-text">Built to grow with you</h3>
          <p className="mt-2 leading-relaxed text-fg-muted">
            CRM and PMS integration are on our roadmap. Our AI-ready software is built to
            connect with AI agents as they mature.
          </p>
        </Card>
      </Container>
    </section>
  );
}
