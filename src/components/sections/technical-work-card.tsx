import Link from "next/link";

import type { TechnicalWorkEntry } from "@/content/technical-work";

type TechnicalWorkCardProps = {
  entry: TechnicalWorkEntry;
  position: number;
  as: "h2" | "h3";
};

export function TechnicalWorkCard({
  entry,
  position,
  as: Heading,
}: TechnicalWorkCardProps) {
  return (
    <li>
      <Link
        href={`/projects/${entry.slug}`}
        aria-labelledby={`project-${entry.slug}`}
        className="group grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 border-b border-line py-6 transition-colors hover:border-gold-edge focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:grid-cols-[2rem_1fr_auto] sm:gap-x-6 sm:py-7"
      >
        <span
          aria-hidden="true"
          className="hidden pt-1 font-mono text-14 text-gold sm:block"
        >
          {String(position).padStart(2, "0")}
        </span>
        <Heading
          id={`project-${entry.slug}`}
          className="text-22 font-medium tracking-tight text-ink transition-colors group-hover:text-gold group-focus-visible:text-gold"
        >
          {entry.name}
        </Heading>
        <span aria-hidden="true" className="font-mono text-22 text-gold">
          →
        </span>
        <p className="col-span-full max-w-[66ch] text-16 leading-relaxed text-ink-soft sm:col-span-1 sm:col-start-2">
          {entry.oneLiner}
        </p>
        <p className="col-span-full mt-1 font-mono text-13 text-ink-muted sm:col-span-1 sm:col-start-2">
          {entry.stack.slice(0, 3).join(" · ")}
        </p>
      </Link>
    </li>
  );
}
