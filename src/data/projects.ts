import type { Project } from "./types";

/**
 * ─────────────────────────────────────────────
 *  PROJECTS - only real projects, with links that are safe to publish.
 *  image: screenshot in /public/images/projects/ ("" = generated cover)
 *  githubUrl / demoUrl: "" = button shown as "soon" (disabled)
 * ─────────────────────────────────────────────
 */

export const projects: Project[] = [
  {
    title: { kk: "Kesh - билет брондау жүйесі", ru: "Kesh - система бронирования билетов", en: "Kesh - Ticket Booking System" },
    description: {
      kk: "«Ақпараттық жүйелер негіздері» пәні бойынша командалық жоба (6-команда, 5 қатысушы). Іс-шараларға билет брондайтын веб-қосымша. Менің рөлім - архитектура және қауіпсіздік; сонымен қатар орын таңдау мен email арқылы құпиясөзді қалпына келтіруді жасадым.",
      ru: "Командный проект по курсу «Основы информационных систем» (команда 6, 5 участников). Веб-приложение для бронирования билетов на мероприятия. Моя роль - архитектура и безопасность; также я сделала выбор мест и восстановление пароля по email.",
      en: "Team project for Basics of Information Systems (Team 6, 5 contributors). A web app for booking event tickets. My role was Architecture & Security; I also built seat selection and password reset by email.",
    },
    technologies: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    githubUrl: "https://github.com/ayozzzn/ticket-booking-system",
    demoUrl: "https://kesh-ruddy.vercel.app",
    image: "",
    category: { kk: "Университет · командалық жоба", ru: "Университет · командный проект", en: "University · team project" },
    isPlaceholder: false,
  },
  {
    title: { kk: "Smart Study веб-қосымшасы", ru: "Веб-приложение Smart Study", en: "Smart Study Web App" },
    description: {
      kk: "Студенттерге арналған өнімділік қосымшасы: тапсырмалар, жазбалар, сабақ пен емтихан күнтізбесі, Pomodoro фокус-таймері, фондық дыбыстар мен оқу аналитикасы бір жерде. Командалық жоба: Angular фронтенді және Django REST бэкенді, демо нұсқасы браузерде жұмыс істейді.",
      ru: "Приложение продуктивности для студентов: задачи, заметки, календарь занятий и экзаменов, фокус-таймер Pomodoro, фоновые звуки и аналитика учёбы в одном месте. Командный проект: фронтенд на Angular и бэкенд на Django REST, демо-версия работает в браузере.",
      en: "A productivity app for students: tasks, notes, a class and exam calendar, a Pomodoro focus timer, ambient study sounds and study analytics in one place. Team project with an Angular frontend and a Django REST backend; the demo runs in the browser.",
    },
    technologies: ["Angular", "TypeScript", "Django REST", "Python", "SQLite"],
    githubUrl: "https://github.com/turarbekova-dinara/smart-study-app",
    demoUrl: "https://smart-study-app-weld.vercel.app",
    image: "",
    category: { kk: "Университет · командалық жоба", ru: "Университет · командный проект", en: "University · team project" },
    isPlaceholder: false,
  },
  {
    title: { kk: "Қазақстан тарихы - курс сайты", ru: "История Казахстана - сайт курса", en: "Kazakhstan History - Course Website" },
    description: {
      kk: "Апта сайынғы видео сабақтар мен тақырыптық тесттері бар 20 апталық курс сайты. Телефонда ыңғайлы әрі бөлісуге оңай.",
      ru: "Сайт 20-недельного курса по истории Казахстана с еженедельными видеоуроками и тестами по темам. Удобен на телефоне и легко делится.",
      en: "A 20-week Kazakhstan history course site with weekly video lessons and topic tests, designed to be phone-friendly and easy to share.",
    },
    technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
    githubUrl: "https://github.com/turarbekova-dinara/kz-tarihy",
    demoUrl: "https://kz-tarihy.vercel.app",
    image: "",
    category: { kk: "Жеке жоба", ru: "Личный проект", en: "Personal project" },
    isPlaceholder: false,
  },
  {
    title: { kk: "Жеке портфолио сайты", ru: "Личный сайт-портфолио", en: "Personal Portfolio Website" },
    description: {
      kk: "Осы сайт. Software Engineering пәнінің TSIS #01 тапсырмасы: үш тілде (қаз/орыс/ағылш) жұмыс істейтін, AI көмекшісімен құжатталған процесс арқылы жасалған портфолио.",
      ru: "Этот сайт. Задание TSIS #01 по Software Engineering: трёхъязычное (каз/рус/англ) портфолио, созданное через задокументированный процесс с AI-ассистентом.",
      en: "This website. TSIS #01 for Software Engineering: a three-language (KZ/RU/EN) portfolio built through a documented AI-assisted workflow.",
    },
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/turarbekova-dinara/dinara-portfolio",
    demoUrl: "https://dinara-turarbekova.freedev.app/",
    image: "",
    category: { kk: "Жеке жоба", ru: "Личный проект", en: "Personal project" },
    isPlaceholder: false,
  },
  {
    title: { kk: "Университетті басқару жүйесі", ru: "Система управления университетом", en: "University Management System" },
    description: {
      kk: "ООП пәні бойынша командалық Java жобасы: студент пен оқытушыға арналған интерфейстер, курстарды басқару, академиялық модельдер және деректерді файлдарда сақтау (serialization).",
      ru: "Командный Java-проект по ООП: интерфейсы для студента и преподавателя, управление курсами, академические модели и хранение данных в файлах (сериализация).",
      en: "Team Java project for the OOP course: student and teacher views, course management, academic models and persistent storage with serialized data files.",
    },
    technologies: ["Java", "OOP", "Serialization"],
    githubUrl: "https://github.com/turarbekova-dinara/OOP-Project",
    demoUrl: "",
    image: "",
    category: { kk: "Университет · командалық жоба", ru: "Университет · командный проект", en: "University · team project" },
    isPlaceholder: false,
  },
];
