# Dinara Turarbekova - Personal Portfolio (KZ · RU · EN)

Personal website of **Dinara Turarbekova**, third-year IT student at KBTU (Almaty) and digital creator.
Built for **Software Engineering - TSIS #01 "Vibe-Coded Personal Website"** through a documented AI-assisted workflow.

- **Languages:** Қазақша · Русский · English - switcher in the top bar on every screen; `?lang=kk|ru|en` links
- **Stack:** React 19, TypeScript (strict), Vite, Tailwind CSS v4, Framer Motion, Lucide icons
- **Hosting:** InfinityFree free subdomain over HTTPS (static files)
- **Live Demo:** https://dinara-turarbekova.freedev.app

## Run it

Requires [Node.js](https://nodejs.org) 20+.

```bash
npm install        # first time only
npm run dev        # → http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve dist/ → http://localhost:4173
```

Automated tests (optional, needs Python): `pip install playwright && playwright install chromium`, then
`python tests/smoke_test.py` (local preview) or `python tests/smoke_test.py https://dinara-turarbekova.freedev.app/`.

## Deploy (InfinityFree)

`npm run build` → upload the **contents** of `dist/` (including the hidden `.htaccess`) to `htdocs/` → enable free SSL.
Step-by-step: [`docs/06-deployment.md`](docs/06-deployment.md).

## Where to edit content

Every visitor-facing text is `{ kk: "…", ru: "…", en: "…" }`.

| What | File |
|---|---|
| Interface text: navigation, buttons, headings, form messages, page title | `src/i18n/ui.ts` |
| About, languages, future plans, email, photo | `src/data/profile.ts` |
| KBTU, major, high school, achievements, subjects, extracurricular | `src/data/education.ts` |
| Work experience | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Projects | `src/data/projects.ts` |
| Creative work, analytics, journey | `src/data/creative.ts` |
| Hobbies: Spotify, anime, manhwa, books, drawings | `src/data/hobbies.ts` |
| Social links | `src/data/socials.ts` |
| Colours, fonts, animations | `src/index.css` |

Empty URLs (`""`) are shown as a disabled "coming soon" state — never a broken link.
Search for `TODO` to find details still to fill in.

## Structure

```
src/
  i18n/        types.ts · LanguageContext.tsx · ui.ts
  data/        personal content (kk/ru/en)
  components/  Navbar, LanguageSwitcher, SectionHeading, ProjectCard, VideoCard, LiveBackground, …
  sections/    Hero, About, Education, Experience, Skills, Projects, Creative, Journey, Hobbies, FindMeOnline, Contact
  lib/         link helpers
public/        favicon, .htaccess (HTTPS redirect, UTF-8, security headers), images/
tests/         smoke_test.py — 18 automated end-to-end tests
docs/          engineering documentation (below)
AGENTS.md      instructions for AI coding agents
```

## Engineering documentation (TSIS #01)

| Task | Document |
|---|---|
| T1 Requirements & Agile plan | [`docs/01-requirements.md`](docs/01-requirements.md) |
| T2 Content, privacy & ethics | [`docs/02-privacy-ethics.md`](docs/02-privacy-ethics.md) |
| T3 Design & UML (Mermaid) | [`docs/03-design.md`](docs/03-design.md), [`docs/diagrams/`](docs/diagrams) |
| T4 Implementation | this repository · initial prompt: [`docs/initial-prompt.txt`](docs/initial-prompt.txt) · [`AGENTS.md`](AGENTS.md) |
| T5 Three-language experience | `src/i18n/`, all `src/data/` files |
| T6 Testing, security & quality | [`docs/04-testing.md`](docs/04-testing.md), [`tests/smoke_test.py`](tests/smoke_test.py) |
| T7 AI workflow & agentic review | [`docs/05-ai-workflow.md`](docs/05-ai-workflow.md) |
| T8 Deployment & reflection | [`docs/06-deployment.md`](docs/06-deployment.md) |

## Privacy

No cookies, trackers or analytics. Only the chosen language is stored in the visitor's `localStorage`.
The contact form opens the visitor's own email app; nothing is sent to or stored on a server.
Grades, exam scores, ID numbers, phone number, home address, revenue and customer data are intentionally not published.

## Licences and credits

- Code: [MIT](LICENSE). Personal content, texts and images © Dinara Turarbekova — not covered by the MIT licence.
- Libraries: React, Vite, Tailwind CSS, Framer Motion (MIT) · TypeScript (Apache-2.0) · lucide-react (ISC) · simple-icons (CC0-1.0).
- Fonts (SIL OFL 1.1): Dela Gothic One, Rubik, Inter, JetBrains Mono via Fontsource.
- Platform logos are trademarks of their owners and are used only to link to my own profiles.
- Built with help from an AI coding assistant (Claude, Anthropic); every requirement, claim and line of code was reviewed by me.
