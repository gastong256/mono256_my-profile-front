import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type RichTextProps = {
  text: string;
};

export function RichText({ text }: RichTextProps) {
  const parts = text.split("**");

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={`${part}-${index}`}>{part}</strong>
        ) : (
          part
        )
      )}
    </>
  );
}

type ProseBlockProps = {
  children: ReactNode;
  className?: string;
};

export function ProseBlock({ children, className }: ProseBlockProps) {
  return (
    <div
      className={cn(
        "max-w-prose text-16 leading-relaxed text-ink-soft",
        "[&_h2]:mt-12 [&_h2]:text-28 [&_h2]:font-medium [&_h2]:tracking-snug [&_h2]:text-ink",
        "[&_h3]:mt-12 [&_h3]:text-22 [&_h3]:font-medium [&_h3]:tracking-snug [&_h3]:text-ink",
        "[&_p]:mt-4 [&_p:first-child]:mt-0 [&_strong]:text-ink",
        className
      )}
    >
      {children}
    </div>
  );
}
