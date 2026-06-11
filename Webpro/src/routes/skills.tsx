import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — AURORA" },
      { name: "description", content: "Tools and skills: React, TypeScript, Tailwind, Figma, motion, branding and more." },
    ],
  }),
  component: SkillsPage,
});

const skills = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Tailwind CSS", level: 98 },
  { name: "Framer Motion", level: 92 },
  { name: "Figma / UI Design", level: 95 },
  { name: "3D / WebGL", level: 70 },
  { name: "After Effects", level: 80 },
  { name: "Branding", level: 88 },
];

const stack = ["React", "TypeScript", "Tailwind", "Framer", "Figma", "Three.js", "Node", "GSAP", "Vite", "Shopify", "After Effects", "Cavalry"];

function SkillsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24">
      <SectionHeader
        eyebrow="Toolbox"
        title="Skills & stack"
        description="The tools I use to design, build and ship cinematic digital products."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.05}>
            <div className="glass rounded-2xl p-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-medium">{s.name}</span>
                <span className="text-sm text-muted-foreground">{s.level}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: i * 0.05 }}
                  className="h-full rounded-full bg-aurora"
                />
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <section className="py-24">
        <SectionHeader eyebrow="Stack" title="Tools I love" />
        <div className="flex flex-wrap justify-center gap-3">
          {stack.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ scale: 1.1, y: -4 }}
              className="glass-strong rounded-full px-5 py-2.5 font-medium transition-all hover:glow-violet"
            >
              {s}
            </motion.span>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader eyebrow="Testimonials" title="Kind words" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: "Sara K.", role: "Founder, Lumen", text: "Aurora redesigned our entire app — engagement doubled in a month." },
            { name: "Marco D.", role: "CEO, Halo AI", text: "The cinematic landing page made us instantly look like a top-tier startup." },
            { name: "Lina P.", role: "Creative Director", text: "Pixel-perfect work, fast, with taste. Just wow." },
          ].map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="glass h-full rounded-2xl p-8 transition-all hover:glow-cyan">
                <p className="text-muted-foreground">"{t.text}"</p>
                <div className="mt-6">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
