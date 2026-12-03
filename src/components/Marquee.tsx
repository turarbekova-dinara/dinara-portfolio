const words = [
  "Frontend",
  "アニメ",
  "React",
  "Anime edits",
  "マンガ",
  "TypeScript",
  "Alight Motion",
  "編集",
  "UI design",
  "Transitions",
  "コード",
  "Storytelling",
];

/** Endless scrolling ribbon between sections. Decorative. */
export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden py-6">
    <div className="relative -mx-4 -rotate-1 border-y border-violet/30 bg-gradient-to-r from-violet-deep/70 via-[#1e1b6b]/70 to-blue-deep/70 py-4 backdrop-blur" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8 px-4 font-display text-xl text-ink/90 md:text-2xl">
            {w}
            <span className="text-sakura">✦</span>
          </span>
        ))}
      </div>
    </div>
    </div>
  );
}
