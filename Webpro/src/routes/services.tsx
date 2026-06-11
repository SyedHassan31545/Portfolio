import { createFileRoute, Link } from "@tanstack/react-router";
import { Code2, Palette, Rocket, Layers, Sparkles, ShoppingBag } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — AURORA" },
      { name: "description", content: "Web design & development, branding, motion, product design, and creative direction." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { Icon: Code2, title: "Web Development", desc: "Cinematic sites, SaaS apps and dashboards built with React, TypeScript and Tailwind.", price: "from $2,500" },
  { Icon: Palette, title: "Brand Identity", desc: "Logos, type systems, motion identities and complete brand guidelines.", price: "from $1,800" },
  { Icon: Layers, title: "Product Design", desc: "End-to-end UI/UX for web and mobile, from wireframe to high-fidelity prototype.", price: "from $3,000" },
  { Icon: Rocket, title: "Landing Pages", desc: "High-conversion launch pages with motion-first design and SEO baked in.", price: "from $1,200" },
  { Icon: Sparkles, title: "Motion Design", desc: "After Effects reels, UI motion specs and 3D scenes for brands & products.", price: "from $900" },
  { Icon: ShoppingBag, title: "E-commerce", desc: "Premium Shopify, custom storefronts and product configurators.", price: "from $3,500" },
];

const process = [
  { n: "01", t: "Discover", d: "Deep dive into goals, audience and brand soul." },
  { n: "02", t: "Design", d: "Mood, system and pixel-perfect interfaces." },
  { n: "03", t: "Build", d: "Production code, motion and polish." },
  { n: "04", t: "Launch", d: "Ship, iterate and grow." },
];

function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24">
      <SectionHeader
        eyebrow="What I do"
        title="Services"
        description="Premium design and development for ambitious founders and teams."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map(({ Icon, title, desc, price }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <div className="group glass relative h-full overflow-hidden rounded-3xl p-8 transition-all hover:scale-[1.02] hover:glow-violet">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-aurora opacity-20 blur-3xl transition-opacity group-hover:opacity-50" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-aurora glow-violet">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="text-sm text-muted-foreground">{price}</span>
                  <Link to="/contact" className="text-sm font-semibold text-gradient">Inquire →</Link>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <section className="py-24">
        <SectionHeader eyebrow="How we work" title="Process" />
        <div className="grid gap-6 md:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 transition-all hover:glow-cyan">
                <div className="font-display text-5xl font-black text-gradient">{p.n}</div>
                <h3 className="mt-2 font-display text-xl font-semibold">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
