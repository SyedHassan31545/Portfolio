import { Link } from "@tanstack/react-router";
import { Github, Instagram, Linkedin, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="font-display text-2xl font-bold">
              Let's build something <span className="text-gradient">unforgettable</span>.
            </h3>
            <p className="mt-3 max-w-md text-muted-foreground">
              Independent designer & developer crafting cinematic digital products,
              brand experiences and futuristic interfaces.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/itssyedera._official/" },
                { Icon: Twitter, href: "#" },
                { Icon: Github, href: "https://github.com/SyedHassan31545" },
                { Icon: Linkedin, href: "#" },
                { Icon: Mail, href: "syedhassanahmed.0007@gmail.com" },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href}
                  className="glass flex h-11 w-11 items-center justify-center rounded-xl text-muted-foreground transition-all hover:scale-110 hover:text-foreground hover:glow-violet">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">Explore</h4>
            <ul className="space-y-2 text-sm">
              {[["/projects","Projects"],["/services","Services"],["/shop","Shop"],["/about","About"]].map(([to,l]) => (
                <li key={to}><Link to={to} className="transition-colors hover:text-gradient">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">Contact</h4>
            <p className="text-sm text-muted-foreground">hello@aurora.dev</p>
            <p className="mt-1 text-sm text-muted-foreground">Available worldwide</p>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} AURORA — Crafted with vision.</p>
          <p>Designed & Built by Aurora Studio</p>
        </div>
      </div>
    </footer>
  );
}
