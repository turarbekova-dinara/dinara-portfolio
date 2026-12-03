import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Button } from "../components/Button";
import { SocialIconRow } from "../components/SocialIconRow";
import { profile } from "../data/profile";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";
import { socials } from "../data/socials";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } };

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36" aria-labelledby="hero-title">
      {/* manga speed lines, slowly rotating */}
      <div className="speed-lines pointer-events-none absolute left-1/2 top-[45%] size-[160vmax] -translate-x-1/2 -translate-y-1/2 animate-spin-slow" aria-hidden="true" />
      <span
        className="kanji-outline pointer-events-none absolute -right-6 top-24 select-none font-display text-[clamp(10rem,28vw,24rem)] leading-none"
        aria-hidden="true"
      >
        創
      </span>

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative">
          {/* vertical katakana name */}
          <motion.span
            {...fade(0.5)}
            className="vertical-jp absolute -left-1 top-24 hidden font-display text-lg text-sakura/80 xl:-left-14 xl:block"
            aria-hidden="true"
          >
            ディナラ
          </motion.span>

          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-3 rounded-full border border-violet/30 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-violet-soft backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sakura opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-sakura" />
            </span>
            {t(profile.location)} · KBTU
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            id="hero-title"
            className="mt-8 font-display text-[clamp(2.1rem,9.6vw,6.5rem)] leading-[1.05] [overflow-wrap:anywhere] tracking-tight"
          >
            {t(ui.hero.hi)}
            <br />
            <span className="text-gradient drop-shadow-[0_0_40px_rgb(139_92_246/0.45)]">{t(ui.hero.name)}</span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="mt-8 text-lg font-bold text-white md:text-xl">
            {t(ui.hero.role)}
          </motion.p>

          <motion.p {...fade(0.28)} className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
            {t(ui.hero.tagline)}
          </motion.p>

          <motion.div {...fade(0.36)} className="mt-10 flex flex-wrap gap-3">
            <Button href="#projects">
              {t(ui.hero.explore)}
              <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Button>
            <Button href="#contact" variant="ghost">
              {t(ui.hero.connect)}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </motion.div>

          <motion.div {...fade(0.44)} className="mt-10">
            <SocialIconRow accounts={socials.filter((s) => s.showInHero)} />
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
        >
          <EditorVisual />
        </motion.div>
      </div>
    </section>
  );
}

/** Decorative "editing timeline" mixing code and video tracks — developer and creator in one picture. */
function EditorVisual() {
  const tracks = [
    { label: "CODE", clips: [{ l: 2, w: 30, t: "html" }, { l: 36, w: 22, t: "css" }, { l: 62, w: 34, t: "react.tsx" }] },
    { label: "EDIT", clips: [{ l: 8, w: 26, t: "anime_edit" }, { l: 38, w: 40, t: "transition_v3" }, { l: 82, w: 15, t: "fx" }] },
    { label: "TEXT", clips: [{ l: 0, w: 18, t: "title" }, { l: 22, w: 30, t: "kinetic_type" }, { l: 56, w: 24, t: "credits" }] },
  ];
  const clipStyle = [
    "bg-gradient-to-r from-blue to-blue-soft/80 text-night",
    "bg-gradient-to-r from-violet to-[#a855f7] text-white",
    "bg-white/15 text-ink",
  ];

  return (
    <div className="relative mx-auto max-w-md animate-float lg:max-w-none" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-violet/40 to-blue/30 blur-3xl" />
      <div className="panel relative p-5 shadow-[0_40px_100px_-30px_rgb(76_29_149/0.9)]">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-sakura" />
          <span className="size-2.5 rounded-full bg-violet" />
          <span className="size-2.5 rounded-full bg-blue" />
          <span className="ml-auto font-mono text-[10px] text-muted">portfolio.project</span>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-night/70 p-5">
          <pre className="font-mono text-[12px] leading-6 text-ink/85">
            <span className="text-muted">// 私について — who I am</span>
            {"\n"}
            <span className="text-[#c084fc]">const</span> dinara = {"{"}
            {"\n"}  student: <span className="text-sakura">"KBTU · IT"</span>,
            {"\n"}  focus: <span className="text-sakura">"frontend"</span>,
            {"\n"}  editingSince: <span className="text-blue-soft">2020</span>,
            {"\n"}  learning: <span className="text-blue-soft">true</span>,
            {"\n"}{"}"};
          </pre>
        </div>

        <div className="mt-4 rounded-2xl border border-line bg-night/50 p-4">
          <div className="mb-3 flex justify-between font-mono text-[9px] text-muted/70">
            <span>00:00</span><span>00:05</span><span>00:10</span><span>00:15</span><span>00:20</span>
          </div>
          <div className="relative space-y-2">
            {tracks.map((track, ti) => (
              <div key={track.label} className="flex items-center gap-3">
                <span className="w-9 font-mono text-[9px] text-muted">{track.label}</span>
                <div className="relative h-6 flex-1 rounded-md bg-white/[0.04]">
                  {track.clips.map((c) => (
                    <span
                      key={c.t}
                      className={`absolute bottom-0.5 top-0.5 truncate rounded-[5px] px-1.5 font-mono text-[9px] font-medium leading-5 ${clipStyle[ti]}`}
                      style={{ left: `${c.l}%`, width: `${c.w}%` }}
                    >
                      {c.t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div className="pointer-events-none absolute -bottom-1 -top-2 left-12 right-0">
              <div className="absolute bottom-0 top-0 w-px animate-playhead bg-sakura shadow-[0_0_10px_#f9a8d4]">
                <span className="absolute -left-[5px] -top-1 size-[11px] rotate-45 rounded-[2px] bg-sakura" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* manga speech bubble */}
      <div className="absolute -bottom-10 -left-3 md:-left-8">
        <div className="relative rounded-[22px] border-2 border-night bg-white px-5 py-3 text-night shadow-[6px_6px_0_rgb(139_92_246)]">
          <p className="font-display text-lg leading-none">コード × 編集</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-violet-deep">developer & creator</p>
          <span className="absolute -top-[11px] left-8 size-5 rotate-45 border-l-2 border-t-2 border-night bg-white" />
        </div>
      </div>
    </div>
  );
}
