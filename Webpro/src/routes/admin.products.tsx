import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products")({ component: AdminProducts });

type Product = {
  id?: string;
  name: string;
  description: string | null;
  image_url: string | null;
  price_cents: number;
  currency: string;
  stripe_price_id: string | null;
  active: boolean;
  sort_order: number;
};

const empty: Product = { name: "", description: "", image_url: "", price_cents: 4900, currency: "usd", stripe_price_id: "", active: true, sort_order: 0 };

function AdminProducts() {
  const [items, setItems] = useState<Product[]>([]);
  const [draft, setDraft] = useState<Product>(empty);

  async function load() {
    const { data } = await supabase.from("products").select("*").order("sort_order").order("created_at", { ascending: false });
    setItems((data ?? []) as Product[]);
  }
  useEffect(() => { load(); }, []);

  async function add() {
    if (!draft.name.trim()) return toast.error("Name required");
    const { error } = await supabase.from("products").insert(draft);
    if (error) return toast.error(error.message);
    toast.success("Product added");
    setDraft(empty);
    load();
  }

  async function update(p: Product) {
    if (!p.id) return;
    const { error } = await supabase.from("products").update({
      name: p.name, description: p.description, image_url: p.image_url,
      price_cents: p.price_cents, currency: p.currency, stripe_price_id: p.stripe_price_id,
      active: p.active, sort_order: p.sort_order,
    }).eq("id", p.id);
    if (error) return toast.error(error.message);
    toast.success("Saved");
  }

  async function remove(id?: string) {
    if (!id || !confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Products</h1>

      <div className="glass-strong mt-6 rounded-3xl p-6">
        <h2 className="font-display text-lg font-semibold">Add new</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Inp label="Name" value={draft.name} onChange={(v) => setDraft({ ...draft, name: v })} />
          <Inp label="Image URL" value={draft.image_url ?? ""} onChange={(v) => setDraft({ ...draft, image_url: v })} />
          <Inp label="Price (cents)" type="number" value={String(draft.price_cents)} onChange={(v) => setDraft({ ...draft, price_cents: Number(v) || 0 })} />
          <Inp label="Currency" value={draft.currency} onChange={(v) => setDraft({ ...draft, currency: v.toLowerCase() })} />
          <Inp label="Stripe Price ID" value={draft.stripe_price_id ?? ""} onChange={(v) => setDraft({ ...draft, stripe_price_id: v })} />
          <Inp label="Sort order" type="number" value={String(draft.sort_order)} onChange={(v) => setDraft({ ...draft, sort_order: Number(v) || 0 })} />
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs uppercase tracking-widest text-muted-foreground">Description</label>
            <textarea rows={3} value={draft.description ?? ""} onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm" />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={draft.active} onChange={(e) => setDraft({ ...draft, active: e.target.checked })} />
            Active (visible in shop)
          </label>
        </div>
        <button onClick={add} className="mt-4 inline-flex items-center gap-2 rounded-full bg-aurora px-5 py-2.5 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" /> Add product
        </button>
      </div>

      <div className="mt-8 space-y-4">
        {items.map((p, i) => (
          <div key={p.id} className="glass rounded-3xl p-6">
            <div className="grid gap-3 md:grid-cols-2">
              <Inp label="Name" value={p.name} onChange={(v) => setItems(s => s.map((x, idx) => idx === i ? { ...x, name: v } : x))} />
              <Inp label="Image URL" value={p.image_url ?? ""} onChange={(v) => setItems(s => s.map((x, idx) => idx === i ? { ...x, image_url: v } : x))} />
              <Inp label="Price (cents)" type="number" value={String(p.price_cents)} onChange={(v) => setItems(s => s.map((x, idx) => idx === i ? { ...x, price_cents: Number(v) || 0 } : x))} />
              <Inp label="Currency" value={p.currency} onChange={(v) => setItems(s => s.map((x, idx) => idx === i ? { ...x, currency: v.toLowerCase() } : x))} />
              <Inp label="Stripe Price ID" value={p.stripe_price_id ?? ""} onChange={(v) => setItems(s => s.map((x, idx) => idx === i ? { ...x, stripe_price_id: v } : x))} />
              <Inp label="Sort order" type="number" value={String(p.sort_order)} onChange={(v) => setItems(s => s.map((x, idx) => idx === i ? { ...x, sort_order: Number(v) || 0 } : x))} />
              <div className="md:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-widest text-muted-foreground">Description</label>
                <textarea rows={2} value={p.description ?? ""} onChange={(e) => setItems(s => s.map((x, idx) => idx === i ? { ...x, description: e.target.value } : x))}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm" />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={p.active} onChange={(e) => setItems(s => s.map((x, idx) => idx === i ? { ...x, active: e.target.checked } : x))} />
                Active
              </label>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => update(p)} className="inline-flex items-center gap-2 rounded-full bg-aurora px-4 py-2 text-sm font-semibold text-white">
                <Save className="h-4 w-4" /> Save
              </button>
              <button onClick={() => remove(p.id)} className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-red-300 hover:text-red-200">
                <Trash2 className="h-4 w-4" /> Delete
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-muted-foreground">No products yet.</p>}
      </div>
    </div>
  );
}

function Inp({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="mb-1 block text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm outline-none focus:border-[oklch(0.7_0.27_295)]" />
    </div>
  );
}
