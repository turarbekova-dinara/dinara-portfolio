import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { DEFAULT_LANG, LANGS, isLang } from "./types";
import type { L, Lang } from "./types";
import { ui } from "./ui";

/**
 * Language handling
 *  1. ?lang=kk|ru|en in the URL wins (shareable links),
 *  2. otherwise the visitor's saved choice (localStorage),
 *  3. otherwise the browser language (ru or en), falling back to Kazakh.
 * Without JavaScript, index.html shows the English title/description on purpose:
 * it is the neutral fallback for crawlers and link previews (review finding #12).
 * The choice updates <html lang>, the page title, the meta description
 * and the URL - without reloading the page or losing the scroll position.
 */

const STORAGE_KEY = "dinara-portfolio-lang";

function detectInitialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isLang(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* storage can be blocked - ignore */
  }
  const nav = (navigator.language || "").toLowerCase();
  if (nav.startsWith("ru")) return "ru";
  if (nav.startsWith("en")) return "en";
  return DEFAULT_LANG;
}

interface LanguageValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Pick the current language from a localized value. */
  t: (value: L) => string;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  const setLang = useCallback((l: Lang) => setLangState(l), []);

  useEffect(() => {
    const meta = LANGS.find((x) => x.code === lang) ?? LANGS[0];
    document.documentElement.lang = meta.htmlLang;
    document.title = ui.meta.title[lang];
    document.querySelector('meta[name="description"]')?.setAttribute("content", ui.meta.description[lang]);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const value = useMemo<LanguageValue>(() => ({ lang, setLang, t: (v: L) => v[lang] ?? v.en }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
