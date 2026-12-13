import type { Metadata } from "next";
import { Button } from "@/components/button";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Page not found | Telkie",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="section-spacing grid flex-1 place-items-center">
      <Container className="text-center">
        <p className="section-label">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-4 text-fg-muted">Check the address or return to the Telkie homepage.</p>
        <Button href="/" className="mt-8">Return to homepage</Button>
      </Container>
    </main>
  );
}
