/**
 * Shared types for the data files in /src/data.
 * Every visitor-facing text is an `L` = { kk, ru, en }.
 */
import type { L } from "../i18n/types";
export type { L };

export type SocialPlatform = "youtube" | "tiktok" | "instagram" | "telegram" | "github" | "linkedin" | "gumroad";

export interface SocialAccount {
  platform: SocialPlatform;
  label: string;
  /** Handle shown on the site. "" = none. */
  handle: string;
  /** Full profile URL. "" = shown as "coming soon", never a broken link. */
  url: string;
  /** Approximate audience, e.g. "42.7K". "" = no statistic. */
  audience: string;
  audienceLabel: L;
  extra?: L;
  blurb: L;
  showInHero: boolean;
}

export interface Project {
  title: L;
  description: L;
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  /** Screenshot in /public, e.g. "images/projects/kesh.png". "" = generated cover. */
  image: string;
  category: L;
  isPlaceholder: boolean;
}

export type CreativeCategory =
  | "anime"
  | "manga"
  | "tutorials"
  | "shortform"
  | "product"
  | "social"
  | "store";

export type VideoPlatform = "youtube" | "tiktok" | "instagram" | "other";

export interface CreativeWork {
  title: L;
  category: CreativeCategory;
  platform: VideoPlatform;
  url: string;
  thumbnail: string;
  views?: L;
  note: L;
  isPlaceholder: boolean;
}

export type SkillStatus = "Studying" | "Using in coursework" | "Practicing";

export interface SkillGroup {
  title: L;
  description: L;
  skills: { name: L; status: SkillStatus }[];
}

export interface JourneyStep {
  jp?: string;
  marker: L;
  title: L;
  text: L;
}

export interface EducationItem {
  title: L;
  subtitle: L;
  detail: L;
}

export interface ExperienceItem {
  role: L;
  org: L;
  /** e.g. "2021-04" */
  start: string;
  /** "" = present */
  end: string;
  points: L[];
}
