import {
  AdminShell,
  adminPanelClassName,
} from "@/components/admin/admin-shell";

export function AdminRouteFallback({ title }: { title: string }) {
  return (
    <AdminShell
      eyebrow="~/admin/loading"
      title={title}
      description="Preparing the private admin interface."
    >
      <section className={`${adminPanelClassName} p-5`}>
        <p className="font-mono text-12 uppercase tracking-eyebrow text-ink-muted">
          Admin
        </p>
        <p className="mt-2 text-15 text-ink-soft">
          Preparing the admin interface...
        </p>
      </section>
    </AdminShell>
  );
}
