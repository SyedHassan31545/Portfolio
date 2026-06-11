import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShoppingBag, Sparkles, Loader2 } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import fallback from "@/assets/project-1.jpg";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — VELUNEX" },
      { name: "description", content: "Premium templates, design assets and digital products." },
    ],
  }),
  component: ShopPage,
});

type Product = { id: string; name: string; description: string | null; image_url: string | null; price_cents: number; currency: string };

function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("products").select("id,name,description,image_url,price_cents,currency").eq("active", true).order("sort_order").order("created_at", { ascending: false });
      setProducts((data ?? []) as Product[]);
      setLoading(false);
    })();
  }, []);

  async function buy(id: string) {
    setBuying(id);
    try {
      const { data, error } = await supabase.functions.invoke("create-checkout", { body: { product_id: id } });
      if (error || !data?.url) throw new Error(error?.message || "Checkout unavailable");
      window.location.href = data.url;
    } catch (e: any) {
      toast.error(e?.message || "Checkout unavailable. Stripe not configured yet.");
    } finally {
      setBuying(null);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24">
      <SectionHeader eyebrow="Shop" title="Premium digital products" description="Templates, UI kits and assets crafted to launch faster — without losing the soul." />

      {loading ? (
        <p className="text-center text-muted-foreground">Loading…</p>
      ) : products.length === 0 ? (
        <div className="glass mx-auto max-w-xl rounded-3xl p-10 text-center">
          <p className="text-muted-foreground">No products yet. Add some from <span className="text-foreground">/admin/products</span>.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <div className="group glass overflow-hidden rounded-3xl transition-all hover:glow-violet">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={p.image_url || fallback} alt={p.name} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  {p.description && <p className="text-xs uppercase tracking-widest text-muted-foreground">{p.description.slice(0, 50)}</p>}
                  <h3 className="mt-1 font-display text-xl font-bold">{p.name}</h3>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-display text-2xl font-bold text-gradient">
                      {(p.price_cents / 100).toLocaleString(undefined, { style: "currency", currency: p.currency.toUpperCase() })}
                    </span>
                    <button onClick={() => buy(p.id)} disabled={buying === p.id}
                      className="inline-flex items-center gap-2 rounded-full bg-aurora px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-105 disabled:opacity-50">
                      {buying === p.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShoppingBag className="h-4 w-4" />} Buy
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
