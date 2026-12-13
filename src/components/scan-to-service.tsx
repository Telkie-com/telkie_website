import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { SplitSection } from "./split-section";

export function ScanToService() {
  return (
    <SplitSection
      reverse
      bordered={false}
      padding="py-8 sm:py-12"
      columns="lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]"
      copy={
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Guest-facing"
            title="Guests already have WeChat open. Meet them there."
            description="A QR code at the desk connects a guest straight into your hotel's own WeChat Official Account — not a staff member's personal phone. From pre-arrival to check-out, the conversation belongs to the hotel, and the full context travels with the guest for the rest of the stay."
          />
        </Reveal>
      }
      media={
        <Reveal delay={120}>
          <div className="mx-auto max-w-md overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/lifestyle/website-wechat-qr.jpg"
              alt="Hotel guest scanning a WeChat QR code at the front desk"
              width={900}
              height={1240}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover lg:aspect-[900/1240]"
            />
          </div>
        </Reveal>
      }
    />
  );
}
