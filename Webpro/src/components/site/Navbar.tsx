import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X, Shield } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/shop", label: "Shop" },
  { to: "/skills", label: "Skills" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAdmin } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
    >
      <nav className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 sm:px-6 ${scrolled ? "glass-strong py-3" : "py-3"}`}>
        <Link to="/" className="group flex items-center gap-2">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-aurora glow-violet">
            <span className="font-display text-lg font-bold text-white">V</span>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            VELUNEX<span className="text-gradient">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          {isAdmin && (
            <Link to="/admin" className="inline-flex items-center gap-1.5 rounded-full glass px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
              <Shield className="h-4 w-4" /> Admin
            </Link>
          )}
          <Link to="/contact"
            className="rounded-full bg-aurora px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[oklch(0.7_0.27_295/0.4)] transition-transform hover:scale-105">
            Hire Me
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="rounded-xl glass p-2 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <motion.div
        initial={false}
        animate={open ? { opacity: 1, y: 0, pointerEvents: "auto" } : { opacity: 0, y: -10, pointerEvents: "none" }}
        transition={{ duration: 0.25 }}
        className="mx-4 mt-2 lg:hidden"
      >
        <ul className="glass-strong flex flex-col gap-1 rounded-2xl p-3">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "bg-white/5 text-foreground" }}
                className="block rounded-xl px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-xl bg-aurora px-4 py-3 text-center font-semibold text-white"
          >
            Hire Me
          </Link>
        </ul>
      </motion.div>
    </motion.header>
  );
}
