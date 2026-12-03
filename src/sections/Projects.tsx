import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";
import { ui } from "../i18n/ui";

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32" aria-labelledby="projects-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="projects-title" index="05" jp="作品" eyebrow={ui.sections.projects.eyebrow} heading={ui.sections.projects.title} intro={ui.sections.projects.intro} />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title.en} delay={(i % 2) * 0.08}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
