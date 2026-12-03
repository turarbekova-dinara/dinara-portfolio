/**
 * Shared types for every data file in /src/data.
 * You normally never need to edit this file — edit the data files instead.
 */

export type SocialPlatform =
  | "youtube"
  | "tiktok"
  | "instagram"
  | "telegram"
  | "github"
  | "linkedin"
  | "gumroad";

export interface SocialAccount {
  platform: SocialPlatform;
  /** Display name, e.g. "YouTube" */
  label: string;
  /** Handle shown on the site, e.g. "@kirs1ein". Leave "" if you don't want to show one. */
  handle: string;
  /** Full profile URL. Leave "" until you have it — the site then shows a neat "link coming soon" state instead of a broken link. */
  url: string;
  /** Approximate audience, e.g. "40.8K". Leave "" for no statistic. */
  audience: string;
  /** Word after the number, e.g. "subscribers" or "followers". */
  audienceLabel: string;
  /** Optional second statistic, e.g. "6.2M views". */
  extra?: string;
  /** Short line describing what you post there. */
  blurb: string;
  /** Show this account in the hero icon row. */
  showInHero: boolean;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  /** GitHub repository URL. "" = button shown as "Repo coming soon". */
  githubUrl: string;
  /** Live demo URL. "" = button shown as "Demo coming soon". */
  demoUrl: string;
  /** Path to an image in /public, e.g. "images/projects/my-app.png". "" = elegant generated cover. */
  image: string;
  /** Free-form label, e.g. "University project", "Personal project". */
  category: string;
  /** true = card is marked as SAMPLE content so nobody mistakes it for a finished project. */
  isPlaceholder: boolean;
}

export type CreativeCategory =
  | "Anime edits"
  | "Manga edits"
  | "Editing tutorials"
  | "Short-form videos"
  | "Product videos"
  | "Social media content"
  | "Digital products";

export type VideoPlatform = "youtube" | "tiktok" | "instagram" | "other";

export interface CreativeWork {
  title: string;
  category: CreativeCategory;
  platform: VideoPlatform;
  /** Link to the original video (YouTube, TikTok, Instagram Reel...). "" = card shows "Add video link". */
  url: string;
  /** Optional custom thumbnail in /public, e.g. "images/videos/edit-1.jpg".
   *  For YouTube links you can leave this "" — the thumbnail is fetched automatically. */
  thumbnail: string;
  /** Optional view count shown on the card, e.g. "177K views". */
  views?: string;
  /** Short note shown on the card, e.g. "Alight Motion · velocity edit". */
  note: string;
  isPlaceholder: boolean;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: { name: string; status: "Studying" | "Using in coursework" | "Practicing" }[];
}

export interface JourneyStep {
  /** Small Japanese label shown next to the step. */
  jp?: string;
  marker: string;
  title: string;
  text: string;
}

export interface EducationItem {
  title: string;
  subtitle: string;
  detail: string;
}
