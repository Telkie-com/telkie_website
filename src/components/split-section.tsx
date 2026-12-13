import type { ReactNode } from "react";
import { Container } from "./container";

export function SplitSection({
  copy,
  media,
  reverse = false,
  id,
  bordered = true,
  padding = "py-24 sm:py-32",
  className = "",
  columns = "lg:grid-cols-2",
}: {
  copy: ReactNode;
  media: ReactNode;
  reverse?: boolean;
  id?: string;
  bordered?: boolean;
  padding?: string;
  className?: string;
  columns?: string;
}) {
  const border = bordered ? "border-t border-border" : "";

  return (
    <section id={id} className={`${border} ${padding} ${className}`}>
      <Container className={`grid items-center gap-8 lg:gap-16 ${columns}`}>
        <div className={reverse ? "lg:order-2" : undefined}>{copy}</div>
        <div className={reverse ? "lg:order-1" : undefined}>{media}</div>
      </Container>
    </section>
  );
}
