import { Play, Plus, ShoppingBag } from "lucide-react";
import { BrandIcon } from "./BrandIcon";
import { asset, externalLinkProps, getYouTubeId, hasLink } from "../lib/links";
import type { CreativeWork } from "../data/types";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";
import { categoryLabels } from "../data/creative";

const platformName: Record<Exclude<CreativeWork["platform"], "other">, string> = {
  youtube: "YouTube",
  tiktok: "TikTok",
  instagram: "Instagram",
};

function thumbnailFor(work: CreativeWork): string | null {
  if (hasLink(work.thumbnail)) return asset(work.thumbnail);
  if (work.platform === "youtube" && hasLink(work.url)) {
    const id = getYouTubeId(work.url);
    if (id) return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  }
  return null;
}

const frames = [
  "from-umber via-night-2 to-night",
  "from-espresso via-night-2 to-night",
  "from-bronze/40 via-night-2 to-night",
];
const jpWords = ["編集", "動画", "アニメ", "マンガ", "創作", "物語", "商品"];

export function VideoCard({ work, index }: { work: CreativeWork; index: number }) {
  const { t } = useLang();
  const c = ui.sections.creative;
  const thumb = thumbnailFor(work);
  const linked = hasLink(work.url);
  const isStore = work.category === "store";

  const inner = (
    <>
      <div className="panel relative aspect-[4/3] overflow-hidden sm:aspect-[4/5]">
        {thumb ? (
          <img src={thumb} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className={`relative size-full bg-gradient-to-br ${frames[index % frames.length]}`} aria-hidden="true">
            <div className="speed-lines absolute inset-[-40%] opacity-70 transition-transform duration-[2s] group-hover:rotate-12" />
            <div className="screentone absolute inset-0 opacity-25" />
            <span className="vertical-jp absolute right-5 top-14 font-display text-3xl text-ink/15">
              {jpWords[index % jpWords.length]}
            </span>
            <div className="absolute -left-10 top-1/3 size-40 rounded-full bg-caramel/30 blur-3xl" />
          </div>
        )}

        <div className="film-edge absolute inset-x-0 top-0 h-3 opacity-60" />
        <div className="film-edge absolute inset-x-0 bottom-0 h-3 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />

        <div className="absolute left-4 top-5 flex items-center gap-2 rounded-full bg-night/70 px-2.5 py-1 text-[11px] text-ink ring-1 ring-caramel/30 backdrop-blur">
          {work.platform !== "other" ? (
            <BrandIcon platform={work.platform} className="size-3" />
          ) : isStore ? (
            <BrandIcon platform="gumroad" className="size-3" />
          ) : (
            <Play className="size-3" />
          )}
          {isStore ? "Gumroad" : work.platform === "other" ? t(ui.common.otherLink) : platformName[work.platform]}
        </div>
        {work.views && (
          <span className="absolute right-4 top-5 rounded-full bg-gold/90 px-2.5 py-1 font-mono text-[10px] font-bold text-night">
            {t(work.views)}
          </span>
        )}

        <div className="absolute inset-0 grid place-items-center">
          <span
            className={`grid size-16 place-items-center rounded-full transition-all duration-500 ${
              linked
                ? "bg-white/10 text-ink ring-1 ring-white/30 backdrop-blur group-hover:scale-110 group-hover:bg-caramel group-hover:text-white group-hover:shadow-[0_0_40px_rgb(196_154_108/0.9)] group-hover:ring-beige"
                : "border border-dashed border-white/30 text-ink/50"
            }`}
          >
            {!linked ? <Plus className="size-5" /> : isStore ? <ShoppingBag className="size-5" /> : <Play className="size-5 translate-x-px fill-current" />}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5">
          {work.isPlaceholder && (
            <span className="mb-2 inline-block rounded-full bg-gold px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-night">
              {t(ui.common.sample)}
            </span>
          )}
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sand">{t(categoryLabels[work.category])}</p>
          <h3 className="mt-1 font-display text-xl leading-tight text-ink">{t(work.title)}</h3>
        </div>
      </div>
      <p className="mt-3 flex items-center justify-between gap-3 px-1 text-sm text-muted">
        <span>{t(work.note)}</span>
        <span className="shrink-0 text-xs text-beige">{linked ? t(isStore ? c.store : c.watch) : t(c.addLink)}</span>
      </p>
    </>
  );

  if (linked) {
    return (
      <a
        href={work.url}
        {...externalLinkProps}
        className="group block"
        aria-label={`${t(work.title)} - ${isStore ? "Gumroad" : work.platform === "other" ? t(ui.common.otherLink) : platformName[work.platform]} ${t(ui.common.newTab)}`}
      >
        {inner}
      </a>
    );
  }
  return <div className="group block cursor-default">{inner}</div>;
}
