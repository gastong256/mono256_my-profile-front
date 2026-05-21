"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  AdminShell,
  adminPanelClassName,
} from "@/components/admin/admin-shell";
import { useAdminAuth } from "@/components/admin/admin-auth-provider";

export function AdminAuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { status } = useAdminAuth();

  useEffect(() => {
    if (status !== "unauthenticated") {
      return;
    }

    const currentPath = pathname ?? "/admin";
    const currentQuery = searchParams.toString();
    const nextValue = currentQuery
      ? `${currentPath}?${currentQuery}`
      : currentPath;
    router.replace(`/admin/login?next=${encodeURIComponent(nextValue)}`);
  }, [pathname, router, searchParams, status]);

  if (status !== "authenticated") {
    return (
      <AdminShell
        eyebrow="~/admin/session"
        title={status === "loading" ? "Verifying session" : "Redirecting"}
        description={
          status === "loading"
            ? "Please wait while backend admin access is confirmed."
            : "The stored admin session is unavailable. Returning to login."
        }
      >
        <section className={`${adminPanelClassName} p-5`}>
          <p className="font-mono text-12 uppercase tracking-eyebrow text-ink-muted">
            Admin session
          </p>
          <p className="mt-2 text-15 text-ink-soft">
            {status === "loading"
              ? "Checking stored credentials against the backend."
              : "Redirecting to the private login route."}
          </p>
        </section>
      </AdminShell>
    );
  }

  return <>{children}</>;
}
