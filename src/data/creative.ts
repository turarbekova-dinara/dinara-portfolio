import type { L } from "../i18n/types";
import type { CreativeCategory, CreativeWork, JourneyStep } from "./types";

/**
 * ─────────────────────────────────────────────
 *  CREATIVE PORTFOLIO (video work)
 *  url - link to the ORIGINAL video (Share → Copy link).
 *  YouTube video links get their thumbnail automatically.
 * ─────────────────────────────────────────────
 */

export const categoryLabels: Record<CreativeCategory, L> = {
  anime: { kk: "Аниме эдиттер", ru: "Аниме-эдиты", en: "Anime edits" },
  manga: { kk: "Манга эдиттер", ru: "Манга-эдиты", en: "Manga edits" },
  tutorials: { kk: "Монтаж сабақтары", ru: "Уроки монтажа", en: "Editing tutorials" },
  shortform: { kk: "Қысқа видеолар", ru: "Короткие видео", en: "Short-form videos" },
  product: { kk: "Өнім видеолары", ru: "Продуктовые видео", en: "Product videos" },
  social: { kk: "Әлеуметтік желі контенті", ru: "Контент для соцсетей", en: "Social media content" },
  store: { kk: "Цифрлық өнімдер", ru: "Цифровые продукты", en: "Digital products" },
};

export const creativeWorks: CreativeWork[] = [
  {
    title: { kk: "Twitch shake сабағы", ru: "Урок: twitch shake", en: "Twitch shake tutorial" },
    category: "tutorials",
    platform: "youtube",
    url: "https://youtu.be/DcwYOMGEl1g?si=vlXr1nY0cVNqZxia",
    thumbnail: "",
    views: { kk: "177K қаралым", ru: "177K просмотров", en: "177K views" },
    note: { kk: "Alight Motion сабағы", ru: "Урок по Alight Motion", en: "Alight Motion tutorial" },
    isPlaceholder: false,
  },
  {
    title: { kk: "TikTok тренд эдиттері - пресет", ru: "Трендовые эдиты TikTok - пресет", en: "Popular TikTok trend edits - preset base" },
    category: "tutorials",
    platform: "youtube",
    url: "https://youtu.be/rfMdjX8fC6Q?si=D2u2n8vmFGg-rBvg",
    thumbnail: "",
    views: { kk: "174K қаралым", ru: "174K просмотров", en: "174K views" },
    note: { kk: "Alight Motion пресеті", ru: "Пресет Alight Motion", en: "Alight Motion preset" },
    isPlaceholder: false,
  },
  {
    title: { kk: "+20 transition пак", ru: "Набор из 20 переходов", en: "+20 transition pack" },
    category: "tutorials",
    platform: "youtube",
    url: "https://youtu.be/k1f4OVW-LkQ?si=nuLYsxfc-2xvf1nx",
    thumbnail: "",
    views: { kk: "152K қаралым", ru: "152K просмотров", en: "152K views" },
    note: { kk: "XML / Alight Motion сілтемесі", ru: "XML / ссылка Alight Motion", en: "XML / Alight Motion link" },
    isPlaceholder: false,
  },
  {
    title: { kk: "TikTok-тағы аниме эдиттер", ru: "Аниме-эдиты в TikTok", en: "Anime edits on TikTok" },
    category: "anime",
    platform: "tiktok",
    url: "https://vt.tiktok.com/ZSspcc8nT/",
    thumbnail: "",
    views: { kk: "2.9M-ға дейін", ru: "до 2.9M просмотров", en: "up to 2.9M views" },
    note: { kk: "Қысқа вертикал эдиттер", ru: "Короткие вертикальные эдиты", en: "Short vertical edits" },
    isPlaceholder: false,
  },
  {
    title: { kk: "Манга мен манхва рилстері", ru: "Рилсы по манге и манхве", en: "Manga & manhwa reels" },
    category: "manga",
    platform: "instagram",
    url: "https://www.instagram.com/share/_fz8kEvDO",
    thumbnail: "",
    views: { kk: "1M-ға дейін", ru: "до 1M просмотров", en: "up to 1M views" },
    note: { kk: "Панельдер, типографика, қозғалыс", ru: "Панели, типографика, движение", en: "Panels, typography & motion" },
    isPlaceholder: false,
  },
  {
    title: { kk: "Transition пактар дүкені", ru: "Магазин наборов переходов", en: "Transition packs store" },
    category: "store",
    platform: "other",
    url: "https://kirs1ein.gumroad.com",
    thumbnail: "",
    views: { kk: "19 өнім", ru: "19 продуктов", en: "19 products" },
    note: { kk: "Gumroad · XML пресеттер", ru: "Gumroad · XML-пресеты", en: "Gumroad · XML presets" },
    isPlaceholder: false,
  },
];

