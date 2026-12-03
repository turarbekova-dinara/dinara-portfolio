import { BrandIcon } from "./BrandIcon";
import { externalLinkProps, hasLink } from "../lib/links";
import type { SocialAccount } from "../data/types";

interface Props {
  accounts: SocialAccount[];
}

/** Round glowing icon buttons. Accounts without a URL are shown dimmed and are not links. */
export function SocialIconRow({ accounts }: Props) {
  const base =
    "grid size-11 place-items-center rounded-full border transition-all duration-300 [--icon-cutout:var(--color-night)]";
  return (
    <ul className="flex flex-wrap items-center gap-3" aria-label="Social media">
      {accounts.map((a) => (
        <li key={a.platform}>
          {hasLink(a.url) ? (
            <a
              href={a.url}
              {...externalLinkProps}
              aria-label={`${a.label}${a.handle ? ` ${a.handle}` : ""} (opens in a new tab)`}
              title={`${a.label}${a.handle ? ` · ${a.handle}` : ""}`}
              className={`${base} border-violet/30 bg-white/[0.04] text-ink backdrop-blur hover:-translate-y-1 hover:border-violet hover:bg-violet/25 hover:shadow-[0_0_24px_-2px_rgb(139_92_246/0.7)]`}
            >
              <BrandIcon platform={a.platform} className="size-[18px]" />
            </a>
          ) : (
            <span
              className={`${base} cursor-default border-white/10 text-ink/30`}
              title={`${a.label} — link coming soon`}
              aria-label={`${a.label}: link coming soon`}
              role="img"
            >
              <BrandIcon platform={a.platform} className="size-[18px]" />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
