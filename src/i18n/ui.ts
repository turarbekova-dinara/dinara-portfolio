import type { L } from "./types";

/**
 * ─────────────────────────────────────────────
 *  INTERFACE TEXT in Kazakh (kk), Russian (ru) and English (en).
 *  Personal content lives in /src/data - this file holds labels,
 *  buttons, headings, form messages and page metadata.
 * ─────────────────────────────────────────────
 */

/** Heading split into three parts so the middle word can be highlighted. */
export type Heading = Record<"kk" | "ru" | "en", [string, string, string]>;

export const ui = {
  meta: {
    title: {
      kk: "Динара Турарбекова - IT студенті және digital-автор",
      ru: "Динара Турарбекова - студентка IT и digital-автор",
      en: "Dinara Turarbekova - Software Engineering Student & Digital Creator",
    } as L,
    description: {
      kk: "KBTU-дің үшінші курс IT студенті Динара Турарбекованың портфолиосы: фронтенд-жобалар, видео монтаж және шығармашылық жұмыстар.",
      ru: "Портфолио Динары Турарбековой, студентки третьего курса IT в KBTU: фронтенд-проекты, видеомонтаж и творческие работы.",
      en: "Portfolio of Dinara Turarbekova, a third-year IT student at KBTU in Almaty: frontend projects, video editing and creative work.",
    } as L,
  },

  common: {
    skip: { kk: "Негізгі мазмұнға өту", ru: "Перейти к содержимому", en: "Skip to content" } as L,
    newTab: { kk: "(жаңа бетте ашылады)", ru: "(откроется в новой вкладке)", en: "(opens in a new tab)" } as L,
    soon: { kk: "жақында", ru: "скоро", en: "soon" } as L,
    comingSoon: { kk: "Жақында", ru: "Скоро", en: "Coming soon" } as L,
    linkComingSoon: { kk: "сілтеме жақында қосылады", ru: "ссылка скоро появится", en: "link coming soon" } as L,
    sample: { kk: "Үлгі", ru: "Образец", en: "Sample" } as L,
    backToTop: { kk: "Жоғарыға", ru: "Наверх", en: "Back to top" } as L,
    socialMedia: { kk: "Әлеуметтік желілер", ru: "Социальные сети", en: "Social media" } as L,
    chooseLang: { kk: "Тілді таңдаңыз", ru: "Выберите язык", en: "Choose language" } as L,
    openMenu: { kk: "Мәзірді ашу", ru: "Открыть меню", en: "Open menu" } as L,
    closeMenu: { kk: "Мәзірді жабу", ru: "Закрыть меню", en: "Close menu" } as L,
    roleTag: { kk: "Студент · Автор", ru: "Студентка · Автор", en: "Student · Creator" } as L,
    otherLink: { kk: "Сілтеме", ru: "Ссылка", en: "Link" } as L,
    gumroadProducts: { kk: "өнім", ru: "продуктов", en: "products" } as L,
    gumroadSales: { kk: "сатылым", ru: "продаж", en: "sales" } as L,
    gumroadViews: { kk: "қаралым", ru: "просмотров", en: "page views" } as L,
    mainNav: { kk: "Негізгі мәзір", ru: "Главное меню", en: "Main" } as L,
    lightMode: { kk: "Жарық режимге ауысу", ru: "Включить светлую тему", en: "Switch to light mode" } as L,
    darkMode: { kk: "Қараңғы режимге ауысу", ru: "Включить тёмную тему", en: "Switch to dark mode" } as L,
    letsConnect: { kk: "Байланысу", ru: "Связаться", en: "Let's connect" } as L,
  },

  hero: {
    hi: { kk: "Сәлем, мен", ru: "Привет, я", en: "Hi, I'm" } as L,
    name: { kk: "Динарамын.", ru: "Динара.", en: "Dinara." } as L,
    role: {
      kk: "Бағдарламалық инженерия студенті және digital-автор",
      ru: "Студентка программной инженерии и digital-автор",
      en: "Software Engineering Student & Digital Creator",
    } as L,
    tagline: {
      kk: "Код пен шығармашылық арқылы цифрлық өнімдер жасап, визуалды оқиғалар баяндаймын.",
      ru: "Создаю цифровые продукты и рассказываю визуальные истории с помощью кода и творчества.",
      en: "I build digital experiences and create visual stories through code and creativity.",
    } as L,
    explore: { kk: "Жұмыстарымды көру", ru: "Смотреть работы", en: "Explore My Work" } as L,
    connect: { kk: "Байланысу", ru: "Связаться", en: "Connect With Me" } as L,
  },

  nav: {
    about: { kk: "Мен туралы", ru: "Обо мне", en: "About" } as L,
    education: { kk: "Білім", ru: "Образование", en: "Education" } as L,
    experience: { kk: "Тәжірибе", ru: "Опыт", en: "Experience" } as L,
    skills: { kk: "Дағдылар", ru: "Навыки", en: "Skills" } as L,
    projects: { kk: "Жобалар", ru: "Проекты", en: "Projects" } as L,
    creative: { kk: "Шығармашылық", ru: "Творчество", en: "Creative" } as L,
    hobbies: { kk: "Хобби", ru: "Хобби", en: "Hobbies" } as L,
    contact: { kk: "Байланыс", ru: "Контакты", en: "Contact" } as L,
  },

  sections: {
    about: {
      eyebrow: { kk: "Мен туралы", ru: "Обо мне", en: "About me" } as L,
      title: {
        kk: ["Код пен ", "шығармашылық", " тоғысқан жер."],
        ru: ["Где код встречается с ", "творчеством", "."],
        en: ["Where code meets ", "creativity", "."],
      } as Heading,
      languages: { kk: "Тілдер", ru: "Языки", en: "Languages" } as L,
      future: { kk: "Болашақ жоспарларым", ru: "Планы на будущее", en: "Future plans" } as L,
    },
    education: {
      eyebrow: { kk: "Білім және жетістіктер", ru: "Образование и достижения", en: "Education & achievements" } as L,
      title: {
        kk: ["", "Берік", " іргетас."],
        ru: ["Прочный ", "фундамент", "."],
        en: ["Built on a ", "strong", " foundation."],
      } as Heading,
      intro: {
        kk: "Математика мен информатика әрқашан менің ең мықты пәндерім болды - солар мені IT-ға алып келді.",
        ru: "Математика и информатика всегда были моими сильными предметами - именно они привели меня в IT.",
        en: "Mathematics and informatics have always been my strongest subjects - and they led me to IT.",
      } as L,
      university: { kk: "Университет", ru: "Университет", en: "University" } as L,
      major: { kk: "Мамандық", ru: "Специальность", en: "Major" } as L,
      school: { kk: "Мектеп", ru: "Школа", en: "High school" } as L,
      learning: { kk: "Оқу портфолиосы", ru: "Учебное портфолио", en: "Learning portfolio" } as L,
      completed: { kk: "Аяқталған", ru: "Завершено", en: "Completed" } as L,
      current: { kk: "Қазір оқып жатырмын", ru: "Изучаю сейчас", en: "In progress" } as L,
      extracurricular: { kk: "Сыныптан тыс іс-шаралар", ru: "Внеучебная деятельность", en: "Extracurricular activities" } as L,
    },
    experience: {
      eyebrow: { kk: "Тәжірибе", ru: "Опыт", en: "Experience" } as L,
      title: {
        kk: ["Жұмыс ", "тәжірибесі", "."],
        ru: ["Опыт ", "работы", "."],
        en: ["Work ", "experience", "."],
      } as Heading,
      intro: {
        kk: "Нақты жұмыс, нақты мерзімдер - алдымен контент авторы, кейін ментор ретінде.",
        ru: "Настоящая работа с настоящими дедлайнами - сначала как автор контента, затем как ментор.",
        en: "Real work with real deadlines - first as a content creator, then as a mentor.",
      } as L,
      present: { kk: "қазір", ru: "н.в.", en: "present" } as L,
    },
    skills: {
      eyebrow: { kk: "Техникалық дағдылар", ru: "Технические навыки", en: "Technical skills" } as L,
      title: {
        kk: ["Мен ", "үйреніп", " жүрген технологиялар."],
        ru: ["Технологии, которые я ", "изучаю", "."],
        en: ["What I'm ", "learning", " & building with."],
      } as Heading,
      intro: {
        kk: "Бұл - университетте және фронтенд бағдарламасында оқып жүрген технологиялар. Әр жобамен бірге осы бағыттарда өсіп келемін.",
        ru: "Это технологии, которые я изучаю в университете и на фронтенд-программе. С каждым проектом я расту в каждом из этих направлений.",
        en: "These are the technologies I've studied or am actively learning through university and my frontend program - I'm growing in each of them, one project at a time.",
      } as L,
      status: {
        Practicing: { kk: "Жаттығудамын", ru: "Практикую", en: "Practicing" } as L,
        "Using in coursework": { kk: "Оқуда қолданамын", ru: "Использую в учёбе", en: "Using in coursework" } as L,
        Studying: { kk: "Үйренудемін", ru: "Изучаю", en: "Studying" } as L,
      },
    },
    projects: {
      eyebrow: { kk: "Жобалар", ru: "Проекты", en: "Projects" } as L,
      title: {
        kk: ["Мен ", "жасаған", " жобалар."],
        ru: ["Проекты, которые я ", "создаю", "."],
        en: ["Things I'm ", "building", "."],
      } as Heading,
      intro: {
        kk: "Университеттегі командалық жұмыстар, жеке жобалар және оқу тапсырмалары. Бұл жинақ менімен бірге өсіп келеді.",
        ru: "Командные университетские проекты, личные проекты и учебные работы. Эта коллекция растёт вместе со мной.",
        en: "University team work, personal projects and coursework. This collection grows as I do.",
      } as L,
      github: { kk: "GitHub", ru: "GitHub", en: "GitHub" } as L,
      demo: { kk: "Демо", ru: "Демо", en: "Live demo" } as L,
      tech: { kk: "Қолданылған технологиялар", ru: "Использованные технологии", en: "Technologies used" } as L,
      preview: { kk: "Жобаның көрінісі", ru: "Превью проекта", en: "Preview of" } as L,
    },
    creative: {
      eyebrow: { kk: "Шығармашылық портфолио", ru: "Творческое портфолио", en: "Creative portfolio" } as L,
      title: {
        kk: ["", "Студиялық", " қырым."],
        ru: ["", "Студийная", " сторона."],
        en: ["The ", "studio", " side."],
      } as Heading,
      intro: {
        kk: "2020 жылдан бері видео монтаждаймын - аниме мен манга эдиттері, Alight Motion сабақтары, басқа эдиторларға арналған transition пактар және Kaspi-ге арналған өнім видеолары. Ырғақты, таймингті және ұсақ детальдарды сезінуді осы жерде үйрендім.",
        ru: "Я монтирую видео с 2020 года - аниме- и манга-эдиты, уроки по Alight Motion, наборы переходов для других эдиторов и продуктовые видео для Kaspi. Именно здесь я научилась чувствовать ритм, тайминг и детали.",
        en: "I've been editing videos since 2020 - anime and manga edits, Alight Motion tutorials, transition packs for other editors, and product videos for Kaspi. It's where I learned rhythm, timing and attention to detail.",
      } as L,
      analytics: { kk: "Нақты аналитика", ru: "Реальная аналитика", en: "Real analytics" } as L,
      analyticsNote: {
        kk: "Деректер 2026 жылғы желтоқсандағы жағдай бойынша, платформалардың ашық статистикасынан алынды.",
        ru: "Данные на декабрь 2026 года, из открытой статистики платформ.",
        en: "Figures as of December 2026, from each platform's public statistics.",
      } as L,
      gumroadTitle: { kk: "Gumroad дүкені", ru: "Магазин на Gumroad", en: "Gumroad store" } as L,
      gumroadPeriod: {
        kk: "2025 ж. шілде - 2026 ж. желтоқсан",
        ru: "июль 2025 - декабрь 2026",
        en: "July 2025 - December 2026",
      } as L,
      trafficSources: { kk: "Келушілер көзі", ru: "Источники посетителей", en: "Where visitors come from" } as L,
      selected: { kk: "Таңдаулы жұмыстар", ru: "Избранные работы", en: "Selected work" } as L,
      all: { kk: "Барлығы", ru: "Все", en: "All" } as L,
      filter: { kk: "Санат бойынша сүзу", ru: "Фильтр по категориям", en: "Filter work by category" } as L,
      watch: { kk: "Көру ↗", ru: "Смотреть ↗", en: "Watch ↗" } as L,
      store: { kk: "Дүкенге өту ↗", ru: "В магазин ↗", en: "Visit store ↗" } as L,
      addLink: { kk: "Сілтеме қосу", ru: "Добавить ссылку", en: "Add link" } as L,
      toolkit: { kk: "Құралдар", ru: "Инструменты", en: "Toolkit" } as L,
      dream: { kk: "Арманым - келесі үйренетінім:", ru: "Мечта - освоить следующим:", en: "Dream to learn next:" } as L,
      software: { kk: "Мен жұмыс істейтін монтаж бағдарламалары", ru: "Программы для монтажа, в которых я работаю", en: "Editing software I work with" } as L,
    },
    journey: {
      eyebrow: { kk: "Шығармашылық жолым", ru: "Мой творческий путь", en: "My creative journey" } as L,
      title: {
        kk: ["Алғашқы эдиттен ", "алғашқы коммитке", " дейін."],
        ru: ["От первого эдита до ", "первого коммита", "."],
        en: ["From first edit to ", "first commit", "."],
      } as Heading,
    },
    hobbies: {
      eyebrow: { kk: "Хобби", ru: "Хобби", en: "Hobbies" } as L,
      title: {
        kk: ["Кодтан ", "тыс", "."],
        ru: ["За пределами ", "кода", "."],
        en: ["Beyond ", "code", "."],
      } as Heading,
      intro: {
        kk: "Оқу мен монтаждан бос уақытта не істегенді ұнатамын.",
        ru: "Чем я люблю заниматься, когда не учусь и не монтирую.",
        en: "What I enjoy when I'm not studying or editing.",
      } as L,
      listen: { kk: "Spotify-да тыңдау ↗", ru: "Слушать в Spotify ↗", en: "Listen on Spotify ↗" } as L,
      drawingAlt: { kk: "Менің суретім", ru: "Мой рисунок", en: "My drawing" } as L,
    },
    findMe: {
      eyebrow: { kk: "Әлеуметтік желілер", ru: "Соцсети", en: "Social" } as L,
      title: {
        kk: ["Мені ", "интернеттен", " табыңыз."],
        ru: ["Найдите меня в ", "сети", "."],
        en: ["Find me ", "online", "."],
      } as Heading,
    },
    contact: {
      eyebrow: { kk: "Байланыс", ru: "Контакты", en: "Contact" } as L,
      title: {
        kk: ["Бірге бірдеңе ", "жасайық", "."],
        ru: ["Давайте создадим что-то ", "вместе", "."],
        en: ["Let's make something ", "together", "."],
      } as Heading,
      intro: {
        kk: "Мен тағылымдамаларға, junior frontend позицияларына, студенттік жобаларға және шығармашылық серіктестікке ашықпын. Бірге жұмыс істегіңіз келсе немесе жай сәлем айтқыңыз келсе - жазыңыз.",
        ru: "Я открыта для стажировок, junior frontend-позиций, студенческих проектов и творческих коллабораций. Если хотите поработать вместе или просто поздороваться - напишите мне.",
        en: "I'm open to internships, junior frontend roles, student projects and creative collaborations. If you'd like to work together or just say hi, I'd love to hear from you.",
      } as L,
      formTitle: { kk: "Хат жазу", ru: "Написать письмо", en: "Send a message" } as L,
      name: { kk: "Атыңыз", ru: "Ваше имя", en: "Your name" } as L,
      email: { kk: "Email-іңіз", ru: "Ваш email", en: "Your email" } as L,
      emailCard: { kk: "Электрондық пошта", ru: "Электронная почта", en: "Email" } as L,
      message: { kk: "Хабарлама", ru: "Сообщение", en: "Message" } as L,
      namePh: { kk: "Мысалы: Айгерім", ru: "Например: Айгерим", en: "e.g. Alex" } as L,
      messagePh: {
        kk: "Сәлем, Динара! Мен ... туралы жазып отырмын",
        ru: "Привет, Динара! Пишу по поводу ...",
        en: "Hi Dinara, I'm writing about ...",
      } as L,
      send: { kk: "Пошта қолданбасында ашу", ru: "Открыть в почтовом приложении", en: "Open in my email app" } as L,
      sendHint: {
        kk: "Хат сіздің пошта қолданбаңызда ашылады - сайт ешқандай деректі сақтамайды.",
        ru: "Письмо откроется в вашем почтовом приложении - сайт не сохраняет никаких данных.",
        en: "The message opens in your own email app - this site doesn't store anything.",
      } as L,
      errRequired: { kk: "Бұл өрісті толтырыңыз.", ru: "Заполните это поле.", en: "Please fill in this field." } as L,
      errEmail: {
        kk: "Дұрыс email енгізіңіз, мысалы: name@mail.com",
        ru: "Введите корректный email, например: name@mail.com",
        en: "Enter a valid email, e.g. name@mail.com",
      } as L,
      errShort: {
        kk: "Хабарлама кемінде 10 таңбадан тұруы керек.",
        ru: "Сообщение должно содержать не менее 10 символов.",
        en: "Your message should be at least 10 characters.",
      } as L,
      errLong: {
        kk: "Хабарлама 1000 таңбадан аспауы керек.",
        ru: "Сообщение не должно превышать 1000 символов.",
        en: "Your message must be 1000 characters or fewer.",
      } as L,
      success: {
        kk: "Дайын! Пошта қолданбаңыз ашылуы керек. Ашылмаса, хатты тікелей мына мекенжайға жіберіңіз:",
        ru: "Готово! Должно открыться ваше почтовое приложение. Если оно не открылось, напишите напрямую на:",
        en: "Done! Your email app should open now. If it doesn't, write directly to:",
      } as L,
      noEmail: {
        kk: "Email жақында қосылады. Әзірге LinkedIn немесе Telegram арқылы жазыңыз.",
        ru: "Email скоро появится. Пока напишите мне в LinkedIn или Telegram.",
        en: "Email is coming soon. For now, please message me on LinkedIn or Telegram.",
      } as L,
      location: { kk: "Орналасуы", ru: "Местоположение", en: "Location" } as L,
      privacyTitle: { kk: "Құпиялылық", ru: "Конфиденциальность", en: "Privacy" } as L,
      privacy: {
        kk: "Бұл сайтта cookie, трекер немесе аналитика жоқ. Ол тек таңдаған тіліңіз бен түс режимін (жарық/қараңғы) өз браузеріңізде есте сақтайды. Байланыс формасы деректерді серверге жібермейді және сақтамайды - ол тек сіздің пошта қолданбаңызды ашады. Мен тек өзім бөлісуге дайын ақпаратты жариялаймын: жеке куәлік нөмірлері, мекенжай, телефон нөмірі және бағалар мұнда жоқ.",
        ru: "На этом сайте нет cookie, трекеров и аналитики. Он лишь запоминает выбранный язык и цветовую тему (светлую/тёмную) в вашем браузере. Форма связи ничего не отправляет и не хранит на сервере - она просто открывает ваше почтовое приложение. Я публикую только ту информацию, которой готова делиться: здесь нет номеров документов, адреса, телефона и оценок.",
        en: "This site has no cookies, trackers or analytics. It only remembers your language and colour-theme (light/dark) choice in your own browser. The contact form doesn't send or store anything on a server - it simply opens your email app. I publish only what I'm comfortable sharing: no ID numbers, home address, phone number or grades.",
      } as L,
    },
  },

  footer: {
    sections: { kk: "Бөлімдер", ru: "Разделы", en: "Sections" } as L,
    elsewhere: { kk: "Желіде", ru: "В сети", en: "Elsewhere" } as L,
    built: {
      kk: "React, TypeScript және Tailwind CSS көмегімен, AI көмекшісімен (Claude) жасалды.",
      ru: "Сделано на React, TypeScript и Tailwind CSS с помощью AI-ассистента (Claude).",
      en: "Built with React, TypeScript and Tailwind CSS, with help from an AI assistant (Claude).",
    } as L,
  },
};
