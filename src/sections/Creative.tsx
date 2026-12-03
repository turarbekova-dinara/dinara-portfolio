import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { VideoCard } from "../components/VideoCard";
import { BrandIcon } from "../components/BrandIcon";
import { creativeHighlights, creativeWorks } from "../data/creative";
import { creativeTools } from "../data/skills";
import { creatorAccounts } from "../data/socials";
import { externalLinkProps, hasLink } from "../lib/links";

export function Creative() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(creativeWorks.map((w) => w.category)))], []);
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? creativeWorks : creativeWorks.filter((w) => w.category === filter);

  return (
    <section id="creative" className="relative py-24 md:py-32" aria-labelledby="creative-title">
      {/* stronger glow behind the studio section */}
      <div className="pointer-events-none absolute inset-x-0 top-40 mx-auto h-[600px] max-w-5xl rounded-full bg-violet/20 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="creative-title"
          index="05"
          jp="編集"
          eyebrow="Creative portfolio"
          title={
            <>
              The <span className="text-gradient">studio</span> side.
            </>
          }
          intro="I've been editing videos since 2020 — anime and manga edits, Alight Motion tutorials, transition packs for other editors, and product videos for Kaspi. It's where I learned rhythm, timing and attention to detail."
        />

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
                    {a.audienceLabel}
                    {a.extra && <span className="text-sakura"> · {a.extra}</span>}
                  </p>
                </>
              );
              return hasLink(a.url) ? (
                <a
                  key={a.platform}
                  href={a.url}
                  {...externalLinkProps}
                  aria-label={`${a.label} ${a.handle}, ${a.audience} ${a.audienceLabel} (opens in a new tab)`}
                  className="panel panel-hover block p-7"
                >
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

        <Reveal className="mt-8 grid grid-cols-2 gap-6 border-y border-line py-8 md:grid-cols-4">
          {creativeHighlights.map((h) => (
            <div key={h.label}>
              <p className="font-display text-3xl text-white">{h.value}</p>
              <p className="mt-1 text-sm text-muted">{h.label}</p>
            </div>
          ))}
        </Reveal>

        {/* Filters */}
        <Reveal className="mt-16 flex flex-col gap-6">
          <h3 className="font-display text-3xl">
            Selected work <span className="ml-2 font-sans text-base tracking-[0.3em] text-sakura">作品集</span>
          </h3>
          <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:overflow-visible md:px-0">
            <div className="flex w-max gap-2 md:w-auto md:flex-wrap" role="group" aria-label="Filter work by category">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  aria-pressed={filter === c}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-all ${
                    filter === c
                      ? "btn-primary text-white"
                      : "border border-violet/25 bg-white/[0.03] text-muted hover:border-violet/60 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{c}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <motion.ul layout className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((w) => (
              <motion.li
                key={w.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
              >
                <VideoCard work={w} index={creativeWorks.indexOf(w)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="panel mt-20 p-7 md:flex md:items-center md:justify-between md:gap-10 md:p-9">
          <div className="max-w-sm">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sakura">Toolkit · 道具</p>
            <p className="mt-2 font-display text-2xl">Editing software I work with</p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2 md:mt-0 md:justify-end">
            {creativeTools.map((t) => (
              <li key={t} className="rounded-full border border-violet/30 bg-violet/10 px-4 py-2 text-sm text-ink/90">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
