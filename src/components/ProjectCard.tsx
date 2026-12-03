import type { ReactNode } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import { BrandIcon } from "./BrandIcon";
import { asset, externalLinkProps, hasLink } from "../lib/links";
import type { Project } from "../data/types";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";

interface Props {
  project: Project;
  index: number;
}

function LinkButton({ href, label, icon }: { href: string; label: string; icon: ReactNode }) {
  const { t } = useLang();
  if (hasLink(href)) {
    return (
      <a
        href={href}
        {...externalLinkProps}
        className="inline-flex items-center gap-1.5 rounded-full border border-violet/40 bg-violet/10 px-3.5 py-1.5 text-xs font-bold text-ink transition-all [--icon-cutout:var(--color-night)] hover:border-violet hover:bg-violet/30 hover:shadow-[0_0_20px_-4px_rgb(139_92_246/0.8)]"
      >
        {icon}
        {label}
        <span className="sr-only">{t(ui.common.newTab)}</span>
      </a>
    );
  }
  return (
    <span
      className="inline-flex cursor-default items-center gap-1.5 rounded-full border border-dashed border-white/15 px-3.5 py-1.5 text-xs text-muted/60"
      aria-disabled="true"
      title={`${label} — ${t(ui.common.linkComingSoon)}`}
    >
      {icon}
      {label} · {t(ui.common.soon)}
    </span>
  );
}

export function ProjectCard({ project, index }: Props) {
  const { t } = useLang();
  return (
    <article className="panel panel-hover group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line">
        {hasLink(project.image) ? (
          <img
            src={asset(project.image)}
            alt={`${t(ui.sections.projects.preview)}: ${t(project.title)}`}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <GeneratedCover index={index} />
        )}
        {project.isPlaceholder && (
          <span className="absolute left-4 top-4 rounded-full bg-sakura/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-night">
            {t(ui.common.sample)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-blue-soft">{t(project.category)}</p>
        <h3 className="mt-2 font-display text-2xl leading-tight">{t(project.title)}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{t(project.description)}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t(ui.sections.projects.tech)}>
          {project.technologies.map((t) => (
            <li key={t} className="rounded-md bg-blue/15 px-2 py-1 font-mono text-[11px] text-blue-soft ring-1 ring-blue/25">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          <LinkButton href={project.githubUrl} label={t(ui.sections.projects.github)} icon={<BrandIcon platform="github" className="size-3.5" />} />
          <LinkButton href={project.demoUrl} label={t(ui.sections.projects.demo)} icon={<ArrowUpRight className="size-3.5" />} />
        </div>
      </div>
    </article>
  );
}

/** Manga-panel style artwork when a project has no screenshot yet. */
function GeneratedCover({ index }: { index: number }) {
  const lines = [72, 48, 86, 34, 60];
  const kanji = ["壱", "弐", "参", "肆", "伍", "陸"][index % 6];
  return (
    <div
      className="relative flex size-full items-center justify-center bg-gradient-to-br from-violet-deep/60 via-[#16124a] to-blue-deep/60"
      aria-hidden="true"
    >
      <div className="speed-lines absolute inset-[-50%] animate-spin-slow opacity-80" />
      <div className="screentone absolute inset-0 opacity-30 [mask-image:linear-gradient(to_left,black,transparent)]" />
      <span className="kanji-outline absolute -left-2 bottom-0 font-display text-[8rem] leading-none">{kanji}</span>
      <div className="relative w-[62%] rounded-xl border border-violet/40 bg-night/80 p-4 shadow-[0_10px_40px_-10px_rgb(124_58_237/0.7)] transition-transform duration-700 group-hover:-rotate-2 group-hover:scale-105">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-sakura" />
          <span className="size-2 rounded-full bg-violet" />
          <span className="size-2 rounded-full bg-blue" />
          <Code2 className="ml-auto size-3.5 text-muted" />
        </div>
        <div className="space-y-2">
          {lines.map((w, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full ${i % 3 === index % 3 ? "bg-violet" : i % 2 ? "bg-blue/60" : "bg-white/15"}`}
              style={{ width: `${(w + index * 9) % 90 || 40}%`, marginLeft: i % 2 ? 12 : 0 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
