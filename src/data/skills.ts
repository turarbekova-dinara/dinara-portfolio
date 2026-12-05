import type { SkillGroup } from "./types";

/**
 * ─────────────────────────────────────────────
 *  TECHNICAL SKILLS - learning skills, no percentages.
 *  status: "Studying" | "Using in coursework" | "Practicing"
 * ─────────────────────────────────────────────
 */

export const skillGroups: SkillGroup[] = [
  {
    title: { kk: "Frontend", ru: "Frontend", en: "Frontend" },
    description: {
      kk: "Қазір негізгі назарым осы бағытта.",
      ru: "Сейчас мой главный фокус.",
      en: "Where I'm putting most of my energy right now.",
    },
    skills: [
      { name: { kk: "HTML", ru: "HTML", en: "HTML" }, status: "Practicing" },
      { name: { kk: "CSS / Tailwind CSS", ru: "CSS / Tailwind CSS", en: "CSS / Tailwind CSS" }, status: "Practicing" },
      { name: { kk: "JavaScript", ru: "JavaScript", en: "JavaScript" }, status: "Studying" },
      { name: { kk: "React / TypeScript", ru: "React / TypeScript", en: "React / TypeScript" }, status: "Studying" },
    ],
  },
  {
    title: { kk: "Бағдарламалау", ru: "Программирование", en: "Programming" },
    description: {
      kk: "Университет курстарында қолданатын тілдер.",
      ru: "Языки, которые я использую в университетских курсах.",
      en: "Languages I use in my university courses.",
    },
    skills: [
      { name: { kk: "Python", ru: "Python", en: "Python" }, status: "Using in coursework" },
      { name: { kk: "Java", ru: "Java", en: "Java" }, status: "Using in coursework" },
      { name: { kk: "C++", ru: "C++", en: "C++" }, status: "Using in coursework" },
    ],
  },
  {
    title: { kk: "Деректер", ru: "Данные", en: "Data" },
    description: {
      kk: "Құрылымдалған деректермен және дерекқорлармен жұмыс.",
      ru: "Работа со структурированными данными и базами данных.",
      en: "Working with structured data and relational databases.",
    },
    skills: [
      { name: { kk: "SQL", ru: "SQL", en: "SQL" }, status: "Using in coursework" },
      { name: { kk: "PostgreSQL", ru: "PostgreSQL", en: "PostgreSQL" }, status: "Using in coursework" },
      { name: { kk: "Power BI", ru: "Power BI", en: "Power BI" }, status: "Using in coursework" },
    ],
  },
  {
    title: { kk: "Құралдар мен негіздер", ru: "Инструменты и основы", en: "Tools & Foundations" },
    description: {
      kk: "Жақсы бағдарламалық қамтаманың артындағы әдеттер мен негіздер.",
      ru: "Привычки и основы, на которых строится хорошее ПО.",
      en: "The habits and fundamentals behind good software.",
    },
    skills: [
      { name: { kk: "Git / GitHub", ru: "Git / GitHub", en: "Git / GitHub" }, status: "Practicing" },
      { name: { kk: "Деректер құрылымдары мен алгоритмдер", ru: "Структуры данных и алгоритмы", en: "Data structures & algorithms" }, status: "Studying" },
      { name: { kk: "Бағдарламалық инженерия негіздері", ru: "Основы программной инженерии", en: "Software engineering fundamentals" }, status: "Studying" },
      { name: { kk: "AI көмекшілерімен жұмыс", ru: "Работа с AI-ассистентами", en: "Working with AI coding assistants" }, status: "Practicing" },
    ],
  },
];

export const creativeTools = ["Alight Motion", "CapCut", "VN Video Editor", "YouCut", "Funimate"];

/** Tools I dream of learning next (shown in the Toolkit panel). */
export const dreamTools = ["After Effects"];
