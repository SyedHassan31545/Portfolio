import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpeg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VELUNEX — Cinematic Portfolio of a Designer & Developer" },
      { name: "description", content: "Entrepreneur, designer and developer crafting cinematic interfaces and premium digital products." },
    ],
  }),
  component: HomePage,
});

const stats = [
  { value: "120+", label: "Projects shipped" },
  { value: "45+", label: "Happy clients" },
  { value: "12", label: "Awards" },
  { value: "5y", label: "Experience" },
];

const featured = [
  { img: project1, title: "Nebula Dashboard", tag: "SaaS · UI/UX" },
  { img: project2, title: "Lumen Mobile", tag: "Product · iOS" },
  { img: project3, title: "Lavinjn Identity", tag: "Branding · 2025" },
];

function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col items-center justify-center px-6 pb-20 pt-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 text-[oklch(0.78_0.18_220)]" />
          Available for new projects · 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-[9rem]"
        >
          Designing the
          <br />
          <span className="text-gradient">future</span>, frame by frame.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1 }}
          className="mt-8 max-w-2xl text-lg text-muted-foreground sm:text-xl"
        >
          I'm a young entrepreneur, designer and web developer building cinematic
          interfaces, premium brands and digital products that feel alive.
        </motion.p>

        {/* Floating portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
          className="relative mt-12"
        >
          <div className="absolute -inset-8 animate-pulse-glow rounded-full bg-aurora opacity-60 blur-3xl" />
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass-strong relative h-56 w-56 overflow-hidden rounded-full sm:h-64 sm:w-64"
          >
            <img
              src={heroPortrait}
              alt="Portrait of the designer"
              width={1024} height={1280}
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            className="absolute -right-6 -top-2 glass rounded-2xl px-4 py-2 text-xs"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <Star className="mr-1 inline h-3 w-3 text-[oklch(0.78_0.18_220)]" /> Awwwards
          </motion.div>
          <motion.div
            className="absolute -left-10 bottom-4 glass rounded-2xl px-4 py-2 text-xs"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            ◆ 5y experience
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to="/projects" className="group inline-flex items-center gap-2 rounded-full bg-aurora px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[oklch(0.7_0.27_295/0.45)] transition-transform hover:scale-[1.03]">
            View Projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/contact" className="glass-strong inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10">
            Start a project
          </Link>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-16 text-xs uppercase tracking-[0.3em] text-muted-foreground"
        >
          ↓ Scroll
        </motion.div>
      </section>

      {/* MARQUEE */}
      <section className="relative overflow-hidden border-y border-white/5 py-8">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-12 whitespace-nowrap font-display text-2xl font-semibold text-muted-foreground sm:text-4xl"
        >
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Design", "✦", "Develop", "✦", "Brand", "✦", "Motion", "✦", "Direct", "✦", "Ship", "✦"].map((w, i) => (
              <span key={`${k}-${i}`} className="opacity-70 hover:text-gradient">{w}</span>
            ))
          )}
        </motion.div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 text-center transition-all hover:scale-[1.03] hover:glow-violet">
                <div className="font-display text-4xl font-bold text-gradient sm:text-5xl">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeader
          eyebrow="Selected Work"
          title="Recent projects"
          description="A glimpse of recent products, brands and interfaces I've designed and shipped."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <Link to="/projects" className="group block">
                <div className="glass relative aspect-[4/5] overflow-hidden rounded-3xl">
                  <img src={p.img} alt={p.title} loading="lazy" width={1280} height={960}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">{p.tag}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold">{p.title}</h3>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/projects" className="glass-strong inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold hover:bg-white/10">
            See all projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-3xl p-10 text-center md:p-20">
            <div className="absolute -top-32 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-aurora opacity-40 blur-3xl" />
            <h3 className="font-display text-4xl font-bold sm:text-6xl">
              Have a vision? <br className="md:hidden" />
              <span className="text-gradient">Let's make it real.</span>
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Open for select collaborations — brand, product, motion, web.
            </p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-aurora px-8 py-4 font-semibold text-white glow-violet">
              Start a project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
