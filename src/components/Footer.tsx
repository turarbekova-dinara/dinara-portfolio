import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";
import { socials } from "../data/socials";
import { navLinks } from "../data/navigation";
import { SocialIconRow } from "./SocialIconRow";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-night/80 backdrop-blur">
      <span
        className="kanji-outline pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[clamp(6rem,18vw,15rem)] leading-none"
        aria-hidden="true"
      >
        ありがとう
      </span>
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-20 md:px-8">
        <div className="grid gap-12 border-b border-line pb-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-5xl leading-none">
              <span className="text-gradient">{profile.firstName.toLowerCase()}</span>
              <span className="text-sakura">.</span>
            </p>
            <p className="mt-5 max-w-sm text-muted">{profile.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-soft">Sections</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-muted transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-soft">Elsewhere</p>
            <div className="mt-4">
              <SocialIconRow accounts={socials} />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-sm text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {profile.fullName} · {profile.location}
          </p>
          <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-white">
            Back to top
            <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
