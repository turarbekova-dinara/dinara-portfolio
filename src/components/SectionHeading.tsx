import { Reveal } from "./Reveal";
import { useLang } from "../i18n/LanguageContext";
import type { Heading } from "../i18n/ui";
import type { L } from "../i18n/types";

interface Props {
  index: string;
  /** Japanese label, e.g. "作品" (decorative) */
  jp: string;
  eyebrow: L;
  heading: Heading;
  intro?: L;
  id?: string;
}

export function SectionHeading({ index, jp, eyebrow, heading, intro, id }: Props) {
  const { lang, t } = useLang();
  const [pre, hl, post] = heading[lang];
  return (
    <Reveal className="relative mb-12 max-w-3xl md:mb-16">
      <span
        className="kanji-outline pointer-events-none absolute -left-1 -top-16 select-none whitespace-nowrap font-display text-[clamp(4.5rem,12vw,8.5rem)] leading-none md:-top-24"
        aria-hidden="true"
        lang="ja"
      >
        {jp}
      </span>
      <p className="relative flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-violet-soft">
        <span className="rounded-md bg-violet/20 px-2 py-0.5 text-violet-soft ring-1 ring-violet/40">{index}</span>
        <span className="font-sans text-sm normal-case tracking-[0.3em] text-blue-soft" lang="ja" aria-hidden="true">
          {jp}
        </span>
        <span className="h-px w-8 bg-gradient-to-r from-violet to-transparent" />
        <span className="text-muted">{t(eyebrow)}</span>
      </p>
      <h2 id={id} className="relative mt-5 font-display text-[clamp(1.6rem,6.8vw,3.2rem)] leading-[1.18] [overflow-wrap:break-word]">
        {pre}
        <span className="text-gradient">{hl}</span>
        {post}
      </h2>
      {intro && <p className="relative mt-5 text-lg leading-relaxed text-muted">{t(intro)}</p>}
    </Reveal>
  );
}
