import { Container } from "./container";

export function Footer() {
  return (
    <footer className="py-6 sm:py-8">
      <Container className="flex flex-col items-center text-center lg:flex-row lg:flex-wrap lg:justify-between lg:text-left gap-x-8 gap-y-2 text-sm text-fg-muted">
        <p>Hong Kong <span aria-hidden="true">|</span> Vancouver <span aria-hidden="true">|</span> Washington DC</p>
        <a href="https://www.telkie.com" className="hover:text-accent-text hover:underline">
          www.telkie.com
        </a>
      </Container>
    </footer>
  );
}
