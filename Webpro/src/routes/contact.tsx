import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2, Loader2 } from "lucide-react";
import { z } from "zod";
import { SectionHeader } from "@/components/site/SectionHeader";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — VELUNEX" },
      { name: "description", content: "Get in touch for projects, collaborations and inquiries." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(1, "Message required").max(5000),
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Invalid input"); return; }
    setLoading(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: parsed.data.name, email: parsed.data.email,
      subject: parsed.data.subject || null, message: parsed.data.message,
    });
    if (!error) {
      // Fire-and-forget email notification
      supabase.functions.invoke("notify-contact", { body: parsed.data }).catch(() => {});
    }
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24">
      <SectionHeader eyebrow="Contact" title="Let's create" description="Tell me about your project. I usually reply within 24 hours." />

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {[
            { Icon: Mail, t: "Email", v: "hello@velunex.dev" },
            { Icon: MapPin, t: "Location", v: "Available worldwide · Remote" },
          ].map(({ Icon, t, v }) => (
            <div key={t} className="glass flex items-start gap-4 rounded-2xl p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-aurora glow-violet">
                <Icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{t}</p>
                <p className="mt-1 font-medium">{v}</p>
              </div>
            </div>
          ))}
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground">Response time</p>
            <p className="mt-2 font-display text-3xl font-bold text-gradient">~24h</p>
          </div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass-strong relative overflow-hidden rounded-3xl p-8 lg:col-span-3"
        >
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-aurora opacity-30 blur-3xl" />
          {sent ? (
            <div className="relative flex flex-col items-center justify-center py-20 text-center">
              <CheckCircle2 className="h-16 w-16 text-[oklch(0.78_0.18_220)]" />
              <h3 className="mt-4 font-display text-3xl font-bold">Message sent</h3>
              <p className="mt-2 text-muted-foreground">I'll get back to you very soon.</p>
            </div>
          ) : (
            <div className="relative space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Your name" />
                <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="you@email.com" />
              </div>
              <Field label="Subject" value={form.subject} onChange={(v) => setForm({ ...form, subject: v })} placeholder="Project type or budget" required={false} />
              <div>
                <label className="mb-1 block text-xs uppercase tracking-widest text-muted-foreground">Message</label>
                <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} placeholder="Tell me about your idea…"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-[oklch(0.7_0.27_295)] focus:bg-white/10" />
              </div>
              <button disabled={loading}
                className="inline-flex items-center gap-2 rounded-full bg-aurora px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[oklch(0.7_0.27_295/0.45)] transition-transform hover:scale-105 disabled:opacity-50">
                {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Send message <Send className="h-4 w-4" /></>}
              </button>
            </div>
          )}
        </motion.form>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder, required = true }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-1 block text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input required={required} type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-[oklch(0.7_0.27_295)] focus:bg-white/10" />
    </div>
  );
}
