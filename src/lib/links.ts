/** True when a URL has been filled in. */
export const hasLink = (url: string | undefined | null): url is string =>
  typeof url === "string" && url.trim().length > 0;

/** Props for links that leave the site. */
export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

/** Resolve a /public asset path so it works with the relative Vite base. */
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

/** Extract a YouTube video id from common URL formats. */
export function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1) || null;
    if (u.hostname.includes("youtube.com")) {
      if (u.searchParams.get("v")) return u.searchParams.get("v");
      const m = u.pathname.match(/\/(shorts|embed|live)\/([^/?#]+)/);
      if (m) return m[2];
    }
  } catch {
    /* invalid URL */
  }
  return null;
}

/** Smooth-scroll to a section by id (respects reduced motion via CSS). */
export function scrollToId(id: string) {
  const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  go();
  // On a slow connection images and fonts above the target can still load during the
  // smooth scroll and push the section down. Re-check twice and correct the position.
  for (const delay of [800, 1600]) {
    window.setTimeout(() => {
      const top = document.getElementById(id)?.getBoundingClientRect().top ?? 0;
      if (Math.abs(top) > 100) go();
    }, delay);
  }
}
