import type { ReactNode } from "react";
import { externalLinkProps } from "../lib/links";

type Variant = "primary" | "ghost";

interface Props {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  className?: string;
}

/** Glowing gradient button. Renders <a> when given href, otherwise <button>. */
export function Button({ children, variant = "primary", href, onClick, external, className = "" }: Props) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${
    variant === "primary" ? "btn-primary text-white" : "btn-ghost text-ink"
  } ${className}`;
  const inner = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>;
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick} {...(external ? externalLinkProps : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
