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
      <Container className="grid grid-cols-[auto_auto] items-center justify-between gap-x-3 py-2 max-[375px]:px-4 sm:grid-cols-[auto_auto_auto] sm:justify-center sm:gap-x-8 sm:py-3 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo/telkie-logo-color.png" alt="Telkie" className="h-10 w-auto max-[375px]:h-8 sm:h-[45px]" />
        </Link>

        <nav aria-label="Main" className="flex min-h-11 items-center justify-center gap-4 text-sm max-[375px]:gap-3 sm:gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-accent-text">
              {link.label}
            </a>
          ))}
        </nav>

        <Button href="#contact" className="justify-self-end max-sm:hidden">
          Book a demo
        </Button>
      </Container>
    </header>
  );
}
