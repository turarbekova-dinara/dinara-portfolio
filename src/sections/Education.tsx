import { Award, BookOpen, GraduationCap, Sparkles } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { achievements, courses, university, unt } from "../data/education";

export function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32" aria-labelledby="edu-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="edu-title"
          index="02"
          jp="学び"
          eyebrow="Education & achievements"
          title={
            <>
              Built on a <span className="text-gradient">strong</span> foundation.
            </>
          }
          intro="Mathematics and informatics have always been my strongest subjects — and they led me to IT."
        />

        <div className="grid gap-5 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <article className="panel relative h-full overflow-hidden p-8 md:p-10">
              <div className="absolute -bottom-24 -right-16 size-72 rounded-full bg-violet/40 blur-3xl" />
              <span className="kanji-outline absolute -right-2 -top-4 font-display text-[9rem] leading-none" aria-hidden="true">
                大学
              </span>
              <GraduationCap className="relative size-7 text-violet-soft" aria-hidden="true" />
              <p className="relative mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-blue-soft">{university.city}</p>
              <h3 className="relative mt-2 font-display text-[clamp(3rem,7vw,5rem)] leading-none text-gradient">{university.short}</h3>
              <p className="relative mt-3 text-lg text-ink/85">{university.name}</p>
              <ul className="relative mt-8 flex flex-wrap gap-2">
                {[university.year, university.program, university.funding].map((t) => (
                  <li key={t} className="rounded-full border border-violet/30 bg-violet/10 px-3.5 py-1.5 text-sm text-ink/90">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.08}>
            <article className="panel flex h-full flex-col p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-blue-soft">UNT result</p>
              <p className="mt-4 font-display text-6xl leading-none">
                {unt.total.score}
                <span className="text-2xl text-muted">/{unt.total.max}</span>
              </p>
              <div className="mt-auto space-y-4 pt-8">
                {unt.subjects.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span>{s.name}</span>
                      <span className="font-mono text-violet-soft">
                        {s.score}/{s.max}
                      </span>
                    </div>
                    {/* Bar shows the real score ratio */}
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet to-blue shadow-[0_0_12px_rgb(139_92_246/0.8)]"
                        style={{ width: `${(s.score / s.max) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          {achievements.map((a, i) => (
            <Reveal key={a.title} className="md:col-span-2" delay={0.05 * i}>
              <article className="panel panel-hover h-full p-8">
                {i === 0 ? <Award className="size-6 text-sakura" aria-hidden="true" /> : <Sparkles className="size-6 text-sakura" aria-hidden="true" />}
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-blue-soft">{a.subtitle}</p>
                <h3 className="mt-1 font-display text-2xl">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{a.detail}</p>
              </article>
            </Reveal>
          ))}

          {courses.map((c) => (
            <Reveal key={c.title} className="md:col-span-2" delay={0.1}>
              <article className="panel panel-hover relative h-full overflow-hidden p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-violet/25 to-blue/20" />
                <div className="relative flex items-center justify-between">
                  <BookOpen className="size-6 text-violet-soft" aria-hidden="true" />
                  <span className="rounded-full bg-sakura px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-night">
                    In progress
                  </span>
                </div>
                <p className="relative mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-blue-soft">{c.subtitle}</p>
                <h3 className="relative mt-1 font-display text-2xl">{c.title}</h3>
                <p className="relative mt-3 leading-relaxed text-ink/75">{c.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
