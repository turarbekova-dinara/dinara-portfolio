import { BookHeart, Headphones, Heart, Palette, Sparkles, Tv } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { hobbies } from "../data/hobbies";
import { asset, externalLinkProps, hasLink } from "../lib/links";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";
import type { L } from "../i18n/types";

function ListCard({ icon: Icon, title, items, jp }: { icon: LucideIcon; title: L; items: string[]; jp: string }) {
  const { t } = useLang();
  if (items.length === 0) return null;
  return (
    <article className="panel panel-hover relative h-full overflow-hidden p-7">
      <span className="kanji-outline absolute -bottom-4 right-2 font-display text-[5rem] leading-none" aria-hidden="true" lang="ja">
        {jp}
      </span>
      <h3 className="relative flex items-center gap-2 font-display text-xl">
        <Icon className="size-5 text-gold" aria-hidden="true" /> {t(title)}
      </h3>
      <ul className="relative mt-5 flex flex-wrap gap-2">
        {items.map((x) => (
          <li key={x} className="rounded-full border border-caramel/30 bg-caramel/10 px-3.5 py-1.5 text-sm">
            {x}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Hobbies() {
  const { t } = useLang();
  const s = ui.sections.hobbies;
  const { music, anime, manhwa, books, drawing, other } = hobbies;

  return (
    <section id="hobbies" className="relative py-24 md:py-32" aria-labelledby="hobbies-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="hobbies-title" index="08" jp="趣味" eyebrow={s.eyebrow} heading={s.title} intro={s.intro} />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <article className="panel panel-hover relative h-full overflow-hidden p-7">
              <div className="absolute -right-10 -top-10 size-40 rounded-full bg-[#1db954]/20 blur-3xl" />
              <h3 className="relative flex items-center gap-2 font-display text-xl">
                <Headphones className="size-5 text-gold" aria-hidden="true" /> {t(music.title)}
              </h3>
              <p className="relative mt-4 leading-relaxed text-muted">{t(music.text)}</p>
              {/* animated equaliser */}
              <div className="relative mt-6 flex h-10 items-end gap-1" aria-hidden="true">
                {[0.6, 1, 0.4, 0.8, 0.5, 0.9, 0.3, 0.7].map((h, i) => (
                  <span
                    key={i}
                    className="w-2 origin-bottom rounded-full bg-gradient-to-t from-caramel to-gold"
                    style={{ height: `${h * 100}%`, animation: `float ${1 + (i % 3) * 0.4}s ease-in-out ${i * 0.1}s infinite` }}
                  />
                ))}
              </div>
              {hasLink(music.spotifyUrl) && (
                <a
                  href={music.spotifyUrl}
                  {...externalLinkProps}
                  className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-[#1db954] px-5 py-2.5 text-sm font-bold text-night transition-transform hover:-translate-y-0.5"
                >
                  {t(s.listen)}
                  <span className="sr-only">{t(ui.common.newTab)}</span>
                </a>
              )}
            </article>
          </Reveal>

          <Reveal delay={0.05}>
            <article className="panel panel-hover relative h-full overflow-hidden p-7">
              <h3 className="flex items-center gap-2 font-display text-xl">
                <Palette className="size-5 text-gold" aria-hidden="true" /> {t(drawing.title)}
              </h3>
              <p className="mt-4 leading-relaxed text-muted">{t(drawing.text)}</p>
              {drawing.images.length > 0 && (
                <ul className="mt-5 grid grid-cols-2 gap-2">
                  {drawing.images.map((src, i) => (
                    <li key={src}>
                      <img src={asset(src)} alt={`${t(s.drawingAlt)} ${i + 1}`} loading="lazy" className="aspect-square w-full rounded-xl object-cover ring-1 ring-caramel/30" />
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </Reveal>

          {[
            { icon: Tv, title: anime.title, items: anime.items, jp: "アニメ" },
            { icon: Sparkles, title: manhwa.title, items: manhwa.items, jp: "漫画" },
            { icon: Heart, title: other.title, items: other.items.map((x) => t(x)), jp: "好き" },
            { icon: BookHeart, title: books.title, items: books.items, jp: "本" },
          ]
            .filter((c) => c.items.length > 0)
            .map((c, i) => (
              <Reveal key={c.title.en} delay={0.05 * (i + 2)}>
                <ListCard {...c} />
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}
