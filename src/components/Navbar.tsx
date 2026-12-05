import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "../data/navigation";
import { scrollToId } from "../lib/links";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const first = document.getElementById(navLinks[0].id);
      if (first && window.scrollY < first.offsetTop - window.innerHeight / 2) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-line bg-night/75 shadow-[0_10px_40px_-20px_rgb(61_42_28/0.8)] backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-8" aria-label={t(ui.common.mainNav)}>
        <a href="#top" className="group flex shrink-0 items-baseline gap-2 font-display text-xl" onClick={() => setOpen(false)}>
          <span className="text-gradient">dinara</span>
          <span className="hidden font-sans text-xs tracking-[0.3em] text-muted transition-colors group-hover:text-gold sm:inline" lang="ja" aria-hidden="true">
            ディナラ
          </span>
          <span className="sr-only"> - {t(ui.common.backToTop)}</span>
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative rounded-full px-3 py-2 text-sm transition-colors ${active === l.id ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-caramel/25 ring-1 ring-caramel/40"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {t(l.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-caramel/40 bg-white/5 xl:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t(ui.common.closeMenu) : t(ui.common.openMenu)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden xl:hidden"
          >
            <ul className="mx-auto max-w-6xl px-5 pb-6 pt-2">
              {navLinks.map((l, i) => (
                <li key={l.id} className="border-b border-line last:border-0">
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      history.replaceState(null, "", `${window.location.search}#${l.id}`);
                      window.setTimeout(() => scrollToId(l.id), 50);
                    }}
                    className="flex items-baseline gap-4 py-3.5 font-display text-2xl"
                  >
                    <span className="font-mono text-xs text-beige">0{i + 1}</span>
                    {t(l.label)}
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
