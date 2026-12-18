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
      <Container className="grid grid-cols-[auto_1fr] items-center gap-x-2 py-2 max-sm:px-3 max-[360px]:px-2 sm:grid-cols-[auto_1fr_auto] sm:py-3 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo/telkie-logo-color.png" alt="Telkie" className="h-7 w-auto max-[360px]:h-5 min-[430px]:h-10 sm:h-[45px]" />
        </Link>

        <nav aria-label="Main" className="flex min-h-11 items-center justify-between gap-2 text-xs max-[360px]:text-[11px] min-[480px]:justify-center min-[480px]:gap-4 min-[480px]:text-sm md:gap-8">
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
