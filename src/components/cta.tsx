import { Button } from "./button";
import { Container } from "./container";

export function CTA() {
  return (
    <section id="contact" className="scroll-mt-28 sm:scroll-mt-24">
      <Container>
        <div className="grid items-center gap-8 rounded-2xl bg-accent p-6 text-accent-fg sm:p-9 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Ready to give Chinese guests the experience they expect?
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
            className="aspect-[4/3] w-full rounded-xl object-cover lg:aspect-[900/1300]"
          />
        </div>
      </Container>
    </section>
  );
}
