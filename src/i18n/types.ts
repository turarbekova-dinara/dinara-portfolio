/** Supported site languages. kk = Kazakh, ru = Russian, en = English. */
export type Lang = "kk" | "ru" | "en";

/** A piece of text in every supported language. */
export type L = Record<Lang, string>;

export const LANGS: { code: Lang; short: string; name: string; htmlLang: string }[] = [
  { code: "kk", short: "ҚАЗ", name: "Қазақша", htmlLang: "kk" },
  { code: "ru", short: "РУС", name: "Русский", htmlLang: "ru" },
  { code: "en", short: "ENG", name: "English", htmlLang: "en" },
];

export const DEFAULT_LANG: Lang = "kk";

export const isLang = (v: unknown): v is Lang => v === "kk" || v === "ru" || v === "en";
