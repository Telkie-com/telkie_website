import { Container } from "./container";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const demoFeatures = [
  {
    title: "Reply from one place",
    description: "No personal phones, no scattered group chats — the whole team works from the same inbox.",
  },
  {
    title: "Translation in the thread",
    description: "Simplified Chinese messages are translated in the conversation, so any team member can reply with confidence.",
  },
  {
    title: "Assigned and tracked",
    description: "Every request has an owner and a status until it is resolved — and the full history is kept.",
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

export function Showcase() {
  return (
    <section id="demo" className="section-spacing">
      <Container className="flex flex-col gap-8">
        <Reveal>
          <SectionHeading
            eyebrow="The messaging demo"
            title="One inbox for every guest conversation"
            description="This is the Telkie web workflow your team will use every day — every WeChat conversation in one place, ready to reply, assign and follow up."
          />
        </Reveal>

        <figure className="site-border rounded-panel bg-bg-raised p-2">
          <div aria-hidden="true" className="flex gap-1.5 px-2 pt-2 pb-3">
            <span className="size-2 rounded-full bg-fg-faint/50" />
            <span className="size-2 rounded-full bg-fg-faint/50" />
            <span className="size-2 rounded-full bg-fg-faint/50" />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/feature-ui/website-messaging-demo.png"
            alt="Telkie Chatroom showing a WeChat guest's message in Simplified Chinese, its English translation, and the staff reply controls"
            width={1464}
            height={976}
            loading="lazy"
            className="rounded-panel h-auto w-full"
          />
        </figure>

        <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
          {demoFeatures.map(({ title, description }) => (
            <div key={title}>
              <h3 className="text-lg text-accent-text">{title}</h3>
              <p className="mt-2 leading-relaxed text-fg-muted">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
