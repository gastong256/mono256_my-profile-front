import type { ExperienceRecordContent } from "@/content/experience";

type ExperienceRecordProps = ExperienceRecordContent & {
  compact?: boolean;
};

export function ExperienceRecord({
  period,
  isMostRecent,
  company,
  role,
  context,
  body,
  stack,
  compact = false,
}: ExperienceRecordProps) {
  if (compact) {
    return (
      <li className="border-b border-line-soft py-5">
        <article className="grid gap-1 md:grid-cols-[160px_minmax(0,1fr)] md:gap-12">
          <p className="font-mono text-12 tracking-mono text-ink-muted">
            {period}
          </p>
          <div className="min-w-0">
            <h3 className="text-16 font-medium leading-snug text-ink">
              {company}
            </h3>
            <p className="mt-1 text-14 text-ink-soft">
              {role}
              {context ? (
                <span className="text-ink-muted"> · {context}</span>
              ) : null}
            </p>
          </div>
        </article>
      </li>
    );
  }

  return (
    <li className="border-b border-line-soft py-8">
      <article className="grid gap-4 md:grid-cols-[160px_minmax(0,1fr)] md:gap-12">
        <div className="font-mono text-12 tracking-mono text-ink-muted">
          <p>{period}</p>
          {isMostRecent ? (
            <p className="mt-3 inline-flex items-center gap-2 text-ok">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-1 bg-ok"
              />
              most recent
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <h3 className="text-18 font-medium leading-snug text-ink">
            {company}
          </h3>
          <p className="mt-1 text-14 text-ink-soft">
            {role}
            {context ? (
              <span className="text-ink-muted"> · {context}</span>
            ) : null}
          </p>

          <ul className="mt-5 max-w-[60ch] space-y-2 text-14 leading-relaxed text-ink-soft">
            {body.map((item) => (
              <li key={item} className="grid grid-cols-[12px_1fr] gap-3">
                <span aria-hidden="true" className="mt-[0.65em] h-px bg-line" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-x-2 gap-y-1 font-mono text-12 tracking-mono text-ink-muted">
            {stack.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span>{item}</span>
                {index < stack.length - 1 ? (
                  <span aria-hidden="true" className="text-ink-low">
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </div>
        </div>
      </article>
    </li>
  );
}
