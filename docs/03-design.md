# T3 — Software design and UML

## 1. Sitemap

The site is a single page with anchored sections. Every section is reachable from the navbar (desktop ≥ 1280 px)
or the menu button (mobile/tablet). The language switcher is in the navbar on every screen size.

```
/  (index.html, ?lang=kk|ru|en)
├── #top          Hero — greeting, role, tagline, CTA buttons, social icons
├── #about        About — story, quick facts, languages, future plans
├── #education    Education — KBTU + major, high school, achievements, learning portfolio,
│                 EPAM × Astana Hub course, extracurricular activities
├── #experience   Work experience — creator/editor (2021–now), JUZ40 ONLINE mentor (2025–2026)
├── #skills       Technical skills — 4 groups with learning status
├── #projects     Projects — Kesh, Smart Study, Kazakhstan History, this portfolio, University Management System (OOP, Java)
├── #creative     Creative portfolio — audience, real analytics, filterable video gallery, toolkit
├── #journey      Creative journey timeline (2020 → today)
├── #hobbies      Hobbies — music, drawing, anime, manhwa, other hobbies
├── #find-me      Find me online — 7 profiles
└── #contact      Contact — validated form (mailto), location, GitHub/LinkedIn/Telegram, privacy statement
    footer        Section links, socials, AI-assistance note
```

## 2. Low-fidelity wireframes

**Desktop (1440 px)**
```
┌──────────────────────────────────────────────────────────────────────────┐
│ dinara ディナラ   About Education Experience Skills Projects …  [ҚАЗ|РУС|ENG] │
├──────────────────────────────────────────────────────────────────────────┤
│ ● Almaty · KBTU                         ┌──────────────────────────────┐ │
│ HI, I'M                                 │ ● ● ●        portfolio.project│ │
│ DINARA.        (gradient)               │ const dinara = { … }          │ │
│ Role                                    │ CODE ▭▭ ▭▭▭                   │ │
│ Tagline                                 │ EDIT ▭▭▭ ▭▭▭▭  | playhead      │ │
│ [Explore my work] [Connect]             └──────────────────────────────┘ │
│ (yt)(tt)(ig)(gh)(in)                     [speech bubble: コード × 編集]   │
├══════════ scrolling ribbon: Frontend ✦ アニメ ✦ React ✦ … ═══════════════┤
│ 01 私について About                                                         │
│ ┌ portrait ┐  Big first paragraph                                         │
│ │  Dt      │  paragraph · paragraph                                       │
│ └ facts 2×2┘  [Languages card] [Future plans card]                        │
│ 02 Education:  [ KBTU — major, year, grant ][ High school ]               │
│                [ Altyn Belgi ][ Grant ]                                    │
│                [ Learning portfolio: completed | in progress ]            │
│                [ EPAM course ][ Extracurricular activities ]              │
│ … Experience cards · Skills 2×2 · Projects 2-col · Creative · Journey …   │
│ 10 Contact: [ form: name / email / message / send ] [ location ]          │
│                                                     [ GitHub ][LinkedIn]   │
│                                                     [ Telegram ][Privacy]  │
└──────────────────────────────────────────────────────────────────────────┘
```

Since FR-13 (iteration 3) a sun/moon theme button sits next to the language switcher on every screen size.

**Mobile (390 px)**
```
┌──────────────────────────┐
│ dinara  [ҚАЗ|РУС|ENG] [≡]│  ≡ opens full-width list of 8 sections
├──────────────────────────┤
│ ● Almaty · KBTU          │
│ HI, I'M                  │
│ DINARA.                  │
│ Role / tagline           │
│ [Explore my work]        │
│ [Connect]                │
│ (icons wrap)             │
│ ┌ editor visual ┐        │
├══ ribbon ════════════════┤
│ Sections stacked in one  │
│ column; cards full width;│
│ gallery filters scroll   │
│ horizontally; form full  │
│ width; buttons ≥ 44 px.  │
└──────────────────────────┘
```

## 3. UML diagrams (editable Mermaid source)

