import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";
import { socials } from "../data/socials";
import { navLinks } from "../data/navigation";
import { SocialIconRow } from "./SocialIconRow";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-night/80 backdrop-blur">
      <span className="kanji-outline pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[clamp(6rem,18vw,15rem)] leading-none" aria-hidden="true" lang="ja">
        ありがとう
      </span>
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-20 md:px-8">
        <div className="grid gap-12 border-b border-line pb-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-5xl leading-none">
              <span className="text-gradient">dinara</span>
              <span className="text-sakura">.</span>
            </p>
            <p className="mt-5 max-w-sm text-muted">{t(ui.hero.tagline)}</p>
          </div>

          <nav aria-label={t(ui.footer.sections)}>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-soft">{t(ui.footer.sections)}</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-muted transition-colors hover:text-white">
                    {t(l.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-soft">{t(ui.footer.elsewhere)}</p>
            <div className="mt-4">
              <SocialIconRow accounts={socials} />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-sm text-muted sm:flex-row sm:items-center">
          <div>
            <p>
              © {year} {profile.fullName} · {t(profile.location)}
            </p>
            <p className="mt-1 text-xs text-muted/80">{t(ui.footer.built)}</p>
          </div>
          <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-white">
            {t(ui.common.backToTop)}
            <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
