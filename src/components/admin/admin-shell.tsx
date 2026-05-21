import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type AdminShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  userSummary?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function AdminShell({
  eyebrow,
  title,
  description,
  actions,
  userSummary,
  children,
  className,
}: AdminShellProps) {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <a href="#admin-main" className="skip-link">
        Skip to admin content
      </a>

      <header className="border-b border-line-soft bg-bg-soft">
        <div className="mx-auto flex w-full max-w-page items-center justify-between gap-4 px-6 py-4 md:px-8">
          <div>
            <p className="font-mono text-12 uppercase tracking-eyebrow text-gold">
              mono256
            </p>
            <p className="mt-1 font-mono text-13 tracking-mono text-ink-muted">
              internal control surface
            </p>
          </div>

          {actions ? (
            <div className="flex items-center gap-2">{actions}</div>
          ) : null}
        </div>
      </header>

      <main id="admin-main" className="px-6 py-10 md:px-8 md:py-12">
        <div className={cn("mx-auto w-full max-w-page", className)}>
          <section className="border-b border-line-soft pb-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-default">
                <p className="font-mono text-12 uppercase tracking-eyebrow text-gold">
                  {eyebrow}
                </p>
                <h1 className="mt-3 text-28 font-medium tracking-snug text-ink md:text-36">
                  {title}
                </h1>
                <p className="mt-3 max-w-prose text-15 leading-relaxed text-ink-soft">
                  {description}
                </p>
              </div>

              {userSummary ? (
                <div className="border border-line-soft bg-surface-low px-4 py-3">
                  {userSummary}
                </div>
              ) : null}
            </div>
          </section>

          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  );
}

export const adminPanelClassName =
  "border border-line-soft bg-surface text-ink shadow-none";

export const adminPanelMutedClassName =
  "border border-line-faint bg-surface-low text-ink";

export const adminMetaClassName =
  "font-mono text-12 uppercase tracking-eyebrow text-ink-muted";
