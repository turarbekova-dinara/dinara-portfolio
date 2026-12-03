import { Award, BookOpen, CheckCircle2, CircleDot, GraduationCap, School, Sparkles, Users } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { achievements, courses, extracurricular, highSchool, subjects, university } from "../data/education";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";

export function Education() {
  const { t } = useLang();
  const s = ui.sections.education;
  const done = subjects.filter((x) => x.status === "completed");
  const now = subjects.filter((x) => x.status === "current");

  return (
    <section id="education" className="relative py-24 md:py-32" aria-labelledby="edu-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="edu-title" index="02" jp="学び" eyebrow={s.eyebrow} heading={s.title} intro={s.intro} />

        <div className="grid gap-5 md:grid-cols-6">
          {/* KBTU */}
          <Reveal className="md:col-span-4">
            <article className="panel relative h-full overflow-hidden p-8 md:p-10">
              <div className="absolute -bottom-24 -right-16 size-72 rounded-full bg-violet/40 blur-3xl" />
              <span className="kanji-outline absolute -right-2 -top-4 font-display text-[9rem] leading-none" aria-hidden="true" lang="ja">
                大学
              </span>
              <GraduationCap className="relative size-7 text-violet-soft" aria-hidden="true" />
              <p className="relative mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-blue-soft">
                {t(s.university)} · {t(university.city)}
              </p>
              <h3 className="relative mt-2 font-display text-[clamp(3rem,7vw,5rem)] leading-none text-gradient">{university.short}</h3>
              <p className="relative mt-3 text-lg text-ink/85">{t(university.name)}</p>
              <p className="relative mt-4 text-sm text-muted">
                {t(s.major)}: <span className="font-bold text-white">{t(university.major)}</span>
              </p>
              <ul className="relative mt-6 flex flex-wrap gap-2">
                {[university.year, university.funding].map((x) => (
                  <li key={x.en} className="rounded-full border border-violet/30 bg-violet/10 px-3.5 py-1.5 text-sm text-ink/90">
                    {t(x)}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* High school */}
          <Reveal className="md:col-span-2" delay={0.08}>
            <article className="panel flex h-full flex-col p-8">
              <School className="size-6 text-sakura" aria-hidden="true" />
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-blue-soft">{t(s.school)}</p>
              {t(highSchool.name) && <h3 className="mt-1 font-display text-xl leading-snug">{t(highSchool.name)}</h3>}
              <p className="mt-3 leading-relaxed text-muted">{t(highSchool.detail)}</p>
            </article>
          </Reveal>

          {achievements.map((a, i) => (
            <Reveal key={a.title.en} className="md:col-span-3" delay={0.05 * i}>
              <article className="panel panel-hover h-full p-8">
                {i === 0 ? <Award className="size-6 text-sakura" aria-hidden="true" /> : <Sparkles className="size-6 text-sakura" aria-hidden="true" />}
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-blue-soft">{t(a.subtitle)}</p>
                <h3 className="mt-1 font-display text-2xl">{t(a.title)}</h3>
                <p className="mt-3 leading-relaxed text-muted">{t(a.detail)}</p>
              </article>
            </Reveal>
          ))}

          {/* Learning portfolio */}
          <Reveal className="md:col-span-6">
            <article className="panel p-8 md:p-10">
              <h3 className="flex items-center gap-3 font-display text-2xl">
                <BookOpen className="size-6 text-violet-soft" aria-hidden="true" />
                {t(s.learning)}
              </h3>
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                {[
                  { label: s.completed, list: done, Icon: CheckCircle2, color: "text-sakura" },
                  { label: s.current, list: now, Icon: CircleDot, color: "text-blue-soft" },
                ].map(({ label, list, Icon, color }) => (
                  <div key={label.en}>
                    <p className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] ${color}`}>
                      <Icon className="size-4" aria-hidden="true" /> {t(label)}
                    </p>
                    <ul className="mt-4 divide-y divide-line border-t border-line">
                      {list.map((x) => (
                        <li key={x.name.en} className="py-3.5">
                          <p className="font-bold">{t(x.name)}</p>
                          <p className="mt-0.5 text-sm text-muted">{t(x.note)}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          {courses.map((c) => (
            <Reveal key={c.title.en} className="md:col-span-2" delay={0.05}>
              <article className="panel panel-hover relative h-full overflow-hidden p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-violet/25 to-blue/20" />
                <div className="relative flex items-center justify-between">
                  <BookOpen className="size-6 text-violet-soft" aria-hidden="true" />
                  <span className="rounded-full bg-sakura px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-night">{t(s.current)}</span>
                </div>
                <p className="relative mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-blue-soft">{t(c.subtitle)}</p>
                <h3 className="relative mt-1 font-display text-2xl">{t(c.title)}</h3>
                <p className="relative mt-3 leading-relaxed text-ink/75">{t(c.detail)}</p>
              </article>
            </Reveal>
          ))}

          {/* Extracurricular */}
          <Reveal className="md:col-span-4" delay={0.1}>
            <article className="panel h-full p-8">
              <h3 className="flex items-center gap-3 font-display text-2xl">
                <Users className="size-6 text-violet-soft" aria-hidden="true" />
                {t(s.extracurricular)}
              </h3>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                {extracurricular.map((x) => (
                  <li key={x.title.en}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-blue-soft">{t(x.subtitle)}</p>
                    <p className="mt-1 font-bold">{t(x.title)}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{t(x.detail)}</p>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
