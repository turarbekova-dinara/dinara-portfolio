import { useState } from "react";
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
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-sand">{t(f.label)}</dt>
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
                    <Languages className="size-5 text-gold" aria-hidden="true" /> {t(s.languages)}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {profile.languages.map((l) => (
                      <li key={l.name.en} className="flex items-center justify-between gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                        <span className="font-bold">{t(l.name)}</span>
                        <span className="rounded-full bg-caramel/15 px-2.5 py-1 text-xs text-beige ring-1 ring-caramel/30">{t(l.level)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
              <Reveal delay={0.06}>
                <article className="panel h-full p-6">
                  <h3 className="flex items-center gap-2 font-display text-xl">
                    <Rocket className="size-5 text-gold" aria-hidden="true" /> {t(s.future)}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {profile.futurePlans.map((p, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-caramel to-bronze" aria-hidden="true" />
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
  const [photoFailed, setPhotoFailed] = useState(false);
  if (hasLink(profile.photo) && !photoFailed) {
    return (
      <figure className="group relative mx-auto w-full max-w-[300px]">
        {/* warm glow behind the frame */}
        <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-caramel/50 via-umber/30 to-bronze/30 opacity-70 blur-2xl transition-opacity duration-700 group-hover:opacity-100" aria-hidden="true" />
        <div className="panel relative overflow-hidden p-2">
          <div className="relative overflow-hidden rounded-[1.4rem]">
            {/* Natural photo; only a soft dark fade at the bottom so the caption stays readable */}
            <img
              src={asset(profile.photo)}
              alt={profile.fullName}
              onError={() => setPhotoFailed(true)}
              className="aspect-square w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 shadow-[inset_0_0_80px_10px_rgb(11_9_7/0.55)]" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/95 via-night/40 to-transparent" aria-hidden="true" />
                        <span className="vertical-jp absolute right-3 top-4 font-display text-base text-white/85 drop-shadow-[0_0_12px_rgb(196_154_108/0.9)]" lang="ja" aria-hidden="true">
              ディナラ
            </span>
            <figcaption className="absolute inset-x-0 bottom-0 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-beige">Student · Creator</p>
              <p className="mt-1 font-display text-lg leading-tight text-white">{profile.fullName}</p>
              <p className="mt-0.5 text-xs text-muted">{t(profile.location)}</p>
            </figcaption>
          </div>
        </div>
      </figure>
    );
  }
  return (
    <div className="panel relative mx-auto flex aspect-square w-full max-w-[300px] flex-col justify-between overflow-hidden p-5" role="img" aria-label={profile.fullName}>
      <div className="absolute inset-0 bg-gradient-to-br from-umber/70 via-[#1e160f] to-espresso/70" />
      <div className="speed-lines absolute inset-[-60%] animate-spin-slow" />
      <div className="screentone absolute inset-0 opacity-30 [mask-image:linear-gradient(to_top,black,transparent)]" />
      <div className="relative flex items-start justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-beige">Student · Creator</p>
        <span className="vertical-jp font-display text-lg text-white/80" lang="ja">ディナラ</span>
      </div>
      <p className="relative font-display text-[5rem] leading-[0.8]">
        <span className="text-gradient">D</span>
        <span className="text-gold">t</span>
      </p>
      <div className="relative">
        <p className="font-display text-xl leading-tight text-white">{profile.fullName}</p>
        <p className="mt-1 text-sm text-muted">{t(profile.location)}</p>
      </div>
    </div>
  );
}
