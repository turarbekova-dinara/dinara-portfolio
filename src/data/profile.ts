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
   * Public contact email. Leave "" until you add it — the contact form
   * then shows a friendly "coming soon" message instead of breaking.
   */
  email: "", // ← TODO: e.g. "dinara.portfolio@gmail.com"

  /** Personal Telegram for contact (not the creator channel). */
  telegramContact: { handle: "@tt_ddina", url: "https://t.me/tt_ddina" },

  /** Photo in /public, e.g. "images/dinara.jpg". "" = monogram card. */
  photo: "",

  about: [
    {
      kk: "Мен — Алматыдағы KBTU-дің үшінші курс IT студентімін, университеттік грантпен оқимын. Күнім көбіне алгоритмдер туралы дәріс пен видео клиптерге толы таймлайн арасында өтеді — және бұл екі әлемнің ортақ тұсы көп екенін түсіндім.",
      ru: "Я — студентка третьего курса IT в KBTU в Алматы, учусь на университетском гранте. Мои дни проходят между лекциями по алгоритмам и таймлайном, полным видеоклипов, — и я поняла, что у этих двух миров гораздо больше общего, чем кажется.",
      en: "I'm a third-year IT student at KBTU in Almaty, studying on a university grant. Most days I'm somewhere between a lecture on algorithms and a timeline full of video clips — and I've learned that those two worlds have more in common than people think.",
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
    { label: { kk: "Оқу", ru: "Учёба", en: "Studying" }, value: { kk: "IT · 3-курс", ru: "IT · 3 курс", en: "IT · 3rd year" } },
    { label: { kk: "Монтаж", ru: "Монтаж", en: "Editing since" }, value: { kk: "2020 жылдан", ru: "с 2020", en: "2020" } },
    { label: { kk: "Бағыт", ru: "Фокус", en: "Focus" }, value: { kk: "Frontend", ru: "Frontend", en: "Frontend" } },
  ] as { label: L; value: L }[],

  /** Languages you speak. Edit levels as you like. */
  languages: [
    { name: { kk: "Қазақ тілі", ru: "Казахский", en: "Kazakh" }, level: { kk: "Ана тілі", ru: "Родной", en: "Native" } },
    { name: { kk: "Орыс тілі", ru: "Русский", en: "Russian" }, level: { kk: "Еркін", ru: "Свободно", en: "Fluent" } },
    // ← TODO: confirm your English level
    { name: { kk: "Ағылшын тілі", ru: "Английский", en: "English" }, level: { kk: "Жұмыс деңгейі", ru: "Рабочий уровень", en: "Working proficiency" } },
  ] as { name: L; level: L }[],

  /** Future study and career plans. */
  futurePlans: [
    {
      kk: "Frontend бағытында тағылымдамадан өтіп, junior frontend-әзірлеуші болу.",
      ru: "Пройти стажировку во фронтенде и вырасти до junior frontend-разработчика.",
      en: "Land a frontend internship and grow into a junior frontend developer.",
    },
    {
      kk: "React пен TypeScript-ті тереңірек меңгеріп, нақты пайдаланушыларға арналған өнімдер жасау.",
      ru: "Глубже освоить React и TypeScript и создавать продукты для реальных пользователей.",
      en: "Go deeper into React and TypeScript and build products for real users.",
    },
    {
      kk: "Шығармашылықты тастамай, монтаж бен дизайн тәжірибемді веб-интерфейстерге қолдану.",
      ru: "Не бросать творчество и применять опыт монтажа и дизайна в веб-интерфейсах.",
      en: "Keep creating, and bring my editing and design experience into web interfaces.",
    },
  ] as L[],
};
