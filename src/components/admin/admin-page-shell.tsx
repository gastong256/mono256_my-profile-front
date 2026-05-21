"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAdminAuth } from "@/components/admin/admin-auth-provider";
import { AdminShell } from "@/components/admin/admin-shell";
import { Button, buttonVariants } from "@/components/ui/button";

type AdminPageShellProps = {
  title: string;
  subtitle?: string;
  description: string;
  children: React.ReactNode;
};

export function AdminPageShell({
  title,
  subtitle,
  description,
  children,
}: AdminPageShellProps) {
  const router = useRouter();
  const { user, logout } = useAdminAuth();

  function handleLogout() {
    logout();
    router.replace("/admin/login");
  }

  return (
    <AdminShell
      eyebrow={subtitle ? `~/admin/${subtitle.toLowerCase()}` : "~/admin"}
      title={title}
      description={description}
      actions={
        <>
          <Link
            href="/admin"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Inbox
          </Link>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </>
      }
      userSummary={
        user ? (
          <>
            <p className="text-13 font-medium text-ink">{user.name}</p>
            <p className="mt-1 text-12 text-ink-muted">{user.email}</p>
          </>
        ) : null
      }
    >
      <div className="flex flex-col gap-4">{children}</div>
    </AdminShell>
  );
}
