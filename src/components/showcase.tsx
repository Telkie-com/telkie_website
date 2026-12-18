import { Container } from "./container";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const steps = [
  {
    title: "We handle your WeChat setup",
    description: "We review your WeChat readiness and set up your WeChat Official Account and integration, so guests can reach your hotel directly on WeChat.",
  },
  {
    title: "Reply with built-in translation",
    description: "Guests write in Simplified Chinese. Your staff read and reply in their own language, with translation built into every conversation. No personal phones or scattered group chats.",
  },
  {
    title: "Assign and track every request",
    description: "Every request has an owner and a status. Assign requests to the right team, track them through to resolution and review the full conversation history across shifts.",
  },
];

export function SharedInbox() {
  return (
    <section className="pt-8 pb-10 sm:pt-10 sm:pb-14">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="One shared inbox"
            title="Requests move between teams — nothing gets lost"
            description="A message never sits on someone's personal WeChat. Every request is visible, assigned, and tracked until it is resolved — across multiple departments such as Front Office, Housekeeping, and more. The full context stays with each request across shifts."
          />
        </Reveal>
      </Container>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative section-spacing">
      {/* Keep existing links to the messaging demo working. */}
      <span id="demo" className="absolute top-0" aria-hidden="true" />
      <Container className="flex flex-col gap-8">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="One inbox for every guest conversation"
            description="Guests message your hotel on WeChat. Your team replies through Telkie's web interface — every WeChat conversation in one place, ready to reply, assign and follow up."
          />
        </Reveal>

        <ol className="grid gap-8 lg:grid-cols-3">
          {steps.map(({ title, description }, index) => (
            <li key={title} className="max-lg:mx-auto max-lg:max-w-xl">
              <span aria-hidden="true" className="mb-2 block text-4xl font-medium text-accent">
                {index + 1}
              </span>
              <h3 className="text-lg text-accent-text">{title}</h3>
              <p className="mt-2 leading-relaxed text-fg-muted">{description}</p>
            </li>
          ))}
        </ol>

        <p className="mx-auto max-w-2xl text-center font-medium text-balance text-accent-text sm:text-lg">
          From initial setup to everyday operations, we stay with your team through training and ongoing support.
        </p>
      </Container>
    </section>
  );
}
