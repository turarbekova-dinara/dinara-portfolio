import { BrandIcon } from "./BrandIcon";
import { externalLinkProps, hasLink } from "../lib/links";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";
import type { SocialAccount } from "../data/types";

/** Round glowing icon buttons. Accounts without a URL are dimmed and are not links. */
export function SocialIconRow({ accounts }: { accounts: SocialAccount[] }) {
  const { t } = useLang();
  const base = "grid size-11 place-items-center rounded-full border transition-all duration-300 [--icon-cutout:var(--color-night)]";
  return (
    <ul className="flex flex-wrap items-center gap-3" aria-label={t(ui.common.socialMedia)}>
      {accounts.map((a) => (
        <li key={a.platform}>
          {hasLink(a.url) ? (
            <a
              href={a.url}
              {...externalLinkProps}
              aria-label={`${a.label}${a.handle ? ` ${a.handle}` : ""} ${t(ui.common.newTab)}`}
              title={`${a.label}${a.handle ? ` · ${a.handle}` : ""}`}
              className={`${base} border-caramel/30 bg-white/[0.04] text-ink backdrop-blur hover:-translate-y-1 hover:border-caramel hover:bg-caramel/25 hover:shadow-[0_0_24px_-2px_rgb(196_154_108/0.7)]`}
            >
              <BrandIcon platform={a.platform} className="size-[18px]" />
            </a>
          ) : (
            <span className={`${base} cursor-default border-white/10 text-ink/30`} title={`${a.label} - ${t(ui.common.linkComingSoon)}`} role="img" aria-label={`${a.label}: ${t(ui.common.linkComingSoon)}`}>
              <BrandIcon platform={a.platform} className="size-[18px]" />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
