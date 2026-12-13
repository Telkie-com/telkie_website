import type { AnchorHTMLAttributes } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: keyof typeof variants;
};

const variants = {
  primary: "bg-accent text-accent-fg hover:bg-accent-dim",
  outline: "site-border text-fg hover:bg-bg-panel hover:text-accent-text",
  inverse: "bg-accent-fg text-accent-text hover:bg-bg-panel focus-visible:outline-accent-fg",
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const base =
    "inline-flex min-h-11 items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium transition-[background-color,color]";

  return <a className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
