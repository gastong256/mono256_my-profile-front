import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type WindowCardProps = {
  title: string;
  path: string;
  status?: string;
  children: ReactNode;
  className?: string;
};

export function WindowCard({
  title,
  path,
  status = "read-only",
  children,
  className,
}: WindowCardProps) {
  return (
    <aside
      className={cn(
        "max-w-prose border border-line-soft bg-bg-soft",
        className
      )}
    >
      <div className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-line-soft bg-surface-low px-4 py-3 font-mono text-12 tracking-mono sm:grid-cols-[auto_1fr_auto]">
        <span className="text-ink-soft">{title}</span>
        <span className="text-ink-low sm:ml-4">{path}</span>
        <span className="col-span-2 text-ink-low sm:col-span-1">{status}</span>
      </div>
      <div className="p-6 text-15 leading-loose text-ink-soft md:p-8">
        {children}
      </div>
    </aside>
  );
}
