import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import heroPortrait from "@/assets/hero-portrait.jpeg";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AURORA" },
      { name: "description", content: "About the designer & developer behind AURORA: an entrepreneur building cinematic digital products." },
    ],
  }),
  component: AboutPage,
});

const timeline = [
  { year: "2020", title: "Started coding", text: "First lines of HTML & CSS — fell in love with building on the web." },
  { year: "2022", title: "Launched studio", text: "Began freelancing for early-stage brands and startups." },
  { year: "2024", title: "Cinematic era", text: "Pivoted toward immersive, motion-first product design." },
  { year: "2026", title: "AURORA today", text: "Shipping premium products, brands and interfaces worldwide." },
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24">
      <section className="grid items-center gap-12 py-16 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <span className="glass inline-flex rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            About me
          </span>
          <h1 className="mt-4 font-display text-5xl font-black sm:text-6xl">
            Hi, I'm <span className="text-gradient">Aurora</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Entrepreneur, designer and developer. I build cinematic web experiences,
            premium brand systems and digital products for ambitious teams.
          </p>
          <p className="mt-4 text-muted-foreground">
            I sell projects, products and designs — and I keep learning every day.
            My obsession is the intersection of motion, depth and detail.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/projects" className="rounded-full bg-aurora px-6 py-3 text-sm font-semibold text-white">My work</Link>
            <Link to="/contact" className="glass-strong rounded-full px-6 py-3 text-sm font-semibold">Get in touch</Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto"
        >
          <div className="absolute -inset-10 animate-pulse-glow rounded-full bg-aurora opacity-50 blur-3xl" />
          <div className="glass-strong relative aspect-square w-full max-w-md overflow-hidden rounded-3xl">
            <img src={heroPortrait} alt="Portrait" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" />
          </div>
        </motion.div>
      </section>

      <section className="py-24">
        <SectionHeader eyebrow="Journey" title="My path so far" />
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[oklch(0.7_0.27_295)] via-[oklch(0.78_0.18_220)] to-transparent md:left-1/2" />
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.1}>
              <div className={`relative mb-10 flex flex-col gap-4 md:flex-row ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                <div className="md:w-1/2 md:px-8">
                  <div className="glass rounded-2xl p-6 transition-all hover:glow-violet">
                    <div className="font-display text-3xl font-bold text-gradient">{t.year}</div>
                    <h3 className="mt-1 font-display text-xl font-semibold">{t.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
                  </div>
                </div>
                <div className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-aurora glow-violet md:left-1/2" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-12">
        <SectionHeader eyebrow="What I value" title="Principles" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Craft", "Pixel-perfect, thoughtful, premium."],
            ["Speed", "Ship fast without compromising soul."],
            ["Honesty", "Clear communication, real outcomes."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <div className="glass h-full rounded-2xl p-8 transition-all hover:scale-[1.02] hover:glow-violet">
                <h3 className="font-display text-2xl font-bold text-gradient">{t}</h3>
                <p className="mt-3 text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