Sources: [`diagrams/sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd),
[`diagrams/component-diagram.mmd`](diagrams/component-diagram.mmd), [`diagrams/use-case.mmd`](diagrams/use-case.mmd).
GitHub renders the blocks below automatically; the report contains the same diagrams rendered.

### 3.1 Sequence diagram — switching language

```mermaid
sequenceDiagram
    autonumber
    actor V as Visitor
    participant LS as LanguageSwitcher
    participant LP as LanguageProvider (React context)
    participant ST as localStorage
    participant DOM as document / URL
    participant UI as Sections (useLang → t())

    V->>DOM: Opens https://<site>/?lang=ru
    DOM->>LP: detectInitialLang()
    LP->>DOM: read ?lang
    alt ?lang is kk | ru | en
        DOM-->>LP: "ru"
    else no / invalid param
        LP->>ST: getItem("dinara-portfolio-lang")
        ST-->>LP: saved language or null
        Note over LP: fallback → browser language → "kk"
    end
    LP->>UI: lang = "ru" (context value)
    UI-->>V: Page rendered in Russian
    V->>LS: Clicks "ҚАЗ"
    LS->>LP: setLang("kk")
    LP->>DOM: html lang="kk", document.title, meta description
    LP->>ST: setItem("dinara-portfolio-lang", "kk")
    LP->>DOM: history.replaceState(?lang=kk) — no reload
    LP->>UI: re-render with t(value) = value.kk
    UI-->>V: Same scroll position, Kazakh text
```

### 3.2 Component diagram

```mermaid
classDiagram
    direction LR
    class App {
      +LanguageProvider
      +Page()
    }
    class LanguageProvider {
      -lang: Lang
      +setLang(l: Lang)
      +t(value: L) string
    }
    class ui {
      <<i18n/ui.ts>>
      meta, common, hero, nav, sections, footer
    }
    class DataFiles {
      <<src/data/*.ts>>
      profile, education, experience,
      skills, projects, creative,
      hobbies, socials, navigation
    }
    class Navbar
    class LanguageSwitcher
    class ThemeToggle {
      +applyTheme(theme)
      -saveTheme(theme) on click only
    }
    class SectionHeading {
      +index, jp, eyebrow: L, heading: Heading, intro?: L
    }
    class Sections {
      <<sections/*.tsx>>
      Hero, About, Education, Experience, Skills,
      Projects, Creative, Journey, Hobbies,
      FindMeOnline, Contact
    }
    class ContactForm {
      -values, errors, status
      +validate(values) Errors
      +onSubmit() mailto
    }
    class Cards {
      <<components>>
      ProjectCard, VideoCard, SocialIconRow, BrandIcon, Button
    }
    class LiveBackground {
      canvas: snow, stars, shooting stars
    }
    App *-- LanguageProvider
    App *-- Navbar
    App *-- Sections
    App *-- LiveBackground
    Navbar *-- LanguageSwitcher
    Navbar *-- ThemeToggle
    Sections *-- SectionHeading
    Sections *-- Cards
    Sections *-- ContactForm
    LanguageSwitcher ..> LanguageProvider : setLang()
    Sections ..> LanguageProvider : useLang().t()
    Sections ..> DataFiles : reads content {kk,ru,en}
    Sections ..> ui : reads labels {kk,ru,en}
    LanguageProvider ..> ui : title / description
```

## 4. Architecture

- **Type:** static single-page application (SPA). Vite compiles React + TypeScript into plain HTML, CSS and JS in `dist/`, which InfinityFree serves as static files. No server code, no database.
- **Layers:**
  1. **Content** — `src/data/*.ts` (personal content) and `src/i18n/ui.ts` (interface text). Every visitor-facing string is an `L = { kk, ru, en }` object, so a missing translation is a TypeScript error.
  2. **State** — `LanguageProvider` (React context) holds the current language and exposes `t(value)`.
  3. **Presentation** — `src/sections/*` (one component per section) built from reusable `src/components/*`.
  4. **Style** — Tailwind CSS v4 utilities + design tokens in `src/index.css` (`@theme`).
- **Navigation:** anchor links (`#about`, …) with smooth scrolling; `IntersectionObserver` highlights the active section; mobile menu with `aria-expanded`, closes on Escape or selection.
- **Language switching:** see the sequence diagram. Priority: `?lang=` URL parameter → saved choice → browser language → Kazakh. Switching updates `<html lang>`, `document.title`, the meta description and the URL via `history.replaceState` — no reload, no lost scroll position.
- **Storage:** only `localStorage["dinara-portfolio-lang"]` and, once the visitor presses the sun/moon button, `localStorage["dinara-portfolio-theme"]` (wrapped in `try/catch` so blocked storage doesn't break the page). No cookies, no server storage.
- **Contact:** client-side validation (`validate()` in `Contact.tsx`) → `mailto:` link opens the visitor's email app.

## 5. Design decisions and trade-offs

| # | Decision | Alternatives | Why / trade-off |
|---|---|---|---|
| D1 | **React + TypeScript + Vite SPA**, built to static files | Plain HTML/CSS/JS; PHP pages on InfinityFree | + reusable components, type-checked translations, fast build. − Needs JavaScript; larger first download (~160 KB gzipped JS) than plain HTML. |
| D2 | **Client-side i18n with typed `{kk, ru, en}` objects in one page** | Three separate HTML pages (`/kk/`, `/ru/`, `/en/`); i18n library (i18next) | + instant switching without reload, one source of truth, compiler catches missing languages, no extra dependency. − Search engines see one URL (mitigated with `?lang=`); all three languages are downloaded at once (text only, small). |
| D3 | **`mailto:` contact form** with validation | PHP `mail()` on InfinityFree; third-party form service (Formspree) | + no server, no stored personal data, no third-party account, works on free hosting (InfinityFree blocks `mail()`). − Requires the visitor to have an email app; delivery isn't confirmed by the site. |
| D4 | **Self-hosted fonts via @fontsource; Rubik for KZ/RU headings** | Google Fonts CDN; one font for all languages | + works offline, no third-party requests (privacy); Rubik contains every Kazakh letter. − Japanese decorative font adds files; mitigated by dropping legacy `.woff` copies (983 → 149 build files). |
| D5 | **Canvas background, paused when hidden, disabled for reduced motion** | Video background; heavy WebGL | + "live" anime atmosphere at low cost. − Some CPU use on old phones (petal count reduced below 640 px). |

## 6. Reused components and licences

| Package | Use | Licence |
|---|---|---|
| react, react-dom | UI library | MIT |
| vite, @vitejs/plugin-react | Build tool | MIT |
| typescript | Type checking | Apache-2.0 |
| tailwindcss, @tailwindcss/vite | Styling | MIT |
| framer-motion | Scroll-reveal and layout animations | MIT |
| lucide-react | UI icons | ISC |
| simple-icons | Brand logos | CC0-1.0 |
| @fontsource/dela-gothic-one, rubik, inter, jetbrains-mono | Fonts | SIL OFL 1.1 |

All other code was generated with an AI assistant (Claude) from the owner's requirements and reviewed/edited by the owner. Project licence: MIT (see `LICENSE`); personal content © Dinara Turarbekova.
