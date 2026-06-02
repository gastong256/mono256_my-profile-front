import Link from "next/link";

import type {
  TechnicalWorkEntry,
  TechnicalWorkStatus,
} from "@/content/technical-work";
import { cn } from "@/lib/utils/cn";

type TechnicalWorkCardProps = TechnicalWorkEntry;

const safeStatuses: readonly TechnicalWorkStatus[] = [
  "portfolio-ready",
  "public-template",
  "stable",
  "public-repository",
  "exploration",
  "reliability-focused",
  "production-oriented",
  "domain-driven",
  "archived",
];

function statusClass(status: TechnicalWorkStatus) {
  if (status === "exploration") return "text-gold";
  if (status === "archived") return "text-ink-muted";
  return "text-ok";
}

export function TechnicalWorkCard({
  index,
  slug,
  name,
  oneLiner,
  type,
  status,
  href,
}: TechnicalWorkCardProps) {
  if (!safeStatuses.includes(status)) {
    throw new Error(`Unsafe technical work status: ${status}`);
  }

  const entryHref = href ?? `/projects/${slug}`;

  const body = (
    <>
      <div
        aria-hidden="true"
        className="font-mono text-12 tracking-mono text-ink-low"
      >
        {index}
      </div>
      <div className="min-w-0">
        <h3 className="text-18 font-medium leading-snug text-ink">
          {name}
          <span
            aria-hidden="true"
            className="ml-2 inline-block font-mono text-13 text-gold transition-transform duration-base ease-ease group-hover:translate-x-[3px]"
          >
            →
          </span>
        </h3>
        <p className="mt-2 max-w-[56ch] text-14 leading-relaxed text-ink-soft">
          {oneLiner}
        </p>
      </div>
      <div className="col-span-2 pt-2 font-mono text-12 tracking-mono text-ink-muted md:col-span-1 md:pt-0 md:text-right">
        <p>{type}</p>
        <p className={cn("mt-1", statusClass(status))}>{status}</p>
      </div>
    </>
  );

  const className = cn(
    "group grid grid-cols-[30px_minmax(0,1fr)] gap-x-6 border-b border-line-soft py-6 transition-colors duration-base ease-ease hover:bg-surface-low md:grid-cols-[30px_minmax(0,1fr)_200px]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/70"
  );

  if (entryHref) {
    return (
      <li>
        <Link href={entryHref} className={className}>
          {body}
        </Link>
      </li>
    );
  }

  return <li className={className}>{body}</li>;
}
