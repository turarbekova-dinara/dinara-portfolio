import { siGithub, siGumroad, siInstagram, siTelegram, siTiktok, siYoutube } from "simple-icons";
import type { SocialPlatform } from "../data/types";

/** Every platform except LinkedIn (drawn by hand below) must have a path - the compiler checks it. */
const paths: Record<Exclude<SocialPlatform, "linkedin">, string> = {
  youtube: siYoutube.path,
  tiktok: siTiktok.path,
  instagram: siInstagram.path,
  telegram: siTelegram.path,
  github: siGithub.path,
  gumroad: siGumroad.path,
};

interface Props {
  platform: SocialPlatform;
  className?: string;
}

/** Platform logos (simple-icons). Decorative - the parent link carries the accessible label. */
export function BrandIcon({ platform, className = "size-5" }: Props) {
  if (platform === "linkedin") {
    // LinkedIn isn't included in simple-icons, so we draw a simple "in" mark.
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
        <rect x="1" y="1" width="22" height="22" rx="4" />
        <g fill="var(--icon-cutout, #0b0907)">
          <rect x="5.2" y="9.4" width="3" height="9.4" rx="0.4" />
          <circle cx="6.7" cy="6.2" r="1.75" />
          <path d="M10.4 9.4h2.9v1.3c.5-.9 1.6-1.6 3.1-1.6 2.6 0 3.4 1.6 3.4 4.1v5.6h-3v-5c0-1.2-.3-2.1-1.5-2.1s-1.9.9-1.9 2.1v5h-3z" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d={paths[platform]} />
    </svg>
  );
}
