import type { EducationItem } from "./types";

/**
 * ─────────────────────────────────────────────
 *  EDUCATION & ACHIEVEMENTS
 * ─────────────────────────────────────────────
 */

export const university = {
  name: "Kazakh-British Technical University",
  short: "KBTU",
  city: "Almaty, Kazakhstan",
  program: "Information Technology",
  year: "Third-year student",
  funding: "Studying on a university grant",
};

export const achievements: EducationItem[] = [
  {
    title: "Altyn Belgi",
    subtitle: "School honours",
    detail: "Awarded the Altyn Belgi for excellent academic results throughout school.",
  },
  {
    title: "University grant",
    subtitle: "KBTU",
    detail: "Admitted to KBTU on a university grant.",
  },
];

/** UNT (Unified National Testing) results. */
export const unt = {
  total: { score: 132, max: 140 },
  subjects: [
    { name: "Mathematics", score: 49, max: 50 },
    { name: "Informatics", score: 44, max: 50 },
  ],
};

export const courses: EducationItem[] = [
  {
    title: "AI Frontend Developer",
    subtitle: "EPAM × Astana Hub educational program",
    detail:
      "Currently studying modern frontend development and how to work effectively with AI tools in the development process.",
  },
];
