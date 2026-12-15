import { CTA } from "@/components/cta";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { ScanToService } from "@/components/scan-to-service";
import { Security } from "@/components/security";
import { SharedInbox, Showcase } from "@/components/showcase";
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
        <Showcase />
        <Security />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
