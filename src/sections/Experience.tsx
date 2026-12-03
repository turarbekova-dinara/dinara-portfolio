import { Briefcase } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { experience } from "../data/experience";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";
import type { Lang } from "../i18n/types";

const locales: Record<Lang, string> = { kk: "kk-KZ", ru: "ru-RU", en: "en-GB" };

/** "2021-04" → "Apr 2021" / "сәу. 2021" / "апр. 2021" */
function formatMonth(ym: string, lang: Lang) {
  const [y, m] = ym.split("-").map(Number);
  try {
    return new Intl.DateTimeFormat(locales[lang], { month: "short", year: "numeric" }).format(new Date(y, m - 1, 1));
  } catch {
    return ym;
  }
}

export function Experience() {
  const { lang, t } = useLang();
  const s = ui.sections.experience;
  return (
    <section id="experience" className="relative py-24 md:py-32" aria-labelledby="exp-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="exp-title" index="03" jp="経験" eyebrow={s.eyebrow} heading={s.title} intro={s.intro} />

        <ol className="space-y-5">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.org.en} delay={i * 0.06}>
              <article className="panel panel-hover grid gap-6 p-7 md:grid-cols-[220px_1fr] md:p-9">
                <div>
                  <p className="font-mono text-sm text-sakura">
                    <time dateTime={job.start}>{formatMonth(job.start, lang)}</time> —{" "}
                    {job.end ? <time dateTime={job.end}>{formatMonth(job.end, lang)}</time> : t(s.present)}
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-sm text-blue-soft">
                    <Briefcase className="size-4" aria-hidden="true" /> {t(job.org)}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-2xl">{t(job.role)}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {job.points.map((p, j) => (
                      <li key={j} className="flex gap-3 leading-relaxed text-muted">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet to-blue" aria-hidden="true" />
                        {t(p)}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
