import Link from "next/link";
import { Container } from "./container";
import { Button } from "./button";

const links = [
  { href: "#product", label: "Why Telkie" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#security", label: "Security" },
  { href: "#contact-us", label: "Contact Us" },
];

export function Nav() {
  return (
    <header className="site-divider max-lg:text-center sticky top-0 z-50 bg-bg/95 backdrop-blur-md">
      <Container className="grid grid-cols-[auto_auto] items-center justify-between gap-y-1 py-2 max-sm:px-3 md:grid-cols-[auto_auto_auto] md:gap-x-4 md:py-3 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo/telkie-logo-color.png" alt="Telkie" className="h-10 w-auto sm:h-[45px]" />
        </Link>

        <nav aria-label="Main" className="col-span-2 row-start-2 flex min-h-11 items-center justify-center gap-3 text-xs min-[375px]:gap-4 min-[375px]:text-sm sm:gap-6 md:col-span-1 md:row-start-auto lg:gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-accent-text">
              {link.label}
            </a>
          ))}
        </nav>

        <Button href="#contact" className="col-start-2 row-start-1 justify-self-end md:col-start-3">
          Book a demo
        </Button>
      </Container>
    </header>
  );
}
