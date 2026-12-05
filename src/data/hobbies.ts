import type { L } from "../i18n/types";

/**
 * ─────────────────────────────────────────────
 *  HOBBIES - "Beyond code"
 *
 *  • spotifyUrl: your playlist link (Spotify → Share → Copy link).
 *  • favourites: just the TITLES (no character images - copyright).
 *  • drawings: put YOUR OWN drawings in /public/images/drawings/
 *    and list them here, e.g. "images/drawings/1.jpg".
 * ─────────────────────────────────────────────
 */

export const hobbies = {
  music: {
    title: { kk: "Музыка", ru: "Музыка", en: "Music" } as L,
    text: {
      kk: "Музыка тыңдағанды жақсы көремін - ол монтаждың да, кодтың да ырғағын береді.",
      ru: "Люблю слушать музыку - она задаёт ритм и монтажу, и коду.",
      en: "I love listening to music - it sets the rhythm for both editing and coding.",
    } as L,
    spotifyUrl: "", // optional: add a playlist link here later
  },

  anime: {
    title: { kk: "Сүйікті аниме", ru: "Любимое аниме", en: "Favourite anime" } as L,
    items: ["Attack on Titan", "Demon Slayer", "The Promised Neverland", "Death Note", "The Case Study of Vanitas"],
  },

  manhwa: {
    title: { kk: "Сүйікті манхва", ru: "Любимая манхва", en: "Favourite manhwa" } as L,
    items: ["Wind Breaker", "Eleceed", "Operation: True Love"],
  },

  other: {
    title: { kk: "Тағы не ұнайды", ru: "Что ещё я люблю", en: "What else I enjoy" } as L,
    items: [
      { kk: "Видео монтаж (2020 жылдан)", ru: "Видеомонтаж (с 2020 года)", en: "Video editing (since 2020)" },
      { kk: "Аниме мен манга эдиттері", ru: "Аниме- и манга-эдиты", en: "Anime & manga edits" },
      { kk: "Аниме көру, манга мен манхва оқу", ru: "Смотреть аниме, читать мангу и манхву", en: "Watching anime, reading manga & manhwa" },
      { kk: "Шығармашылық және AI технологиялары", ru: "Творческие и AI-технологии", en: "Creative & AI-powered tech" },
      { kk: "Жаңа нәрсе үйрену және жеке жобалар", ru: "Учиться новому и делать свои проекты", en: "Learning new things & personal projects" },
    ] as L[],
  },

  books: {
    title: { kk: "Сүйікті кітаптар", ru: "Любимые книги", en: "Favourite books" } as L,
    items: [] as string[], // ← optional
  },

  drawing: {
    title: { kk: "Сурет салу", ru: "Рисование", en: "Drawing" } as L,
    text: {
      kk: "Бос уақытта сурет саламын - бұл менің композиция мен түске деген сезімімді дамытады.",
      ru: "В свободное время рисую - это развивает моё чувство композиции и цвета.",
      en: "I draw in my free time - it trains my sense of composition and colour.",
    } as L,
    images: [] as string[], // optional: ["images/drawings/1.jpg"]
  },
};
