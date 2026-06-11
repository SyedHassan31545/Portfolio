import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Trash2, Mail } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/messages")({ component: AdminMessages });

type Msg = { id: string; name: string; email: string; subject: string | null; message: string; created_at: string };

function AdminMessages() {
  const [items, setItems] = useState<Msg[]>([]);

  async function load() {
    const { data } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
    setItems((data ?? []) as Msg[]);
  }
  useEffect(() => { load(); }, []);

  async function remove(id: string) {
    if (!confirm("Delete this message?")) return;
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Messages</h1>
      <p className="mt-1 text-sm text-muted-foreground">{items.length} total</p>

      <div className="mt-6 space-y-4">
        {items.map((m) => (
          <div key={m.id} className="glass rounded-3xl p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-lg font-semibold">{m.name}</span>
                  <a href={`mailto:${m.email}`} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                    <Mail className="h-3 w-3" /> {m.email}
                  </a>
                </div>
                {m.subject && <p className="mt-1 text-sm font-medium">{m.subject}</p>}
                <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">{m.message}</p>
                <p className="mt-3 text-xs text-muted-foreground/70">{new Date(m.created_at).toLocaleString()}</p>
              </div>
              <button onClick={() => remove(m.id)} className="shrink-0 rounded-full glass p-2 text-red-300 hover:text-red-200" aria-label="Delete">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-muted-foreground">No messages yet.</p>}
      </div>
    </div>
  );
}
