import { Button } from "./button";
import { Reveal } from "./reveal";
import { SplitSection } from "./split-section";

export function Hero() {
  return (
    <SplitSection
      bordered={false}
      padding="py-12 sm:py-16 lg:py-20"
      columns="lg:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)]"
      copy={
        <div className="flex flex-col items-start text-left">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-medium text-fg-muted">
              For hotels welcoming Chinese guests
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 max-w-2xl text-4xl leading-[1.18] font-semibold tracking-tight sm:text-5xl">
              Your Chinese-speaking guests are on WeChat. Is your hotel set up for them{" "}
              <span className="text-accent">— properly?</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
              Telkie is a global WeChat specialist for hotels — consultants plus the system,
              set up the whole way, shaped around your hotel.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="#contact">Book a demo</Button>
              <Button href="#how-it-works" variant="ghost">
                See how it works
              </Button>
            </div>
          </Reveal>
        </div>
      }
      media={
        <Reveal delay={200}>
          <div className="mx-auto max-w-md overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/lifestyle/website-hero.jpg"
              alt="Hotel front desk team welcoming a guest at check-in"
              width={900}
              height={1475}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover sm:aspect-[5/4] lg:aspect-[900/1475]"
            />
          </div>
        </Reveal>
      }
    />
  );
}
