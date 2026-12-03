import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { profile } from "../data/profile";
import { asset, hasLink } from "../lib/links";

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32" aria-labelledby="about-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="about-title"
          index="01"
          jp="私について"
          eyebrow="About me"
          title={
            <>
              Where code meets <span className="text-gradient">creativity</span>.
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <Portrait />
              <dl className="panel mt-6 grid grid-cols-2 overflow-hidden">
                {profile.quickFacts.map((f, i) => (
                  <div key={f.label} className={`p-4 ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line" : ""}`}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-blue-soft">{f.label}</dt>
                    <dd className="mt-1 font-display text-lg">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="space-y-6">
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={i === 0 ? "text-2xl font-bold leading-snug text-white md:text-[1.7rem]" : "text-lg leading-relaxed text-muted"}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Portrait() {
  if (hasLink(profile.photo)) {
    return (
      <div className="panel overflow-hidden p-2">
        <img src={asset(profile.photo)} alt={`Portrait of ${profile.fullName}`} className="aspect-[4/5] w-full rounded-[1.4rem] object-cover" />
      </div>
    );
  }
  // Manga-cover style monogram until a photo is added in src/data/profile.ts
  return (
    <div className="panel relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden p-7" role="img" aria-label={`${profile.fullName} monogram`}>
      <div className="absolute inset-0 bg-gradient-to-br from-violet-deep/70 via-[#17124d] to-blue-deep/70" />
      <div className="speed-lines absolute inset-[-60%] animate-spin-slow" />
      <div className="screentone absolute inset-0 opacity-30 [mask-image:linear-gradient(to_top,black,transparent)]" />
      <div className="relative flex items-start justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-soft">Student · Creator</p>
        <span className="vertical-jp font-display text-2xl text-white/80">ディナラ</span>
      </div>
      <p className="relative font-display text-[7.5rem] leading-[0.8]">
        <span className="text-gradient">D</span>
        <span className="text-sakura">t</span>
      </p>
      <div className="relative">
        <p className="font-display text-xl leading-tight text-white">{profile.fullName}</p>
        <p className="mt-1 text-sm text-muted">Vol. 03 — {profile.location}</p>
      </div>
    </div>
  );
}
