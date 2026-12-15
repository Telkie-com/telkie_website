import Link from "next/link";
import { Container } from "./container";
import { Button } from "./button";

const links = [
  { href: "#product", label: "Why Telkie" },
  { href: "#demo", label: "Demo" },
  { href: "#security", label: "Security" },
];

export function Nav() {
  return (
    <header className="site-divider max-lg:text-center sticky top-0 z-50 bg-bg/95 backdrop-blur-md">
      <Container className="grid grid-cols-[auto_auto] justify-center items-center gap-x-4 gap-y-1 py-2 sm:grid-cols-[auto_auto_auto] lg:grid-cols-[1fr_auto_1fr] sm:gap-x-8 sm:py-3">
        <Link href="/" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo/telkie-logo-color.png" alt="Telkie" className="h-10 w-auto sm:h-[45px]" />
        </Link>

        <nav aria-label="Main" className="col-span-2 row-start-2 flex min-h-11 items-center justify-center gap-6 text-sm sm:col-span-1 sm:row-start-auto sm:gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-accent-text">
              {link.label}
            </a>
          ))}
        </nav>

        <Button href="#contact" className="col-start-2 row-start-1 justify-self-end sm:col-start-3">
          Book a demo
        </Button>
      </Container>
    </header>
  );
}
