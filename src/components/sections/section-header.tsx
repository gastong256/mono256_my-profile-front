import { cn } from "@/lib/utils/cn";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  lede?: string;
  display?: boolean;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  titleAccent,
  lede,
  display = false,
  as: Heading = "h2",
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-default", className)}>
      <p className="font-mono text-12 font-medium uppercase tracking-eyebrow text-gold">
        {eyebrow}
      </p>
      <Heading
        className={cn(
          "mt-2 font-serif text-28 font-normal leading-tight tracking-tight text-ink md:text-36",
          (display || Heading === "h1") && "text-36 md:text-48"
        )}
      >
        {titleAccent ? (
          <>
            {title} <em className="font-normal text-ink-soft">{titleAccent}</em>
          </>
        ) : (
          title
        )}
      </Heading>
      {lede ? (
        <p className="mt-3 max-w-[64ch] text-16 leading-relaxed text-ink-soft">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
