import { cn } from "@/lib/utils/cn";

type StatusIndicatorProps = {
  children: string;
  className?: string;
};

export function StatusIndicator({ children, className }: StatusIndicatorProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-12 tracking-mono text-ok",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-ok shadow-[0_0_0_3px_rgba(148,185,122,0.12)]"
      />
      {children}
    </span>
  );
}
