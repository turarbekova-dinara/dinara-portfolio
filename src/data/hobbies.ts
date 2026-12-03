import type { L } from "../i18n/types";

/**
 * ─────────────────────────────────────────────
 *  HOBBIES — "Beyond code"
 *
 *  • spotifyUrl: your playlist link (Spotify → Share → Copy link).
 *  • favourites: just the TITLES (no character images — copyright).
 *  • drawings: put YOUR OWN drawings in /public/images/drawings/
 *    and list them here, e.g. "images/drawings/1.jpg".
 * ─────────────────────────────────────────────
 */

export const hobbies = {
  music: {
    title: { kk: "Музыка", ru: "Музыка", en: "Music" } as L,
    text: {
      kk: "Музыка тыңдағанды жақсы көремін — ол монтаждың да, кодтың да ырғағын береді.",
      ru: "Люблю слушать музыку — она задаёт ритм и монтажу, и коду.",
      en: "I love listening to music — it sets the rhythm for both editing and coding.",
    } as L,
    spotifyUrl: "", // ← TODO: e.g. "https://open.spotify.com/playlist/..."
  },

  anime: {
    title: { kk: "Сүйікті аниме", ru: "Любимое аниме", en: "Favourite anime" } as L,
    items: [] as string[], // ← TODO: e.g. ["Haikyuu!!", "Jujutsu Kaisen"]
  },

  manhwa: {
    title: { kk: "Сүйікті манхва", ru: "Любимая манхва", en: "Favourite manhwa" } as L,
    items: [] as string[], // ← TODO
  },

  books: {
    title: { kk: "Сүйікті кітаптар", ru: "Любимые книги", en: "Favourite books" } as L,
    items: [] as string[], // ← optional
  },

  drawing: {
    title: { kk: "Сурет салу", ru: "Рисование", en: "Drawing" } as L,
    text: {
      kk: "Бос уақытта сурет саламын — бұл менің композиция мен түске деген сезімімді дамытады.",
      ru: "В свободное время рисую — это развивает моё чувство композиции и цвета.",
      en: "I draw in my free time — it trains my sense of composition and colour.",
    } as L,
    images: [] as string[], // ← TODO: e.g. ["images/drawings/1.jpg"]
  },
};
