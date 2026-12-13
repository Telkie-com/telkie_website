import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  surface = "raised",
}: {
  children: ReactNode;
  className?: string;
  surface?: "tinted" | "raised";
}) {
  const background = surface === "raised" ? "bg-bg-raised" : "bg-bg-panel";

  return (
    <div
      className={`site-border rounded-panel p-6 sm:p-7 ${background} ${className}`}
    >
      {children}
    </div>
  );
}
