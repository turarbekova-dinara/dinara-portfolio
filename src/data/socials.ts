import type { SocialAccount } from "./types";

/**
 * ─────────────────────────────────────────────
 *  SOCIAL MEDIA LINKS — the ONE place to edit them.
 *
 *  • url: your exact profile link.
 *  • Leave url as "" to hide the link (the site shows "coming soon"
 *    instead of a broken link).
 *  • audience / extra: numbers shown on the cards. Update them
 *    whenever your audience grows.
 * ─────────────────────────────────────────────
 */

export const socials: SocialAccount[] = [
  {
    platform: "youtube",
    label: "YouTube",
    handle: "@kirs1ein",
    url: "https://www.youtube.com/@kirs1ein",
    audience: "42.7K",
    audienceLabel: "subscribers",
    extra: "6.2M views",
    blurb: "Alight Motion tutorials, transition packs and anime edits.",
    showInHero: true,
  },
  {
    platform: "tiktok",
    label: "TikTok",
    handle: "@_datteba_ne",
    url: "https://www.tiktok.com/@_datteba_ne",
    audience: "51.6K",
    audienceLabel: "followers",
    extra: "1.6M likes",
    blurb: "Short-form anime edits, transitions and quick experiments.",
    showInHero: true,
  },
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@kirs1ein",
    url: "https://www.instagram.com/kirs1ein/",
    audience: "12.5K",
    audienceLabel: "followers",
    blurb: "Manga and manhwa reels, edits and mini tutorials.",
    showInHero: true,
  },
  {
    platform: "telegram",
    label: "Telegram",
    handle: "@kirs1ein",
    url: "https://t.me/kirs1ein",
    audience: "",
    audienceLabel: "",
    blurb: "My channel — updates, presets and new packs.",
    showInHero: true,
  },
  {
    platform: "gumroad",
    label: "Gumroad",
    handle: "kirs1ein.gumroad.com",
    url: "https://kirs1ein.gumroad.com",
    audience: "19",
    audienceLabel: "digital products",
    blurb: "My store of Alight Motion transition packs and presets.",
    showInHero: false,
  },
  {
    platform: "github",
    label: "GitHub",
    handle: "turarbekova-dinara",
    url: "https://github.com/turarbekova-dinara",
    audience: "",
    audienceLabel: "",
    blurb: "University labs, team projects and experiments.",
    showInHero: true,
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    handle: "Dinara Turarbekova",
    url: "https://www.linkedin.com/in/dinara-turarbekova-173a42426/",
    audience: "",
    audienceLabel: "",
    blurb: "Education, courses and professional updates.",
    showInHero: true,
  },
];

/** Helper: find one account by platform. */
export const getSocial = (platform: SocialAccount["platform"]) =>
  socials.find((s) => s.platform === platform);

/** Video platforms with audience numbers (used for the creator stats). */
export const creatorAccounts = socials.filter((s) =>
  ["youtube", "tiktok", "instagram"].includes(s.platform),
);
