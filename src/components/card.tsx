import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  hover = false,
  surface = "tinted",
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  surface?: "tinted" | "raised";
}) {
  const hoverStyles = hover ? "transition-colors hover:border-border-strong" : "";
  const background = surface === "raised" ? "bg-bg-raised" : "bg-bg-panel/60";

  return (
    <div
      className={`rounded-2xl border border-border ${background} ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
