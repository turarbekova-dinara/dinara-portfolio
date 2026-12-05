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
  major: { kk: "Ақпараттық жүйелер", ru: "Информационные системы", en: "Information Systems" } as L,
  year: { kk: "3-курс студенті", ru: "Студентка 3 курса", en: "Third-year student" } as L,
  funding: { kk: "Университеттік грант", ru: "Университетский грант", en: "University grant" } as L,
};

/** Previous high school. */
export const highSchool = {
  name: { kk: "Көкпекті орта мектебі", ru: "Кокпектинская средняя школа", en: "Kokpekti Secondary School" } as L,
  place: { kk: "Көкпекті ауданы, Абай облысы", ru: "Кокпектинский район, область Абай", en: "Kokpekti District, Abai Region" } as L,
  detail: {
    kk: "Алтын белгімен бітірдім. Ең жақсы көретін пәндерім - математика мен информатика.",
    ru: "Окончила с «Алтын белгі». Любимые предметы - математика и информатика.",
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
  {
    name: { kk: "Объектіге бағытталған бағдарламалау", ru: "Объектно-ориентированное программирование", en: "Object-Oriented Programming (OOP)" },
    note: { kk: "Кластар, мұрагерлік, инкапсуляция; командалық жоба.", ru: "Классы, наследование, инкапсуляция; командный проект.", en: "Classes, inheritance, encapsulation; a team project." },
    status: "completed",
  },
  {
    name: { kk: "Деректер құрылымдары мен алгоритмдер", ru: "Структуры данных и алгоритмы", en: "Data Structures and Algorithms" },
    note: { kk: "Тізімдер, ағаштар, графтар, сұрыптау және іздеу.", ru: "Списки, деревья, графы, сортировка и поиск.", en: "Lists, trees, graphs, sorting and searching." },
    status: "completed",
  },
  {
    name: { kk: "Дерекқорды басқару жүйелері", ru: "Системы управления базами данных", en: "Database Management Systems" },
    note: { kk: "SQL және PostgreSQL: кестелер, сұраныстар, JOIN.", ru: "SQL и PostgreSQL: таблицы, запросы, JOIN.", en: "SQL and PostgreSQL: tables, queries, joins." },
    status: "completed",
  },
  {
    name: { kk: "Деректерді талдау және визуализация", ru: "Анализ и визуализация данных", en: "Data Analysis and Visualization" },
    note: { kk: "Power BI: деректер модельдері мен есептер.", ru: "Power BI: модели данных и отчёты.", en: "Power BI: data models and reports." },
    status: "completed",
  },
  {
    name: { kk: "Бағдарламалау негіздері I–II", ru: "Принципы программирования I–II", en: "Principles of Programming I–II" },
    note: { kk: "Бағдарламалаудың негізі: айнымалылар, циклдар, функциялар, алғашқы бағдарламалар.", ru: "Основы программирования: переменные, циклы, функции, первые программы.", en: "Programming fundamentals: variables, loops, functions, first programs." },
    status: "completed",
  },
  {
    name: { kk: "Веб-әзірлеу", ru: "Веб-разработка", en: "Web Development" },
    note: { kk: "HTML, CSS және JavaScript арқылы веб-беттер жасау.", ru: "Создание веб-страниц на HTML, CSS и JavaScript.", en: "Building web pages with HTML, CSS and JavaScript." },
    status: "completed",
  },
  {
    name: { kk: "Дискретті құрылымдар", ru: "Дискретные структуры", en: "Discrete Structures" },
    note: { kk: "Логика, жиындар, графтар - информатиканың математикалық негізі.", ru: "Логика, множества, графы - математическая основа информатики.", en: "Logic, sets and graphs - the maths behind computer science." },
    status: "completed",
  },
  {
    name: { kk: "Компьютерлік жүйелер архитектурасы", ru: "Архитектура компьютерных систем", en: "Computer Systems Architecture" },
    note: { kk: "Компьютердің ішкі құрылымы: процессор, жад, деректерді ұсыну.", ru: "Как устроен компьютер: процессор, память, представление данных.", en: "How a computer works inside: processor, memory, data representation." },
    status: "completed",
  },
  {
    name: { kk: "Статистика", ru: "Статистика", en: "Statistics" },
    note: { kk: "Сипаттамалық статистика және ықтималдық - деректерді талдауға негіз.", ru: "Описательная статистика и вероятность - основа анализа данных.", en: "Descriptive statistics and probability - a base for data analysis." },
    status: "completed",
  },
  {
    name: { kk: "Деректерді сақтау және талдау", ru: "Хранение и анализ данных", en: "Data Storage and Analysis" },
    note: { kk: "Деректерді сақтау, өңдеу және талдау тәсілдері.", ru: "Способы хранения, обработки и анализа данных.", en: "Ways to store, process and analyse data." },
    status: "completed",
  },
  {
    name: { kk: "Машиналық оқытуға кіріспе", ru: "Введение в машинное обучение", en: "Introduction to Machine Learning" },
    note: { kk: "Python-дағы ML модельдері және топтық жоба.", ru: "ML-модели на Python и групповой проект.", en: "ML models in Python and a group project." },
    status: "current",
  },
  {
    name: { kk: "Бағдарламалық инженерия", ru: "Программная инженерия", en: "Software Engineering" },
    note: { kk: "Талаптар, жобалау, тестілеу және AI көмегімен әзірлеу.", ru: "Требования, проектирование, тестирование и разработка с AI.", en: "Requirements, design, testing and AI-assisted development." },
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
    title: { kk: "Волонтерлік және университеттік жобалар", ru: "Волонтёрство и университетские проекты", en: "Volunteering & university projects" },
    subtitle: { kk: "KBTU", ru: "KBTU", en: "KBTU" },
    detail: {
      kk: "Волонтерлік іс-шараларға және университеттік жобаларға қатыстым - соның ішінде командамен шығармашылық іс-шара ұйымдастырдым.",
      ru: "Участвовала в волонтёрских мероприятиях и университетских проектах - в том числе организовала творческое мероприятие вместе с командой.",
      en: "Took part in volunteering activities and university projects, including organising a creative event with a team.",
    },
  },
  {
    title: { kk: "«Жасыл Ел» бағдарламасы", ru: "Программа «Жасыл Ел»", en: "Zhasyl El programme" },
    subtitle: { kk: "Жазғы жұмыспен қамту", ru: "Летняя занятость", en: "Summer employment" },
    detail: {
      kk: "«Жасыл Ел» жастардың жазғы жұмыспен қамту бағдарламасына қатыстым.",
      ru: "Участвовала в программе летней занятости молодёжи «Жасыл Ел».",
      en: "Took part in the Zhasyl El youth summer employment programme.",
    },
  },
];
