# T1 — Requirements baseline and Agile plan

**Project:** Vibe-coded personal website · **Owner:** Dinara Turarbekova · **Course:** Software Engineering, KBTU · TSIS #01

## 1. Target audience and user goals

| Audience | Goal on the site |
|---|---|
| Course teacher & teaching assistants | Check that the site meets TSIS #01: three languages, required content, quality, deployment |
| Internship / junior frontend recruiters | Quickly understand who I am, my education, skills, projects and how to contact me |
| Classmates & creative community | See my video work, channels and creative journey |
| Kazakh- or Russian-speaking visitors | Read everything in their own language |

## 2. Scope, constraints, risks, exclusions

**In scope:** one responsive single-page website with 10 sections, a three-language switcher (KZ/RU/EN),
a validated contact form (opens the visitor's email app), public channel analytics, privacy statement.

**Constraints**
- Free hosting only: InfinityFree subdomain over HTTPS; no paid hosting, domains or subscriptions.
- Static files only (InfinityFree serves HTML/CSS/JS; the free plan blocks PHP `mail()`).
- Individual work; the student is responsible for every claim and line of code.
- Deadline: 6 December 2026, 23:59.

**Risks**
| ID | Risk | Mitigation |
|---|---|---|
| R1 | Publishing private data (grades, IDs, revenue, customer emails) | Content classification in `02-privacy-ethics.md`; no grades/revenue in data files |
| R2 | Poor or untranslated KZ/RU text | All strings typed as `{kk, ru, en}`; manual review by the owner (native Kazakh/Russian speaker) |
| R3 | AI fabricates facts about the owner | Data files reviewed by owner; unknown facts left as `TODO`, never invented |
| R4 | Hosting limitations (InfinityFree) | Static build with relative paths; tested after upload |
| R5 | Copyright (anime characters, fonts, icons) | No character images; open-licensed fonts/icons listed in README |

**Exclusions:** authentication, database, server-side code, cookies/analytics, blog/CMS.

## 3. Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The home (hero) section shows a short introduction, name, role and buttons to explore work and to contact. |
| FR-02 | The site offers a language selector (ҚАЗ / РУС / ENG) visible in the navigation bar on every screen size. |
| FR-03 | All essential content, navigation labels, buttons, form labels, validation messages and page metadata exist in Kazakh, Russian and English. |
| FR-04 | The selected language is remembered on reload and can be set by the `?lang=kk|ru|en` URL parameter. |
| FR-05 | The Education section presents KBTU, major, previous high school, achievements, a learning portfolio (completed and current subjects) and extracurricular activities. |
| FR-06 | The Experience section lists work experience with dates in the selected language. |
| FR-07 | The Projects section shows real projects with description, technologies, and GitHub / demo links when safe to publish. |
| FR-08 | The Creative section shows channel statistics, public analytics and a filterable gallery of video work linking to the originals. |
| FR-09 | The Hobbies section presents hobbies (music, drawing, anime, manhwa, books). |
| FR-10 | The Contact section provides a form with client-side validation that opens the visitor's email app, plus professional links and a privacy statement. |
| FR-11 | Navigation links scroll to each section; the current section is highlighted; a mobile menu is available below 1280 px. |
| FR-12 | Future study and career plans are presented in the About section. |
| FR-13 | A sun/moon button in the header switches between the dark (default) and a light colour theme; the choice is remembered on the device. |

## 4. Non-functional requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scroll and readable layout at 360, 768, 1024 and 1440 px widths. |
| NFR-02 | Usability | A visitor reaches any section in ≤ 2 clicks/taps from any position; language switch never resets the scroll position. |
| NFR-03 | Accessibility | Semantic landmarks, one `<h1>`, `alt` on all images, visible keyboard focus, labelled form fields, `aria-*` on custom controls, reduced-motion support; target WCAG 2.1 AA contrast for body text. |
| NFR-04 | Privacy | No cookies, trackers or analytics; only the language choice and - after the visitor presses the theme button - the colour theme are stored in `localStorage`; no grades, IDs, phone, address, revenue or customer data published. |
| NFR-05 | Security | Served over HTTPS; external links use `rel="noopener noreferrer"`; no secrets in the repository; form input is validated and never injected as HTML. |
| NFR-06 | Performance | Production build is minified; fonts are self-hosted and split by unicode range; animations pause when the tab is hidden. |
| NFR-07 | Maintainability | Content separated from presentation (`src/data`, `src/i18n`); TypeScript strict; reusable components; documented in README and AGENTS.md. |
| NFR-08 | Compatibility | Works in current Chrome, Safari and Firefox on desktop and mobile; UTF-8; Kazakh letters display correctly. |

## 5. User stories and acceptance criteria

**US-01 — Choose my language.** As a Kazakh-speaking visitor I want to switch the site to Kazakh so that I can read it comfortably.
- **AC-01** Given I am on any section, when I press **ҚАЗ**, then all visible text, the page title and `<html lang>` change to Kazakh without a page reload.
- **AC-02** Given I chose Russian, when I reload the page, then the site opens in Russian.
- **AC-03** Given a link with `?lang=en`, when I open it, then the site opens in English.

**US-02 — Understand who Dinara is.** As a recruiter I want a short introduction and education details so that I can judge fit in under a minute.
- **AC-04** Given I open the site, when the first screen loads, then I see name, role, a one-sentence introduction and two call-to-action buttons.
- **AC-05** Given I open Education, then I see KBTU, the major, the previous high school, achievements and a list of completed and current subjects — and no grades.

**US-03 — See real work.** As a recruiter I want to see real projects with links so that I can check the code.
- **AC-06** Given I open Projects, when a project has a repository or demo, then the button opens it in a new tab; when a link is missing, the button is disabled and marked "soon".

**US-04 — Explore creative work.** As a visitor interested in editing I want to filter the video work so that I see one category at a time.
- **AC-07** Given I am in the Creative section, when I press a category filter, then only items of that category remain and the pressed filter is marked `aria-pressed="true"`.
- **AC-08** Given the analytics panel, then it shows only public statistics (subscribers, views, products, sales count, traffic sources) and no revenue.

**US-05 — Contact Dinara safely.** As a visitor I want to send a message without creating an account so that contacting is easy and private.
- **AC-09** Given I submit the form with an empty field, then a localized error appears under that field and focus moves to the first invalid field.
- **AC-10** Given I enter an invalid email, then I see "Enter a valid email" in the current language.
- **AC-11** Given all fields are valid, when I submit, then my email app opens with subject and body pre-filled and nothing is sent to any server.

**US-06 — Use the site on my phone.** As a mobile visitor I want a readable layout and menu so that I can navigate with one hand.
- **AC-12** Given a 360–390 px wide screen, then there is no horizontal scrolling and the menu button opens a list of all sections; choosing one closes the menu and scrolls there.

**US-07 — Navigate with a keyboard or screen reader.** As a visitor using assistive technology I want accessible controls so that I can use every feature.
- **AC-13** Given I press Tab on page load, then the first focusable element is "Skip to content", and all controls show a visible focus ring.
- **AC-14** Given an icon-only link, then it has an accessible name in the current language.

**US-08 — Trust the information.** As the teacher I want to know what data is published and why so that privacy rules are respected.
- **AC-16** Given any page, when the visitor presses the theme button, then the light theme applies, the choice survives a reload, and pressing again returns to dark; the button has a translated label.
- **AC-15** Given the Contact section, then a privacy statement explains storage (language only), the form behaviour and what is intentionally not published.

## 6. Prioritized backlog

| Priority | Item | Linked IDs | Status |
|---|---|---|---|
| P1 | Three-language system + switcher | FR-02, FR-03, FR-04, US-01 | Done (iteration 2) |
| P1 | Required content: education, high school, subjects, future plans, privacy statement | FR-05, FR-12, AC-05, AC-15 | Done (4 Dec, owner details added) |
| P1 | Remove grades / exam scores | NFR-04 | Done (iteration 2) |
| P1 | Deploy to InfinityFree over HTTPS | NFR-05, T8 | Done 5 Dec - https://dinara-turarbekova.freedev.app |
| P3 | Light / dark theme toggle (owner request after launch) | FR-13, AC-16 | Done (iteration 3, 5 Dec) |
| P2 | Work experience section | FR-06 | Done (iteration 2) |
| P2 | Contact form with validation + public email | FR-10, AC-09..AC-11 | Done (iteration 2; email added 4 Dec) |
| P2 | Real analytics panel | FR-08, AC-08 | Done (iteration 2) |
| P2 | Hobbies section | FR-09 | Done (4 Dec) — no playlist link by owner's choice |
| P3 | Own drawings gallery, project screenshots | FR-09, FR-07 | To do |
| P3 | Exact video links for the gallery | FR-08 | To do |

## 7. Iterations and checkpoint changes

| Iteration | Dates | What was built | What changed after review |
|---|---|---|---|
| 1 — First version | 2 Dec 2026 | React + Vite + Tailwind single-page portfolio generated from the initial prompt; light editorial theme; English only. | Owner asked for an anime/manga style with deep violet and blue colours and a live background → full visual redesign; real social links and statistics added. |
| 2 — TSIS alignment | 3 Dec 2026 | Requirements baseline; KZ/RU/EN i18n; new sections (Experience, Hobbies, learning portfolio, languages, future plans, privacy); grades removed; contact form; AGENTS.md and docs. | TSIS brief review showed: three languages mandatory, grades must not be published, InfinityFree hosting required. |
| 3 — Launch | 4–6 Dec 2026 | Owner fills remaining personal details; deploy to InfinityFree; tests on the hosted site; manual user test; agentic review; reflection. Owner asked for a light-mode button after seeing the live site → FR-13 added. | Mobile browser forced-dark mode repainted the beige text (defect D-08) → `color-scheme` declared. Hosted-site test found D-10 (mobile scroll). Agentic review: 9 findings accepted, 2 corrected, 1 rejected; user test 5/5 tasks. |
