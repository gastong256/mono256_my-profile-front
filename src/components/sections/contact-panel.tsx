import { CommandLink } from "@/components/ui/command-link";

type ContactPanelProps = {
  email: string;
  github: string;
  linkedin: string;
  location: string;
  availability: string;
  className?: string;
};

const displayUrl = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/^www\./, "");

export function ContactPanel({
  email,
  github,
  linkedin,
  location,
  availability,
  className,
}: ContactPanelProps) {
  const rows = [
    { label: "email", value: email, href: `mailto:${email}` },
    {
      label: "github",
      value: displayUrl(github),
      href: github,
      external: true,
    },
    {
      label: "linkedin",
      value: displayUrl(linkedin),
      href: linkedin,
      external: true,
    },
    { label: "location", value: location },
    { label: "availability", value: availability },
  ] as const;

  return (
    <section className={className} aria-labelledby="contact-panel-title">
      <p
        id="contact-panel-title"
        className="font-mono text-12 font-medium uppercase tracking-eyebrow text-gold"
      >
        ~/contact
      </p>
      <ul className="mt-4 max-w-[520px] border-t border-line-soft">
        {rows.map((row) => (
          <li
            key={row.label}
            className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-line-soft py-3 sm:grid-cols-[110px_minmax(0,1fr)]"
          >
            <span className="font-mono text-12 uppercase tracking-mono text-ink-muted">
              {row.label}
            </span>
            {"href" in row ? (
              <CommandLink
                href={row.href}
                external={"external" in row ? row.external : false}
                className="min-w-0 break-all text-15 font-sans tracking-normal"
              >
                {row.value}
              </CommandLink>
            ) : (
              <span className="min-w-0 text-15 text-ink">{row.value}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
