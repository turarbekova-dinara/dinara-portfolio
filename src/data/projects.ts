import type { Project } from "./types";

/**
 * ─────────────────────────────────────────────
 *  PROJECTS
 *
 *  To add a project: copy one object, paste it into the list and
 *  fill in the fields. isPlaceholder: true shows a "Sample" label.
 *
 *  image: put a screenshot in /public/images/projects/ and write
 *         "images/projects/your-file.png". Leave "" for a generated cover.
 *  githubUrl / demoUrl: leave "" and the button shows "soon" (disabled).
 * ─────────────────────────────────────────────
 */

export const projects: Project[] = [
  {
    title: "Kesh — Ticket Booking System",
    description:
      "Team project for Basics of Information Systems (Team 6, 5 contributors). An event ticket-booking web app. My role was Architecture & Security; I also built seat selection and password reset by email.",
    technologies: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    githubUrl: "https://github.com/ayozzzn/ticket-booking-system",
    demoUrl: "https://kesh-ruddy.vercel.app",
    image: "",
    category: "University · team project",
    isPlaceholder: false,
  },
  {
    title: "Қазақстан тарихы — Course Website",
    description:
      "A 20-week Kazakhstan history course site with weekly video lessons and topic tests, designed to be phone-friendly and easy to share.",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
    githubUrl: "https://github.com/turarbekova-dinara/kz-tarihy",
    demoUrl: "https://kz-tarihy.vercel.app",
    image: "",
    category: "Personal project",
    isPlaceholder: false,
  },
  {
    title: "Personal Portfolio Website",
    description:
      "This website. A responsive portfolio that brings together my studies and my creative work, built with reusable components and data files that are easy to update.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    githubUrl: "", // ← TODO: add the repository link after you push it
    demoUrl: "", // ← TODO: add the deployed link (e.g. Vercel)
    image: "",
    category: "Personal project",
    isPlaceholder: false,
  },
  {
    title: "Data Analysis Labs",
    description: "Data analysis laboratory works from my university course, done in Jupyter notebooks.",
    technologies: ["Python", "Jupyter Notebook"],
    githubUrl: "https://github.com/turarbekova-dinara/DATA_ANALYSIS_LABS",
    demoUrl: "",
    image: "",
    category: "University coursework",
    isPlaceholder: false,
  },
];
