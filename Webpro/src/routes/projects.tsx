import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/site/SectionHeader";
import { supabase } from "@/integrations/supabase/client";
import fallback from "@/assets/project-1.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — VELUNEX" },
      { name: "description", content: "Selected design and development projects." },
    ],
  }),
  component: ProjectsPage,
});

type Project = { id: string; title: string; description: string | null; image_url: string | null; tags: string[]; link: string | null };

function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [active, setActive] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("projects").select("id,title,description,image_url,tags,link").order("sort_order").order("created_at", { ascending: false });
      setProjects((data ?? []) as Project[]);
      setLoading(false);
    })();
  }, []);

  const allTags = Array.from(new Set(projects.flatMap(p => p.tags ?? [])));
  const filters = ["All", ...allTags];
  const filtered = active === "All" ? projects : projects.filter(p => (p.tags ?? []).includes(active));

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24">
      <SectionHeader eyebrow="Portfolio" title="Cinematic work" description="A curated selection of projects across product, brand and motion." />

      {filters.length > 1 && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button key={f} onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${active === f ? "bg-aurora text-white glow-violet" : "glass text-muted-foreground hover:text-foreground"}`}>
              {f}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <p className="text-center text-muted-foreground">Loading…</p>
      ) : projects.length === 0 ? (
        <div className="glass mx-auto max-w-xl rounded-3xl p-10 text-center">
          <p className="text-muted-foreground">No projects yet. Add some from <span className="text-foreground">/admin/projects</span>.</p>
        </div>
      ) : (
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => {
              const card = (
                <motion.div key={p.id} layout
                  initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="group glass relative cursor-pointer overflow-hidden rounded-3xl">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.image_url || fallback} alt={p.title} loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                      {(p.tags ?? []).map((t) => <span key={t}>{t}</span>)}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold">{p.title}</h3>
                    {p.description && <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>}
                  </div>
                </motion.div>
              );
              return p.link ? (
                <a key={p.id} href={p.link} target="_blank" rel="noreferrer">{card}</a>
              ) : card;
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
