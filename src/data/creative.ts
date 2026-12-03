import type { CreativeWork, JourneyStep } from "./types";

/**
 * ─────────────────────────────────────────────
 *  CREATIVE PORTFOLIO (video work)
 *
 *  Add or change a video:
 *   1. url — paste the link to the ORIGINAL video
 *      (open the video → Share → Copy link).
 *      Right now the popular videos open your channel/profile page;
 *      swap in the exact video links when you have them.
 *   2. platform — "youtube" | "tiktok" | "instagram" | "other".
 *   3. thumbnail —
 *        – YouTube video links (youtube.com/watch?v=… or youtu.be/…)
 *          get their thumbnail automatically, leave "".
 *        – Otherwise save a frame to /public/images/videos/
 *          and write "images/videos/name.jpg".
 *   4. isPlaceholder: true shows a "Sample" label.
 * ─────────────────────────────────────────────
 */

export const creativeWorks: CreativeWork[] = [
  {
    title: "Twitch shake tutorial",
    category: "Editing tutorials",
    platform: "youtube",
    url: "https://www.youtube.com/@kirs1ein/videos",
    thumbnail: "",
    views: "177K views",
    note: "Alight Motion tutorial",
    isPlaceholder: false,
  },
  {
    title: "Popular TikTok trend edits — preset base",
    category: "Editing tutorials",
    platform: "youtube",
    url: "https://www.youtube.com/@kirs1ein/videos",
    thumbnail: "",
    views: "174K views",
    note: "Alight Motion preset",
    isPlaceholder: false,
  },
  {
    title: "+20 transition pack",
    category: "Editing tutorials",
    platform: "youtube",
    url: "https://www.youtube.com/@kirs1ein/videos",
    thumbnail: "",
    views: "152K views",
    note: "XML / Alight Motion link",
    isPlaceholder: false,
  },
  {
    title: "Anime edits on TikTok",
    category: "Anime edits",
    platform: "tiktok",
    url: "https://www.tiktok.com/@_datteba_ne",
    thumbnail: "",
    views: "up to 2.9M views",
    note: "Naruto, JJK, Demon Slayer and more",
    isPlaceholder: false,
  },
  {
    title: "Manga & manhwa reels",
    category: "Manga edits",
    platform: "instagram",
    url: "https://www.instagram.com/kirs1ein/reels/",
    thumbnail: "",
    views: "up to 1M views",
    note: "Panels, typography & motion",
    isPlaceholder: false,
  },
  {
    title: "Transition packs store",
    category: "Digital products",
    platform: "other",
    url: "https://kirs1ein.gumroad.com",
    thumbnail: "",
    views: "19 products",
    note: "Gumroad · XML presets",
    isPlaceholder: false,
  },
  {
    title: "Product video for Kaspi — title here",
    category: "Product videos",
    platform: "other",
    url: "",
    thumbnail: "",
    note: "Commercial product video",
    isPlaceholder: true,
  },
];

/** Highlights shown at the top of the Creative section. Only real facts. */
export const creativeHighlights = [
  { value: "2020", label: "Started editing" },
  { value: "238", label: "YouTube videos" },
  { value: "19", label: "Packs on Gumroad" },
  { value: "~3 mo", label: "Funimate sponsorship" },
];

/**
 * ─────────────────────────────────────────────
 *  MY CREATIVE JOURNEY (timeline)
 * ─────────────────────────────────────────────
 */
export const journey: JourneyStep[] = [
  {
    marker: "2020",
    jp: "始まり",
    title: "Started video editing",
    text: "Still at school, I opened a video editor for the first time and started making short edits of the anime and manga I loved.",
  },
  {
    marker: "2021",
    jp: "成長",
    title: "Learning the craft",
    text: "Launched my YouTube channel and improved by experimenting across Alight Motion, CapCut, VN Video Editor, YouCut and Funimate — transitions, effects, typography and motion.",
  },
  {
    marker: "Creative growth",
    jp: "創作",
    title: "Building an audience",
    text: "Created anime and manga edits, editing tutorials and short-form content, and grew a community across YouTube, TikTok and Instagram.",
  },
  {
    marker: "Funimate & Kaspi",
    jp: "協力",
    title: "Sponsorship & commercial work",
    text: "Collaborated with Funimate through a sponsorship for about three months, created product videos for Kaspi, and opened a Gumroad store with my own transition packs.",
  },
  {
    marker: "Present day",
    jp: "今",
    title: "Code meets creativity",
    text: "Studying IT at KBTU and focusing on frontend development — bringing an editor's eye for rhythm and detail into building digital products.",
  },
];
