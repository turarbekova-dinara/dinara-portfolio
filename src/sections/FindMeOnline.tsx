import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { BrandIcon } from "../components/BrandIcon";
import { socials } from "../data/socials";
import { externalLinkProps, hasLink } from "../lib/links";
import type { SocialAccount } from "../data/types";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";

export function FindMeOnline() {
  return (
    <section id="find-me" className="relative py-24 md:py-32" aria-labelledby="find-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="find-title" index="09" jp="つながる" eyebrow={ui.sections.findMe.eyebrow} heading={ui.sections.findMe.title} />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map((s, i) => (
            <Reveal as="li" key={s.platform} delay={(i % 3) * 0.05}>
              <SocialCard account={s} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SocialCard({ account: s }: { account: SocialAccount }) {
  const { t } = useLang();
  const linked = hasLink(s.url);
  const body = (
    <>
      <div className="flex items-start justify-between">
        <span
          className={`grid size-12 place-items-center rounded-2xl transition-all duration-500 ${
            linked
              ? "bg-gradient-to-br from-caramel to-bronze text-white shadow-[0_0_24px_-4px_rgb(196_154_108/0.8)] [--icon-cutout:#8a5a3b] group-hover:scale-110"
              : "bg-white/10 text-ink/40 [--icon-cutout:var(--color-night)]"
          }`}
        >
          <BrandIcon platform={s.platform} className="size-5" />
        </span>
        {linked ? (
          <ArrowUpRight
            className="size-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
            aria-hidden="true"
          />
        ) : (
          <span className="rounded-full border border-dashed border-white/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {t(ui.common.comingSoon)}
          </span>
        )}
      </div>
      <h3 className="mt-6 font-display text-2xl">{s.label}</h3>
      <p className="font-mono text-xs text-beige">{s.handle || " "}</p>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{t(s.blurb)}</p>
      {s.audience && (
        <p className="mt-5 border-t border-line pt-4 text-sm">
          <span className="font-display text-xl text-gradient">{s.audience}</span>{" "}
          <span className="text-muted">{t(s.audienceLabel)}</span>
          {s.extra && <span className="text-gold"> · {t(s.extra)}</span>}
        </p>
      )}
    </>
  );

  const cls = "panel group flex h-full flex-col p-7";
  return linked ? (
    <a href={s.url} {...externalLinkProps} className={`${cls} panel-hover`} aria-label={`${s.label}${s.handle ? ` ${s.handle}` : ""} ${t(ui.common.newTab)}`}>
      {body}
    </a>
  ) : (
    <div className={`${cls} opacity-80`}>
      {body}
      <span className="sr-only">{t(ui.common.linkComingSoon)}</span>
    </div>
  );
}
