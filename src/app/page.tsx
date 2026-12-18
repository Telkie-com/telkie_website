import { ContactUs, CTA } from "@/components/cta";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { ScanToService } from "@/components/scan-to-service";
import { Security } from "@/components/security";
import { HowItWorks, SharedInbox } from "@/components/showcase";
import { WhatIs } from "@/components/what-is";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1 max-lg:text-center">
        <Hero />
        <WhatIs />
        <ScanToService />
        <SharedInbox />
        <Features />
        <HowItWorks />
        <Security />
        <CTA />
        <ContactUs />
      </main>
      <Footer />
    </>
  );
}
