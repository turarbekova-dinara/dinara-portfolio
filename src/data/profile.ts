import type { L } from "../i18n/types";

/**
 * ─────────────────────────────────────────────
 *  PERSONAL INFORMATION (in Kazakh / Russian / English)
 * ─────────────────────────────────────────────
 */

export const profile = {
  fullName: "Dinara Turarbekova",

  location: { kk: "Алматы, Қазақстан", ru: "Алматы, Казахстан", en: "Almaty, Kazakhstan" } as L,

  /**
   * Public contact email. Leave "" until you add it - the contact form
   * then shows a friendly "coming soon" message instead of breaking.
   */
  email: "turarbekovadinara5@gmail.com",

  /** Personal Telegram for contact (not the creator channel). */
  telegramContact: { handle: "@tt_ddina", url: "https://t.me/tt_ddina" },

  /** Photo in /public, e.g. "images/dinara.jpg". "" = monogram card. */
  photo: "images/me.jpeg",

  about: [
    {
      kk: "Мен - Алматыдағы KBTU-дің үшінші курс IT студентімін, университеттік грантпен оқимын. Күнім көбіне алгоритмдер туралы дәріс пен видео клиптерге толы таймлайн арасында өтеді - және бұл екі әлемнің ортақ тұсы көп екенін түсіндім.",
      ru: "Я - студентка третьего курса IT в KBTU в Алматы, учусь на университетском гранте. Мои дни проходят между лекциями по алгоритмам и таймлайном, полным видеоклипов, - и я поняла, что у этих двух миров гораздо больше общего, чем кажется.",
      en: "I'm a third-year IT student at KBTU in Almaty, studying on a university grant. Most days I'm somewhere between a lecture on algorithms and a timeline full of video clips - and I've learned that those two worlds have more in common than people think.",
    },
    {
      kk: "Алдымен шығармашылық келді. 2020 жылы, мектепте оқып жүргенде, алғаш рет видео редакторды ашып, аниме мен манга эдиттерін жасай бастадым. Хоббиден басталған іс аудиторияға, басқаларға арналған монтаж сабақтарына, Funimate демеушілігіне және Kaspi-ге арналған өнім видеоларына ұласты.",
      ru: "Сначала появилось творчество. В 2020 году, ещё в школе, я впервые открыла видеоредактор и начала делать аниме- и манга-эдиты. То, что началось как хобби, превратилось в аудиторию, уроки монтажа для других, спонсорство от Funimate и продуктовые видео для Kaspi.",
      en: "My creative side came first. In 2020, while I was still at school, I opened a video editor for the first time and started making anime and manga edits. What began as a hobby turned into an audience, editing tutorials for others, a sponsorship with Funimate, and product videos for Kaspi.",
    },
    {
      kk: "Монтаж маған ырғаққа, детальға және экранның арғы жағындағы адамның сезіміне мән беруді үйретті. Енді осыны бағдарламалық инженерияға алып келемін: фронтенд-әзірлемеге назар аударып, университетте және EPAM × Astana Hub AI Frontend Developer бағдарламасында оқып, алғашқы нақты жобаларымды жасап жүрмін.",
      ru: "Монтаж научил меня ценить ритм, детали и то, что чувствует человек по ту сторону экрана. Теперь я переношу это в программную инженерию: сосредоточена на фронтенд-разработке, учусь в университете и на программе EPAM × Astana Hub AI Frontend Developer и создаю свои первые настоящие проекты.",
      en: "Editing taught me to care about rhythm, detail and how something feels to the person on the other side of the screen. Now I'm bringing that into software engineering. I'm focused on frontend development, learning through my university courses and the EPAM × Astana Hub AI Frontend Developer program, and building my first real projects.",
    },
  ] as L[],

  quickFacts: [
    { label: { kk: "Қала", ru: "Город", en: "Based in" }, value: { kk: "Алматы", ru: "Алматы", en: "Almaty, KZ" } },
    { label: { kk: "Оқу", ru: "Учёба", en: "Studying" }, value: { kk: "Ақпараттық жүйелер · 3-курс", ru: "Инф. системы · 3 курс", en: "Information Systems · 3rd year" } },
    { label: { kk: "Монтаж", ru: "Монтаж", en: "Editing since" }, value: { kk: "2020 жылдан", ru: "с 2020", en: "2020" } },
    { label: { kk: "Бағыт", ru: "Фокус", en: "Focus" }, value: { kk: "Frontend", ru: "Frontend", en: "Frontend" } },
  ] as { label: L; value: L }[],

  /** Languages you speak. */
  languages: [
    { name: { kk: "Қазақ тілі", ru: "Казахский", en: "Kazakh" }, level: { kk: "Ана тілі", ru: "Родной", en: "Native" } },
    { name: { kk: "Орыс тілі", ru: "Русский", en: "Russian" }, level: { kk: "Жоғары орта (B2)", ru: "Выше среднего (B2)", en: "Upper-Intermediate (B2)" } },
    { name: { kk: "Ағылшын тілі", ru: "Английский", en: "English" }, level: { kk: "Орта (B1)", ru: "Средний (B1)", en: "Intermediate (B1)" } },
  ] as { name: L; level: L }[],

  /** Future study and career plans. */
  futurePlans: [
    {
      kk: "Кәсіби бағдарламалық инженер болу.",
      ru: "Стать профессиональным программным инженером.",
      en: "Become a professional Software Engineer.",
    },
    {
      kk: "IT индустриясында нақты жұмыс тәжірибесін жинап, маңызды жобалар жасау.",
      ru: "Получить реальный опыт в IT-индустрии и создавать значимые проекты.",
      en: "Gain real-world industry experience and build meaningful projects.",
    },
    {
      kk: "Frontend-әзірлемеде, заманауи веб-сайттар жасауда өсіп, техникалық дағдыларымды үнемі жетілдіру.",
      ru: "Развиваться во фронтенд-разработке и создании современных сайтов, постоянно улучшая технические навыки.",
      en: "Grow in frontend development and modern websites, and keep improving my technical skills.",
    },
  ] as L[],
};
