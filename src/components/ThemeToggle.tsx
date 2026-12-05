import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";

export type Theme = "dark" | "light";
const STORAGE_KEY = "dinara-portfolio-theme";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** Sets data-theme on <html> and keeps the browser chrome in sync (no storage). */
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme === "light" ? "only light" : "only dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f6efe4" : "#0b0907");
}

/** Remembers the choice - called only when the visitor presses the button (privacy statement). */
function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* storage blocked (private mode): the theme still works for this visit */
  }
}

/** Sun / moon button that switches between the dark (default) and light theme. */
export function ThemeToggle() {
  const { t } = useLang();
  const [theme, setTheme] = useState<Theme>(readTheme);
  useEffect(() => applyTheme(theme), [theme]);

  const next = theme === "dark" ? "light" : "dark";
  const label = t(next === "light" ? ui.common.lightMode : ui.common.darkMode);
  return (
    <button
      type="button"
      onClick={() => {
        setTheme(next);
        saveTheme(next);
      }}
      aria-label={label}
      title={label}
      data-testid="theme-toggle"
      className="grid size-11 shrink-0 place-items-center rounded-full border border-caramel/40 bg-white/5 text-ink transition-colors hover:bg-caramel/20"
    >
      {theme === "dark" ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
    </button>
  );
}
