import type { SocialAccount } from "./types";

/**
 * ─────────────────────────────────────────────
 *  SOCIAL MEDIA LINKS - the ONE place to edit them.
 *  url "" = shown as "coming soon" (never a broken link).
 * ─────────────────────────────────────────────
 */

export const socials: SocialAccount[] = [
  {
    platform: "youtube",
    label: "YouTube",
    handle: "@kirs1ein",
    url: "https://www.youtube.com/@kirs1ein",
    audience: "42.7K",
    audienceLabel: { kk: "жазылушы", ru: "подписчиков", en: "subscribers" },
    extra: { kk: "6.2M қаралым", ru: "6.2M просмотров", en: "6.2M views" },
    blurb: {
      kk: "Alight Motion сабақтары, transition пактар және аниме эдиттер.",
      ru: "Уроки по Alight Motion, наборы переходов и аниме-эдиты.",
      en: "Alight Motion tutorials, transition packs and anime edits.",
    },
    showInHero: true,
  },
  {
    platform: "tiktok",
    label: "TikTok",
    handle: "@_datteba_ne",
    url: "https://www.tiktok.com/@_datteba_ne",
    audience: "51.6K",
    audienceLabel: { kk: "жазылушы", ru: "подписчиков", en: "followers" },
    extra: { kk: "1.6M лайк", ru: "1.6M лайков", en: "1.6M likes" },
    blurb: {
      kk: "Қысқа аниме эдиттер, transition-дар және жылдам эксперименттер.",
      ru: "Короткие аниме-эдиты, переходы и быстрые эксперименты.",
      en: "Short-form anime edits, transitions and quick experiments.",
    },
    showInHero: true,
  },
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@kirs1ein",
    url: "https://www.instagram.com/kirs1ein/",
    audience: "12.5K",
    audienceLabel: { kk: "жазылушы", ru: "подписчиков", en: "followers" },
    blurb: {
      kk: "Манга мен манхва рилстері, эдиттер және шағын сабақтар.",
      ru: "Рилсы по манге и манхве, эдиты и мини-уроки.",
      en: "Manga and manhwa reels, edits and mini tutorials.",
    },
    showInHero: true,
  },
  {
    platform: "telegram",
    label: "Telegram",
    handle: "@kirs1ein",
    url: "https://t.me/kirs1ein",
    audience: "",
    audienceLabel: { kk: "", ru: "", en: "" },
    blurb: {
      kk: "Арнам - жаңалықтар, пресеттер және жаңа пактар.",
      ru: "Мой канал - новости, пресеты и новые наборы.",
      en: "My channel - updates, presets and new packs.",
    },
    showInHero: false,
  },
  {
    platform: "gumroad",
    label: "Gumroad",
    handle: "kirs1ein.gumroad.com",
    url: "https://kirs1ein.gumroad.com",
    audience: "19",
    audienceLabel: { kk: "цифрлық өнім", ru: "цифровых продуктов", en: "digital products" },
    blurb: {
      kk: "Alight Motion transition пактары мен пресеттерінің дүкені.",
      ru: "Магазин наборов переходов и пресетов для Alight Motion.",
      en: "My store of Alight Motion transition packs and presets.",
    },
    showInHero: false,
  },
  {
    platform: "github",
    label: "GitHub",
    handle: "turarbekova-dinara",
    url: "https://github.com/turarbekova-dinara",
    audience: "",
    audienceLabel: { kk: "", ru: "", en: "" },
    blurb: {
      kk: "Университеттік зертханалар, командалық жобалар және эксперименттер.",
      ru: "Университетские лабораторные, командные проекты и эксперименты.",
      en: "University labs, team projects and experiments.",
    },
    showInHero: true,
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    handle: "Dinara Turarbekova",
    url: "https://www.linkedin.com/in/dinara-turarbekova-173a42426/",
    audience: "",
    audienceLabel: { kk: "", ru: "", en: "" },
    blurb: {
      kk: "Білім, курстар және кәсіби жаңалықтар.",
      ru: "Образование, курсы и профессиональные новости.",
      en: "Education, courses and professional updates.",
    },
    showInHero: true,
  },
];

export const getSocial = (platform: SocialAccount["platform"]) => socials.find((s) => s.platform === platform);

/** Video platforms with audience numbers (creator stats). */
export const creatorAccounts = socials.filter((s) => ["youtube", "tiktok", "instagram"].includes(s.platform));
