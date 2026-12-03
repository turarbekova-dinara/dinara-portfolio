import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32" aria-labelledby="projects-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="projects-title"
          index="04"
          jp="作品"
          eyebrow="Projects"
          title={
            <>
              Things I'm <span className="text-gradient">building</span>.
            </>
          }
          intro="University team work, personal projects and coursework. This collection grows as I do."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
