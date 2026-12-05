# AGENTS.md — instructions for AI coding agents

This file tells any AI coding assistant (Claude, Copilot, Cursor, Bolt…) how to work on this repository.
Owner: **Dinara Turarbekova** (KBTU). Course: Software Engineering — TSIS #01 "Vibe-Coded Personal Website".

## 1. Scope

A single-page personal portfolio in **Kazakh, Russian and English**:
hero, about (languages, future plans), education (KBTU, high school, learning portfolio, extracurricular),
work experience, skills, projects, creative portfolio (video work + public analytics), journey, hobbies,
social links and contact (validated mailto form + privacy statement).

**Out of scope:** login/authentication, databases, server-side code, cookies, analytics/trackers,
publishing private data (ID numbers, address, phone, grades, revenue, customer data).

## 2. Commands

```bash
npm install        # install dependencies
npm run dev        # local dev server → http://localhost:5173
npm run build      # type-check (tsc -b) + production build → dist/
npm run preview    # serve dist/ → http://localhost:4173
```

Deploy = upload the **contents** of `dist/` to `htdocs/` on InfinityFree (see `docs/06-deployment.md`).

## 3. Repository map

```
src/
  i18n/          types.ts (Lang, L), LanguageContext.tsx (provider + useLang), ui.ts (all interface text)
  data/          personal content — every visitor-facing string is { kk, ru, en }
  components/    reusable UI (Navbar, LanguageSwitcher, SectionHeading, ProjectCard, VideoCard, …)
  sections/      one file per page section
  lib/links.ts   link helpers (external links, YouTube thumbnails, asset paths)
  index.css      design tokens (@theme), animations
docs/            requirements, privacy, design + UML (Mermaid), tests, AI log, deployment
public/          static files copied as-is (favicon, images)
```

## 4. Conventions

- **Content is separate from presentation.** Never hard-code visitor-facing text in components:
  add it to `src/i18n/ui.ts` (interface text) or `src/data/*.ts` (personal content) as `{ kk, ru, en }`.
- Every new string must exist in **all three languages**. Kazakh uses proper letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і).
- TypeScript strict mode; no `any`. Components are function components with hooks.
- Styling: Tailwind utilities + the tokens in `src/index.css`. Palette: warm black, beige and brown, gold accent.
- External links: use `externalLinkProps` (`target="_blank" rel="noopener noreferrer"`) and add the
  localized "(opens in a new tab)" text for screen readers.
- Empty URLs (`""`) must render a disabled "coming soon" state — never an empty `href`.
- Accessibility: semantic landmarks, one `<h1>`, `alt` on images, visible focus, `aria-*` on custom controls,
  respect `prefers-reduced-motion`.
- No copyrighted characters/artwork in images. Hobby lists contain titles only.
- Do not invent facts about the owner. If information is missing, leave a `// ← TODO` and ask.
- Keep dependencies minimal; do not add packages without a clear reason.

## 5. Acceptance criteria (summary — full list in docs/01-requirements.md)

- `npm run build` passes with zero TypeScript errors.
- Language switch (ҚАЗ / РУС / ENG) works from the navbar on every screen size; `<html lang>`, title and meta description change; the choice persists after reload and via `?lang=`.
- No horizontal scrolling at 360 px; layout works at 360, 768, 1024 and 1440 px.
- No empty `href`, no broken essential links, all images have `alt`.
- Contact form shows localized validation messages and never sends data to a server.
- No grades, ID numbers, phone, home address or revenue appear anywhere.

## 6. Workflow

1. Read the relevant files and `docs/01-requirements.md` before editing.
2. Make the smallest change that satisfies the requirement; keep IDs (FR-xx, AC-xx) in commit messages when relevant.
3. Run `npm run build`; check the page in all three languages, desktop and mobile.
4. Commit with a meaningful message, e.g. `feat(i18n): add Russian translations for contact form (FR-03)`.
