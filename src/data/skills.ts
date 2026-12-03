import type { SkillGroup } from "./types";

/**
 * ─────────────────────────────────────────────
 *  TECHNICAL SKILLS
 *  These are presented as skills you are learning and developing —
 *  no percentages, no "expert" labels.
 *
 *  status options: "Studying" | "Using in coursework" | "Practicing"
 * ─────────────────────────────────────────────
 */

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Where I'm putting most of my energy right now.",
    skills: [
      { name: "HTML", status: "Practicing" },
      { name: "CSS", status: "Practicing" },
      { name: "JavaScript", status: "Studying" },
      { name: "Frontend development", status: "Studying" },
    ],
  },
  {
    title: "Programming",
    description: "Languages I use in my university courses.",
    skills: [
      { name: "Python", status: "Using in coursework" },
      { name: "C++", status: "Using in coursework" },
    ],
  },
  {
    title: "Data",
    description: "Working with structured data and relational databases.",
    skills: [
      { name: "SQL", status: "Using in coursework" },
      { name: "PostgreSQL", status: "Using in coursework" },
    ],
  },
  {
    title: "Tools & Foundations",
    description: "The habits and fundamentals behind good software.",
    skills: [
      { name: "Git", status: "Practicing" },
      { name: "GitHub", status: "Practicing" },
      { name: "Data structures & algorithms", status: "Studying" },
      { name: "Software engineering fundamentals", status: "Studying" },
    ],
  },
];

/** Creative software — shown in the Creative section. */
export const creativeTools = ["Alight Motion", "CapCut", "VN Video Editor", "YouCut", "Funimate"];
