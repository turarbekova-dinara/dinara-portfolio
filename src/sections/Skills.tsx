import { Braces, Database, Layout, Wrench } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { skillGroups } from "../data/skills";

const icons = [Layout, Braces, Database, Wrench];
const jp = ["画面", "言語", "データ", "道具"];

const statusStyle: Record<string, string> = {
  Practicing: "bg-sakura shadow-[0_0_8px_#f9a8d4]",
  "Using in coursework": "bg-violet shadow-[0_0_8px_#8b5cf6]",
  Studying: "bg-blue shadow-[0_0_8px_#3b82f6]",
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32" aria-labelledby="skills-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="skills-title"
          index="03"
          jp="技術"
          eyebrow="Technical skills"
          title={
            <>
              What I'm <span className="text-gradient">learning</span> & building with.
            </>
          }
          intro="These are the technologies I've studied or am actively learning through university and my frontend program — I'm growing in each of them, one project at a time."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={group.title} delay={i * 0.06}>
                <article className="panel panel-hover group relative h-full overflow-hidden p-7 md:p-8">
                  <span className="kanji-outline absolute -bottom-6 right-2 font-display text-[6rem] leading-none" aria-hidden="true">
                    {jp[i % jp.length]}
                  </span>
                  <div className="relative flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-2xl">{group.title}</h3>
                      <p className="mt-1 text-sm text-muted">{group.description}</p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-violet/15 text-violet-soft ring-1 ring-violet/30 transition-all duration-500 group-hover:bg-violet group-hover:text-white group-hover:shadow-[0_0_24px_rgb(139_92_246/0.8)]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                  <ul className="relative mt-7 divide-y divide-line border-t border-line">
                    {group.skills.map((s) => (
                      <li key={s.name} className="flex items-center justify-between gap-4 py-3.5">
                        <span className="font-bold">{s.name}</span>
                        <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-muted">
                          <span className={`size-1.5 rounded-full ${statusStyle[s.status]}`} aria-hidden="true" />
                          {s.status}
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
