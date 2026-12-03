import { Languages, Rocket } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { profile } from "../data/profile";
import { asset, hasLink } from "../lib/links";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";

export function About() {
  const { t } = useLang();
  const s = ui.sections.about;
  return (
    <section id="about" className="relative py-24 md:py-32" aria-labelledby="about-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="about-title" index="01" jp="私について" eyebrow={s.eyebrow} heading={s.title} />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <Portrait />
              <dl className="panel mt-6 grid grid-cols-2 overflow-hidden">
                {profile.quickFacts.map((f, i) => (
                  <div key={i} className={`p-4 ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line" : ""}`}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-soft">{t(f.label)}</dt>
                    <dd className="mt-1 font-display text-lg">{t(f.value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="space-y-6">
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={i === 0 ? "text-2xl font-bold leading-snug text-white md:text-[1.6rem]" : "text-lg leading-relaxed text-muted"}>{t(p)}</p>
              </Reveal>
            ))}

            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <Reveal>
                <article className="panel h-full p-6">
                  <h3 className="flex items-center gap-2 font-display text-xl">
                    <Languages className="size-5 text-sakura" aria-hidden="true" /> {t(s.languages)}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {profile.languages.map((l) => (
                      <li key={l.name.en} className="flex items-center justify-between gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                        <span className="font-bold">{t(l.name)}</span>
                        <span className="rounded-full bg-violet/15 px-2.5 py-1 text-xs text-violet-soft ring-1 ring-violet/30">{t(l.level)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
              <Reveal delay={0.06}>
                <article className="panel h-full p-6">
                  <h3 className="flex items-center gap-2 font-display text-xl">
                    <Rocket className="size-5 text-sakura" aria-hidden="true" /> {t(s.future)}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {profile.futurePlans.map((p, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet to-blue" aria-hidden="true" />
                        {t(p)}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Portrait() {
  const { t } = useLang();
  if (hasLink(profile.photo)) {
    return (
      <div className="panel overflow-hidden p-2">
        <img src={asset(profile.photo)} alt={profile.fullName} className="aspect-[4/5] w-full rounded-[1.4rem] object-cover" />
      </div>
    );
  }
  return (
    <div className="panel relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden p-7" role="img" aria-label={profile.fullName}>
      <div className="absolute inset-0 bg-gradient-to-br from-violet-deep/70 via-[#17124d] to-blue-deep/70" />
      <div className="speed-lines absolute inset-[-60%] animate-spin-slow" />
      <div className="screentone absolute inset-0 opacity-30 [mask-image:linear-gradient(to_top,black,transparent)]" />
      <div className="relative flex items-start justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-soft">Student · Creator</p>
        <span className="vertical-jp font-display text-2xl text-white/80" lang="ja">ディナラ</span>
      </div>
      <p className="relative font-display text-[7.5rem] leading-[0.8]">
        <span className="text-gradient">D</span>
        <span className="text-sakura">t</span>
      </p>
      <div className="relative">
        <p className="font-display text-xl leading-tight text-white">{profile.fullName}</p>
        <p className="mt-1 text-sm text-muted">{t(profile.location)}</p>
      </div>
    </div>
  );
}
