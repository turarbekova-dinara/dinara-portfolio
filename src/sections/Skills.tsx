import type { SkillStatus } from "../data/types";
import { Braces, Database, Layout, Wrench } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { skillGroups } from "../data/skills";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";

const icons = [Layout, Braces, Database, Wrench];
const jp = ["画面", "言語", "データ", "道具"];

const statusStyle: Record<SkillStatus, string> = {
  Practicing: "bg-gold shadow-[0_0_8px_#e3b778]",
  "Using in coursework": "bg-caramel shadow-[0_0_8px_#c49a6c]",
  Studying: "bg-bronze shadow-[0_0_8px_#9c6b45]",
};

export function Skills() {
  const { t } = useLang();
  const sec = ui.sections.skills;
  return (
    <section id="skills" className="relative py-24 md:py-32" aria-labelledby="skills-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="skills-title" index="04" jp="技術" eyebrow={sec.eyebrow} heading={sec.title} intro={sec.intro} />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={group.title.en} delay={i * 0.06}>
                <article className="panel panel-hover group relative h-full overflow-hidden p-7 md:p-8">
                  <span className="kanji-outline absolute -bottom-6 right-2 font-display text-[6rem] leading-none" aria-hidden="true" lang="ja">
                    {jp[i % jp.length]}
                  </span>
                  <div className="relative flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-xl [overflow-wrap:anywhere] sm:text-2xl">{t(group.title)}</h3>
                      <p className="mt-1 text-sm text-muted">{t(group.description)}</p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-caramel/15 text-beige ring-1 ring-caramel/30 transition-all duration-500 group-hover:bg-caramel group-hover:text-white group-hover:shadow-[0_0_24px_rgb(196_154_108/0.8)]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                  <ul className="relative mt-7 divide-y divide-line border-t border-line">
                    {group.skills.map((s) => (
                      <li key={s.name.en} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3.5">
                        <span className="font-bold">{t(s.name)}</span>
                        <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-muted">
                          <span className={`size-1.5 rounded-full ${statusStyle[s.status]}`} aria-hidden="true" />
                          {t(sec.status[s.status])}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
