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
  const linkClassName = cn(
    "inline-flex min-h-11 w-fit items-center text-15 font-medium text-gold underline decoration-gold-edge underline-offset-[6px] hover:decoration-gold",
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
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClassName}>
      {children}
    </Link>
  );
}
