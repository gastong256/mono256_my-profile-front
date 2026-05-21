import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type CommandLinkProps = {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
};

export function CommandLink({
  href,
  children,
  external = false,
  className,
}: CommandLinkProps) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className="text-gold transition-transform duration-base ease-ease group-hover:translate-x-[3px]"
      >
        {external ? "↗" : "→"}
      </span>
      <span className="border-b border-line transition-colors duration-base ease-ease group-hover:border-gold-edge">
        {children}
      </span>
    </>
  );

  const linkClassName = cn(
    "group inline-flex w-fit items-center gap-2 font-mono text-13 tracking-mono text-ink-soft transition-colors duration-base ease-ease hover:text-ink",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70",
    className
  );

  if (external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={linkClassName}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClassName}>
      {content}
    </Link>
  );
}
