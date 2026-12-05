import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3 } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { VideoCard } from "../components/VideoCard";
import { BrandIcon } from "../components/BrandIcon";
import { analytics, categoryLabels, creativeHighlights, creativeWorks } from "../data/creative";
import { creativeTools, dreamTools } from "../data/skills";
import { creatorAccounts } from "../data/socials";
import { externalLinkProps, hasLink } from "../lib/links";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";
import type { CreativeCategory } from "../data/types";

const youtubeHandle = creatorAccounts.find((x) => x.platform === "youtube")?.handle ?? "";

export function Creative() {
  const { lang, t } = useLang();
  const s = ui.sections.creative;
  const categories = useMemo(() => Array.from(new Set(creativeWorks.map((w) => w.category))), []);
  const [filter, setFilter] = useState<CreativeCategory | "all">("all");
  const shown = filter === "all" ? creativeWorks : creativeWorks.filter((w) => w.category === filter);
  const g = analytics.gumroad;
  const nf = new Intl.NumberFormat(lang === "en" ? "en-US" : lang === "ru" ? "ru-RU" : "kk-KZ");
  const maxSource = Math.max(...g.sources.map((x) => x.views));

  return (
    <section id="creative" className="relative py-24 md:py-32" aria-labelledby="creative-title">
      <div className="pointer-events-none absolute inset-x-0 top-40 mx-auto h-[600px] max-w-5xl rounded-full bg-caramel/20 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="creative-title" index="06" jp="編集" eyebrow={s.eyebrow} heading={s.title} intro={s.intro} />

        {/* Audience */}
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {creatorAccounts.map((a) => {
              const content = (
                <>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm text-ink/80 [--icon-cutout:var(--color-night)]">
                      <BrandIcon platform={a.platform} className="size-4" />
                      {a.label}
                    </span>
                    <span className="font-mono text-[11px] text-muted">{a.handle}</span>
                  </div>
                  <p className="mt-6 font-display text-5xl leading-none text-gradient">{a.audience}</p>
                  <p className="mt-2 text-sm text-muted">
                    {t(a.audienceLabel)}
                    {a.extra && <span className="text-gold"> · {t(a.extra)}</span>}
                  </p>
                </>
              );
              return hasLink(a.url) ? (
                <a key={a.platform} href={a.url} {...externalLinkProps} aria-label={`${a.label} ${a.handle}: ${a.audience} ${t(a.audienceLabel)} ${t(ui.common.newTab)}`} className="panel panel-hover block p-7">
                  {content}
                </a>
              ) : (
                <div key={a.platform} className="panel p-7">
                  {content}
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Real analytics */}
        <Reveal className="mt-8">
          <div className="panel grid gap-8 p-7 md:grid-cols-2 md:p-9">
            <div>
              <h3 className="flex items-center gap-2 font-display text-2xl">
                <BarChart3 className="size-6 text-gold" aria-hidden="true" /> {t(s.analytics)}
              </h3>
              <p className="mt-2 text-sm text-muted">YouTube · {youtubeHandle}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4">
                {analytics.youtube.map((x) => (
                  <div key={x.label.en} className="rounded-2xl border border-line bg-white/[0.03] p-4">
                    <dd className="font-display text-3xl text-ink">{x.value}</dd>
                    <dt className="mt-1 text-sm text-muted">{t(x.label)}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="flex items-center gap-2 font-display text-2xl">
                <span className="[--icon-cutout:var(--color-night)]">
                  <BrandIcon platform="gumroad" className="size-5" />
                </span>
                {t(s.gumroadTitle)}
              </h3>
              <p className="mt-2 text-sm text-muted">{t(s.gumroadPeriod)}</p>
              <div className="mt-6 grid grid-cols-3 gap-2 text-center sm:gap-3">
                {[
                  { v: nf.format(g.products), l: ui.common.gumroadProducts },
                  { v: nf.format(g.sales), l: ui.common.gumroadSales },
                  { v: nf.format(g.views), l: ui.common.gumroadViews },
                ].map((x) => (
                  <div key={x.l.en} className="rounded-2xl border border-line bg-white/[0.03] px-1.5 py-3 sm:p-3">
                    <p className="font-display text-base text-ink sm:text-2xl">{x.v}</p>
                    <p className="mt-1 text-[11px] leading-tight text-muted sm:text-xs">{t(x.l)}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-sand">{t(s.trafficSources)}</p>
              <ul className="mt-3 space-y-3">
                {g.sources.map((src) => {
                  const name = typeof src.name === "string" ? src.name : t(src.name);
                  return (
                    <li key={name}>
                      <div className="flex justify-between text-sm">
                        <span>{name}</span>
                        <span className="font-mono text-beige">
                          {nf.format(src.views)} · {Math.round((src.views / g.views) * 100)}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-gradient-to-r from-caramel to-bronze" style={{ width: `${(src.views / maxSource) * 100}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <p className="text-xs text-muted/80 md:col-span-2">{t(s.analyticsNote)}</p>
          </div>
        </Reveal>

        <Reveal className="mt-8 grid grid-cols-2 gap-6 border-y border-line py-8 md:grid-cols-4">
          {creativeHighlights.map((h) => (
            <div key={h.label.en}>
              <p className="font-display text-3xl text-ink">{h.value}</p>
              <p className="mt-1 text-sm text-muted">{t(h.label)}</p>
            </div>
          ))}
        </Reveal>

        {/* Filters */}
        <Reveal className="mt-16 flex flex-col gap-6">
          <h3 className="font-display text-3xl">
            {t(s.selected)} <span className="ml-2 font-sans text-base tracking-[0.3em] text-gold" lang="ja" aria-hidden="true">作品集</span>
          </h3>
          <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:overflow-visible md:px-0">
            <div className="flex w-max gap-2 md:w-auto md:flex-wrap" role="group" aria-label={t(s.filter)}>
              {(["all", ...categories] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  aria-pressed={filter === c}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-all ${
                    filter === c ? "btn-primary text-white" : "border border-caramel/25 bg-white/[0.03] text-muted hover:border-caramel/60 hover:text-ink"
                  }`}
                >
                  <span className="relative z-10">{c === "all" ? t(s.all) : t(categoryLabels[c])}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <motion.ul layout className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((w) => (
              <motion.li key={w.title.en} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35 }}>
                <VideoCard work={w} index={creativeWorks.indexOf(w)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="panel mt-20 p-7 md:flex md:items-center md:justify-between md:gap-10 md:p-9">
          <div className="max-w-sm">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">{t(s.toolkit)}</p>
            <p className="mt-2 font-display text-2xl">{t(s.software)}</p>
          </div>
          <div className="mt-6 md:mt-0">
            <ul className="flex flex-wrap gap-2 md:justify-end">
              {creativeTools.map((tool) => (
                <li key={tool} className="rounded-full border border-caramel/30 bg-caramel/10 px-4 py-2 text-sm text-ink/90">
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted md:justify-end">
              {t(s.dream)}
              {dreamTools.map((tool) => (
                <span key={tool} className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-gold/60 bg-gold/10 px-4 py-2 font-bold text-gold">
                  ✦ {tool}
                </span>
              ))}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
