import { LANGS } from "../i18n/types";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";

/** ҚАЗ / РУС / ENG segmented switch. Available on every screen size. */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t(ui.common.chooseLang)}
      className={`flex items-center gap-0.5 rounded-full border border-caramel/30 bg-white/[0.04] p-1 backdrop-blur ${className}`}
    >
      {LANGS.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            lang={l.htmlLang}
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            aria-label={l.name}
            title={l.name}
            className={`min-w-11 rounded-full px-2.5 py-1.5 font-mono text-[11px] font-bold tracking-wider transition-all ${
              active ? "btn-primary text-white" : "text-muted hover:bg-caramel/15 hover:text-white"
            }`}
          >
            <span className="relative z-10">{l.short}</span>
          </button>
        );
      })}
    </div>
  );
}
