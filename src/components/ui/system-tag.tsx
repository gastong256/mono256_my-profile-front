import { cn } from "@/lib/utils/cn";

type SystemTagProps = {
  variant?: "default" | "context" | "status";
  children: string;
  className?: string;
};

export function SystemTag({
  variant = "default",
  children,
  className,
}: SystemTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-1 border px-2 py-[3px] font-mono text-12 tracking-mono",
        variant === "default" && "border-line text-ink-soft",
        variant === "context" && "border-gold-edge text-gold",
        variant === "status" && "border-[rgba(148,185,122,0.32)] text-ok",
        className
      )}
    >
      {variant === "status" ? (
        <span aria-hidden="true" className="text-[9px] leading-none">
          ●
        </span>
      ) : null}
      {children}
    </span>
  );
}
