import { Button } from "./button";
import { Container } from "./container";
import { SectionHeading } from "./section-heading";

export function CTA() {
  return (
    <section id="contact">
      <Container>
        <div className="rounded-panel grid items-center gap-8 bg-accent p-6 text-accent-fg sm:p-9 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-12">
          <div className="flex flex-col items-center lg:items-start">
            <h2 className="section-title max-w-xl">
              Ready to give Chinese-speaking guests the experience they expect?
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-accent-fg/95 sm:text-lg">
              Tell us how your hotel serves Chinese-speaking guests today. We will review
              your WeChat readiness, show you a demo of what is live, and come back with
              a scoped proposal.
            </p>
            <Button
              href="mailto:hello@telkie.com?subject=Book%20a%20demo"
              variant="inverse"
              className="mt-8"
            >
              Book a demo
            </Button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/lifestyle/website-contact.jpg"
            alt="Hotel suite with a seating area and a marble writing desk"
            width={900}
            height={1300}
            loading="lazy"
            className="rounded-panel aspect-[4/3] w-full object-cover lg:aspect-[900/1300]"
          />
        </div>
      </Container>
    </section>
  );
}

export function ContactUs() {
  return (
    <section id="contact-us" className="section-spacing">
      <Container className="text-center">
        <SectionHeading
          eyebrow="Contact Us"
          title="Your guests start with a hello. So can you."
          description="Have a question about WeChat, Telkie or how it could work for your hotel? We'd love to hear from you."
        />
        <a
          href="mailto:hello@telkie.com"
          className="mt-4 inline-flex min-h-11 items-center text-xl font-medium text-accent-text underline decoration-1 underline-offset-4 hover:text-accent-dim sm:text-2xl"
        >
          hello@telkie.com
        </a>
      </Container>
    </section>
  );
}
