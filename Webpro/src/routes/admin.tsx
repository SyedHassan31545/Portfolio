import { createFileRoute, Outlet, useNavigate, Link, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { LayoutDashboard, FolderKanban, Package, Mail, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — VELUNEX" }] }),
  component: AdminLayout,
});

const navItems: { to: string; label: string; Icon: typeof LayoutDashboard; exact?: boolean }[] = [
  { to: "/admin", label: "Overview", Icon: LayoutDashboard, exact: true },
  { to: "/admin/projects", label: "Projects", Icon: FolderKanban },
  { to: "/admin/products", label: "Products", Icon: Package },
  { to: "/admin/messages", label: "Messages", Icon: Mail },
];

function AdminLayout() {
  const nav = useNavigate();
  const loc = useLocation();
  const { user, isAdmin, loading, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
  }, [user, loading, nav]);

  if (loading || !user) {
    return <div className="flex min-h-[60vh] items-center justify-center text-muted-foreground">Loading…</div>;
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-2xl px-6 pb-24 pt-6">
        <div className="glass-strong rounded-3xl p-8 text-center">
          <h1 className="font-display text-3xl font-bold">Admin access required</h1>
          <p className="mt-2 text-muted-foreground">
            Your account ({user.email}) is signed in but doesn't have admin rights yet.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            To grant admin: open <strong>Backend → Database → user_roles</strong>, insert a row with your user_id and role <code className="rounded bg-white/10 px-1.5">admin</code>.
          </p>
          <button onClick={() => signOut()} className="mt-6 inline-flex items-center gap-2 rounded-full bg-aurora px-5 py-2.5 text-sm font-semibold text-white">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="glass-strong h-fit rounded-3xl p-4 lg:sticky lg:top-28">
          <div className="mb-4 px-3 py-2">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Signed in</p>
            <p className="truncate text-sm font-medium">{user.email}</p>
          </div>
          <nav className="flex flex-col gap-1">
            {navItems.map(({ to, label, Icon, exact }) => {
              const active = exact ? loc.pathname === to : loc.pathname.startsWith(to);
              return (
                <Link key={to} to={to as "/admin"}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${active ? "bg-aurora text-white" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"}`}>
                  <Icon className="h-4 w-4" /> {label}
                </Link>
              );
            })}
            <button onClick={() => { signOut(); nav({ to: "/" }); }}
              className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </nav>
        </aside>
        <section className="min-w-0">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
