import type { ReactNode } from "react";
import { Container } from "./container";

export function SplitSection({
  copy,
  media,
  reverse = false,
  id,
  padding = "section-spacing",
  className = "",
  columns = "lg:grid-cols-2",
}: {
  copy: ReactNode;
  media: ReactNode;
  reverse?: boolean;
  id?: string;
  padding?: string;
  className?: string;
  columns?: string;
}) {
  return (
    <section id={id} className={`${padding} ${className}`}>
      <Container className={`grid items-center gap-8 lg:gap-16 ${columns}`}>
        <div className={reverse ? "lg:order-2" : undefined}>{copy}</div>
        <div className={reverse ? "lg:order-1" : undefined}>{media}</div>
      </Container>
    </section>
  );
}
