import { cn } from "@/lib/utils/cn";

type LogoMarkProps = {
  className?: string;
  /** Optional accessible label. Defaults to the brand handle. */
  label?: string;
};

/**
 * Mono256 LogoMark.
 *
 * A 32px framed `G` in restrained gold. Used by the header and the
 * About sidebar as the brand anchor. Always rendered against a
 * prussian surface — never against a flood of gold.
 */
export function LogoMark({ className, label = "gastong256" }: LogoMarkProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center border border-gold-edge text-gold",
        "font-serif text-18 font-medium leading-none tracking-tight",
        className
      )}
    >
      G
    </span>
  );
}
