import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "../data/navigation";
import { profile } from "../data/profile";
import { scrollToId } from "../lib/links";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Clear the highlight while the hero is on screen
      const first = document.getElementById(navLinks[0].id);
      if (first && window.scrollY < first.offsetTop - window.innerHeight / 2) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-night/70 backdrop-blur-xl border-b border-line shadow-[0_10px_40px_-20px_rgb(76_29_149/0.8)]" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8" aria-label="Main">
        <a href="#top" className="group flex items-baseline gap-2 font-display text-xl" onClick={() => setOpen(false)}>
          <span className="text-gradient">{profile.firstName.toLowerCase()}</span>
          <span className="font-sans text-xs tracking-[0.3em] text-muted transition-colors group-hover:text-sakura">ディナラ</span>
          <span className="sr-only"> — back to top</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                  active === l.id ? "text-white" : "text-muted hover:text-white"
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-violet/25 ring-1 ring-violet/40"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="btn-primary hidden rounded-full px-5 py-2.5 text-sm font-bold text-white lg:inline-flex"
        >
          <span className="relative z-10">Let's connect</span>
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-violet/40 bg-white/5 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="mx-auto max-w-6xl px-5 pb-6 pt-2">
              {navLinks.map((l, i) => (
                <li key={l.id} className="border-b border-line last:border-0">
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      history.replaceState(null, "", `#${l.id}`);
                      // wait for the menu to start closing, then scroll
                      window.setTimeout(() => scrollToId(l.id), 50);
                    }}
                    className="flex items-baseline gap-4 py-4 font-display text-3xl"
                  >
                    <span className="font-mono text-xs text-violet-soft">0{i + 1}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
