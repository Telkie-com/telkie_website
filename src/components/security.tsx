import { Card } from "./card";
import { Container } from "./container";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const items = [
  {
    title: "Backed up into your own system",
    description:
      "Every conversation can be backed up into the hotel's own system — your guest data lives with you, not locked in a vendor's inbox.",
  },
  {
    title: "A full record of every conversation",
    description: "Every message and handoff is logged, so any conversation can be reviewed in full.",
  },
  {
    title: "Role-based access",
    description: "Staff see the conversations relevant to their role — and nothing depends on a single person's phone.",
  },
];

export function Security() {
  return (
    <section id="security" className="scroll-mt-28 py-12 sm:scroll-mt-24 sm:py-16">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Security" title="Your WeChat data stays yours" />
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {items.map(({ title, description }) => (
            <Card key={title} surface="raised" className="p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-accent-text">{title}</h3>
              <p className="mt-2 leading-relaxed text-fg-muted">{description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
