import {
  experienceContent,
  type ExperienceRecordContent,
} from "@/content/experience";
import { cn } from "@/lib/utils/cn";

type ExperienceRecordProps = ExperienceRecordContent & {
  compact?: boolean;
};

function RoleDetails({
  body,
  stack,
}: Pick<ExperienceRecordContent, "body" | "stack">) {
  return (
    <div className="max-w-prose space-y-5">
      <ul className="list-disc space-y-3 pl-5 text-16 text-ink-soft marker:text-gold">
        {body.map((item) => (
          <li key={item} className="pl-1">
            {item}
          </li>
        ))}
      </ul>
      <dl className="border-l border-gold-edge pl-4">
        <dt className="font-mono text-12 uppercase tracking-eyebrow text-gold">
          {experienceContent.stackLabel}
        </dt>
        <dd className="mt-1 text-16 text-ink-soft">{stack.join(", ")}</dd>
      </dl>
    </div>
  );
}

export function ExperienceRecord({
  period,
  current,
  company,
  shortName,
  role,
  contribution,
  body,
  stack,
  compact = false,
}: ExperienceRecordProps) {
  const dateClass = cn(
    "font-mono text-13 tracking-mono",
    current ? "text-gold" : "text-ink-muted"
  );

  if (compact) {
    return (
      <li>
        <details className="group">
          <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_1.5rem] items-start gap-x-3 py-6 text-ink-soft transition-colors duration-base ease-ease hover:text-ink [&::-webkit-details-marker]:hidden">
            <span className="flex flex-col items-baseline gap-x-4 gap-y-1 sm:flex-row sm:flex-wrap sm:justify-between">
              <span className="text-22 font-medium leading-snug tracking-snug text-ink">
                {shortName ?? company}
              </span>
              <span className={dateClass}>{period}</span>
            </span>
            <span
              aria-hidden="true"
              className="text-center font-mono text-22 leading-snug text-gold"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
            <span className="col-span-2 mt-1 text-16 font-medium text-ink">
              {role}
            </span>
            <span className="col-span-2 mt-2 max-w-[72ch] text-16">
              {contribution}
            </span>
          </summary>
          <div className="pb-7">
            <RoleDetails body={body} stack={stack} />
          </div>
        </details>
      </li>
    );
  }

  return (
    <li>
      <article className="grid gap-3 py-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10 md:py-10">
        <p className={cn(dateClass, "md:pt-2")}>{period}</p>
        <div className="min-w-0 max-w-prose">
          <h2 className="text-balance text-22 font-medium tracking-tight text-ink md:text-28">
            {company}
          </h2>
          <p className="mt-1.5 text-16 font-medium text-gold">{role}</p>
          <p className="my-5 text-18 text-ink">{contribution}</p>
          <RoleDetails body={body} stack={stack} />
        </div>
      </article>
    </li>
  );
}
