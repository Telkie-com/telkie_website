import { Container } from "./container";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function WhatIs() {
  return (
    <section className="pt-10 pb-8 sm:pt-16">
      <Container>
        <Reveal className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="The Challenges"
            title="Chinese guests expect WeChat. Most hotels aren't set up to deliver it well."
          />
          <div className="mx-auto mt-5 max-w-2xl space-y-4 text-center leading-relaxed text-fg-muted sm:text-lg">
            <p>
              Most hotels are not set up properly. Many have no WeChat Official Account at
              all, or are not connected the official way — so guest messages end up on
              staff&apos;s personal accounts, untracked and easy to miss.
            </p>
            <p>
              A generic messaging tool cannot fix that. None of them specialise in WeChat —
              and a tool alone will not set up your account, your integration and your guest
              journey for you.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