/** Public channel + store analytics (no revenue - it is private). */
export const analytics = {
  youtube: [
    { value: "42.7K", label: { kk: "жазылушы", ru: "подписчиков", en: "subscribers" } as L },
    { value: "6.2M", label: { kk: "қаралым", ru: "просмотров", en: "total views" } as L },
    { value: "238", label: { kk: "видео", ru: "видео", en: "videos" } as L },
    { value: "2021", label: { kk: "арна ашылған жыл", ru: "год создания канала", en: "channel started" } as L },
  ],
  gumroad: {
    products: 19,
    sales: 94,
    views: 22009,
    sources: [
      { name: "YouTube", views: 16908 },
      { name: { kk: "Тікелей / мессенджер", ru: "Прямые / мессенджеры", en: "Direct / messengers" } as L, views: 3189 },
      { name: { kk: "Дүкен беті", ru: "Страница магазина", en: "Store page" } as L, views: 553 },
    ],
  },
};

/** Real facts shown above the gallery. */
export const creativeHighlights = [
  { value: "2020", label: { kk: "монтажды бастадым", ru: "начала монтировать", en: "Started editing" } as L },
  { value: "100K+", label: { kk: "жалпы аудитория", ru: "общая аудитория", en: "Combined audience" } as L },
  { value: "94", label: { kk: "Gumroad сатылымы", ru: "продажи на Gumroad", en: "Gumroad sales" } as L },
  { value: "~3", label: { kk: "ай Funimate демеушілігі", ru: "мес. спонсорства Funimate", en: "months Funimate sponsorship" } as L },
];

/** MY CREATIVE JOURNEY (timeline) */
export const journey: JourneyStep[] = [
  {
    marker: { kk: "2020", ru: "2020", en: "2020" },
    jp: "始まり",
    title: { kk: "Монтаждың басталуы", ru: "Начало монтажа", en: "Started video editing" },
    text: {
      kk: "Мектепте оқып жүргенде алғаш рет видео редакторды ашып, сүйікті аниме мен мангама қысқа эдиттер жасай бастадым.",
      ru: "Ещё в школе я впервые открыла видеоредактор и начала делать короткие эдиты по любимым аниме и манге.",
      en: "Still at school, I opened a video editor for the first time and started making short edits of the anime and manga I loved.",
    },
  },
  {
    marker: { kk: "2021", ru: "2021", en: "2021" },
    jp: "成長",
    title: { kk: "Шеберлікті шыңдау", ru: "Оттачиваю мастерство", en: "Learning the craft" },
    text: {
      kk: "YouTube арнамды аштым және Alight Motion, CapCut, VN, YouCut пен Funimate-те transition, эффект, типографика мен қозғалысты үйрендім.",
      ru: "Запустила YouTube-канал и осваивала переходы, эффекты, типографику и анимацию в Alight Motion, CapCut, VN, YouCut и Funimate.",
      en: "Launched my YouTube channel and learned transitions, effects, typography and motion in Alight Motion, CapCut, VN, YouCut and Funimate.",
    },
  },
  {
    marker: { kk: "Өсу", ru: "Рост", en: "Creative growth" },
    jp: "創作",
    title: { kk: "Аудитория жинау", ru: "Своя аудитория", en: "Building an audience" },
    text: {
      kk: "Аниме мен манга эдиттерін, монтаж сабақтарын және қысқа видеоларды жасап, YouTube, TikTok және Instagram-да қауымдастық жинадым.",
      ru: "Создавала аниме- и манга-эдиты, уроки монтажа и короткие видео и собрала сообщество в YouTube, TikTok и Instagram.",
      en: "Created anime and manga edits, editing tutorials and short-form content, and grew a community across YouTube, TikTok and Instagram.",
    },
  },
  {
    marker: { kk: "Funimate & Kaspi", ru: "Funimate & Kaspi", en: "Funimate & Kaspi" },
    jp: "協力",
    title: { kk: "Демеушілік және коммерциялық жұмыс", ru: "Спонсорство и коммерческие заказы", en: "Sponsorship & commercial work" },
    text: {
      kk: "Funimate-пен ~3 ай демеушілік серіктестікте болдым, Kaspi.kz үшін өнім видеоларын жасадым және Gumroad-та өз пактарымның дүкенін аштым.",
      ru: "Около трёх месяцев сотрудничала с Funimate по спонсорству, делала продуктовые видео для Kaspi.kz и открыла магазин своих наборов на Gumroad.",
      en: "Collaborated with Funimate through a ~3-month sponsorship, created product videos for Kaspi.kz, and opened a Gumroad store with my own packs.",
    },
  },
  {
    marker: { kk: "Қазір", ru: "Сейчас", en: "Present day" },
    jp: "今",
    title: { kk: "Код пен шығармашылық", ru: "Код и творчество", en: "Code meets creativity" },
    text: {
      kk: "KBTU-де IT мамандығында оқып, фронтенд-әзірлемеге назар аударамын - монтаждан алған ырғақ пен детальды сезінуді цифрлық өнімдерге қолданамын.",
      ru: "Учусь на IT в KBTU и фокусируюсь на фронтенд-разработке - переношу чувство ритма и деталей из монтажа в цифровые продукты.",
      en: "Studying IT at KBTU and focusing on frontend development - bringing an editor's eye for rhythm and detail into digital products.",
    },
  },
];
