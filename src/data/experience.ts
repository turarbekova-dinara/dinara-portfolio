import type { ExperienceItem } from "./types";

/**
 * ─────────────────────────────────────────────
 *  WORK EXPERIENCE (newest first)
 *  start / end: "YYYY-MM". end "" = present.
 * ─────────────────────────────────────────────
 */

export const experience: ExperienceItem[] = [
  {
    role: { kk: "Контент авторы және видео монтажер", ru: "Автор контента и видеомонтажёр", en: "Content creator & video editor" },
    org: { kk: "Kirstein · фриланс", ru: "Kirstein · фриланс", en: "Kirstein · self-employed" },
    start: "2021-04",
    end: "",
    points: [
      {
        kk: "YouTube, TikTok және Instagram-да аниме/манга эдиттері мен Alight Motion сабақтарын жасаймын — жалпы аудитория 100K-нан асады.",
        ru: "Создаю аниме- и манга-эдиты и уроки по Alight Motion для YouTube, TikTok и Instagram — общая аудитория более 100K.",
        en: "Create anime/manga edits and Alight Motion tutorials for YouTube, TikTok and Instagram — a combined audience of 100K+.",
      },
      {
        kk: "Funimate қолданбасымен ~3 ай ақылы демеушілік серіктестік.",
        ru: "Платное спонсорское сотрудничество с приложением Funimate (~3 месяца).",
        en: "Paid sponsorship with the Funimate app (~3 months).",
      },
      {
        kk: "Kaspi.kz үшін тапсырыс бойынша өнім видеоларын монтаждадым.",
        ru: "Монтировала продуктовые видео на заказ для Kaspi.kz.",
        en: "Edited commissioned product videos for Kaspi.kz.",
      },
      {
        kk: "Gumroad-та 19 цифрлық өнімі бар дүкен (transition пактар, пресеттер) ашып, жүргіземін.",
        ru: "Открыла и веду магазин на Gumroad с 19 цифровыми продуктами (наборы переходов, пресеты).",
        en: "Opened and run a Gumroad store with 19 digital products (transition packs, presets).",
      },
    ],
  },
  {
    role: { kk: "Ментор", ru: "Ментор", en: "Mentor" },
    org: { kk: "JUZ40 ONLINE", ru: "JUZ40 ONLINE", en: "JUZ40 ONLINE" },
    start: "2025-09",
    end: "2026-02",
    // ← TODO: add 1–2 points about what you actually did there
    points: [
      {
        kk: "JUZ40 ONLINE білім беру платформасында оқушыларға куратор және ментор болдым.",
        ru: "Куратор и ментор учеников на образовательной платформе JUZ40 ONLINE.",
        en: "Curator and mentor for students on the JUZ40 ONLINE learning platform.",
      },
    ],
  },
];
