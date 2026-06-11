import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { FolderKanban, Package, Mail, ShoppingCart } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: Overview,
});

function Overview() {
  const [stats, setStats] = useState({ projects: 0, products: 0, messages: 0, orders: 0 });

  useEffect(() => {
    (async () => {
      const [p, pr, m, o] = await Promise.all([
        supabase.from("projects").select("id", { count: "exact", head: true }),
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("contact_messages").select("id", { count: "exact", head: true }),
        supabase.from("orders").select("id", { count: "exact", head: true }),
      ]);
      setStats({
        projects: p.count ?? 0,
        products: pr.count ?? 0,
        messages: m.count ?? 0,
        orders: o.count ?? 0,
      });
    })();
  }, []);

  const cards = [
    { label: "Projects", value: stats.projects, Icon: FolderKanban },
    { label: "Products", value: stats.products, Icon: Package },
    { label: "Messages", value: stats.messages, Icon: Mail },
    { label: "Orders", value: stats.orders, Icon: ShoppingCart },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">A quick look at your site.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, Icon }) => (
          <div key={label} className="glass relative overflow-hidden rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="mt-3 font-display text-4xl font-bold text-gradient">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
