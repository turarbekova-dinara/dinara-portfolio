import type { L } from "../i18n/types";
import type { EducationItem } from "./types";

/**
 * ─────────────────────────────────────────────
 *  EDUCATION & ACHIEVEMENTS
 *  Note: grades and exam scores are intentionally NOT published
 *  (TSIS #01 privacy rule).
 * ─────────────────────────────────────────────
 */

export const university = {
  short: "KBTU",
  name: { kk: "Қазақстан-Британ техникалық университеті", ru: "Казахстанско-Британский технический университет", en: "Kazakh-British Technical University" } as L,
  city: { kk: "Алматы", ru: "Алматы", en: "Almaty" } as L,
  // ← TODO: confirm the exact name of your major
  major: { kk: "Data Science", ru: "Data Science", en: "Data Science" } as L,
  year: { kk: "3-курс студенті", ru: "Студентка 3 курса", en: "Third-year student" } as L,
  funding: { kk: "Университеттік грант", ru: "Университетский грант", en: "University grant" } as L,
};

/** Previous high school. */
export const highSchool = {
  // ← TODO: your school's name and city, e.g. "№ 00 school-lyceum, Almaty"
  name: { kk: "", ru: "", en: "" } as L,
  detail: {
    kk: "Алтын белгімен бітірдім. Ең жақсы көретін пәндерім — математика мен информатика.",
    ru: "Окончила с «Алтын белгі». Любимые предметы — математика и информатика.",
    en: "Graduated with the Altyn Belgi award. Favourite subjects: mathematics and informatics.",
  } as L,
};

export const achievements: EducationItem[] = [
  {
    title: { kk: "Алтын белгі", ru: "Алтын белгі", en: "Altyn Belgi" },
    subtitle: { kk: "Мектеп", ru: "Школа", en: "School honours" },
    detail: {
      kk: "Мектепті үздік бітіргені үшін берілетін «Алтын белгі» наградасы.",
      ru: "Награда «Алтын белгі» за отличное окончание школы.",
      en: "Awarded the Altyn Belgi for excellent results throughout school.",
    },
  },
  {
    title: { kk: "Университеттік грант", ru: "Университетский грант", en: "University grant" },
    subtitle: { kk: "KBTU", ru: "KBTU", en: "KBTU" },
    detail: {
      kk: "KBTU-ге грант негізінде түстім.",
      ru: "Поступила в KBTU на грант.",
      en: "Admitted to KBTU on a university grant.",
    },
  },
];

/**
 * Learning portfolio: subjects with a short, accurate description.
 * status "completed" | "current"
 */
export const subjects: { name: L; note: L; status: "completed" | "current" }[] = [
  // ← TODO: check these against your transcript; remove or add as needed
  {
    name: { kk: "Объектіге бағытталған бағдарламалау (Java)", ru: "Объектно-ориентированное программирование (Java)", en: "Object-Oriented Programming (Java)" },
    note: { kk: "Командалық жоба: университетті басқару жүйесі.", ru: "Командный проект: система управления университетом.", en: "Team project: a university management system." },
    status: "completed",
  },
  {
    name: { kk: "Бағдарламалау принциптері 2 (Python)", ru: "Принципы программирования 2 (Python)", en: "Programming Principles 2 (Python)" },
    note: { kk: "Python бойынша зертханалық жұмыстар.", ru: "Лабораторные работы на Python.", en: "Lab work in Python." },
    status: "completed",
  },
  {
    name: { kk: "Деректерді талдау", ru: "Анализ данных", en: "Data Analysis" },
    note: { kk: "Jupyter-дегі зертханалық жұмыстар.", ru: "Лабораторные работы в Jupyter.", en: "Lab work in Jupyter notebooks." },
    status: "completed",
  },
  {
    name: { kk: "Веб-әзірлеу", ru: "Веб-разработка", en: "Web Development" },
    note: { kk: "HTML, CSS және JavaScript негіздері.", ru: "Основы HTML, CSS и JavaScript.", en: "HTML, CSS and JavaScript fundamentals." },
    status: "completed",
  },
  {
    name: { kk: "Бағдарламалық инженерия", ru: "Программная инженерия", en: "Software Engineering" },
    note: { kk: "Талаптар, жобалау, тестілеу және AI көмегімен әзірлеу.", ru: "Требования, проектирование, тестирование и разработка с AI.", en: "Requirements, design, testing and AI-assisted development." },
    status: "current",
  },
  {
    name: { kk: "Машиналық оқытуға кіріспе", ru: "Введение в машинное обучение", en: "Introduction to Machine Learning" },
    note: { kk: "Python-дағы ML модельдері және топтық жоба.", ru: "ML-модели на Python и групповой проект.", en: "ML models in Python and a group project." },
    status: "current",
  },
  {
    name: { kk: "Ақпараттық жүйелер негіздері", ru: "Основы информационных систем", en: "Basics of Information Systems" },
    note: { kk: "Командалық жоба: билет брондау жүйесі (Kesh).", ru: "Командный проект: система бронирования билетов (Kesh).", en: "Team project: the Kesh ticket booking system." },
    status: "current",
  },
  {
    name: { kk: "Бизнес-талдау (Power BI)", ru: "Бизнес-анализ (Power BI)", en: "Business Analysis (Power BI)" },
    note: { kk: "Деректер модельдері, DAX өлшемдері және есептер.", ru: "Модели данных, меры DAX и отчёты.", en: "Data models, DAX measures and reports." },
    status: "current",
  },
];

export const courses: EducationItem[] = [
  {
    title: { kk: "AI Frontend Developer", ru: "AI Frontend Developer", en: "AI Frontend Developer" },
    subtitle: { kk: "EPAM × Astana Hub білім беру бағдарламасы", ru: "Образовательная программа EPAM × Astana Hub", en: "EPAM × Astana Hub educational program" },
    detail: {
      kk: "Заманауи фронтенд-әзірлемені және AI құралдарымен тиімді жұмыс істеуді үйренудемін.",
      ru: "Изучаю современную фронтенд-разработку и эффективную работу с AI-инструментами.",
      en: "Studying modern frontend development and how to work effectively with AI tools.",
    },
  },
];

export const extracurricular: EducationItem[] = [
  {
    title: { kk: "Волонтерлік жоба", ru: "Волонтёрский проект", en: "Volunteering project" },
    subtitle: { kk: "KBTU · 2026 күз", ru: "KBTU · осень 2026", en: "KBTU · Autumn 2026" },
    detail: {
      kk: "Үш адамнан тұратын командамен шығармашылық іс-шара ұйымдастырдық. Менің рөлім — іс-шара және логистика менеджері.",
      ru: "Вместе с командой из трёх человек организовали творческое мероприятие. Моя роль — менеджер мероприятия и логистики.",
      en: "Organised a creative event with a team of three. My role: event & logistics manager.",
    },
  },
  {
    title: { kk: "Контент жасау", ru: "Создание контента", en: "Content creation" },
    subtitle: { kk: "2020 жылдан бері", ru: "С 2020 года", en: "Since 2020" },
    detail: {
      kk: "YouTube, TikTok және Instagram-да видео монтаж бойынша сабақтар мен эдиттер жариялаймын.",
      ru: "Публикую уроки по монтажу и эдиты на YouTube, TikTok и Instagram.",
      en: "Publishing editing tutorials and edits on YouTube, TikTok and Instagram.",
    },
  },
];
