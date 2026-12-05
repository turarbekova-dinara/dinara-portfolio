# T2 — Content, privacy and ethics

## 1. Content inventory (all three languages)

Every item below exists in Kazakh (kk), Russian (ru) and English (en). Source files are in `src/data/` and `src/i18n/ui.ts`.

| Section | Content items | File | KZ | RU | EN |
|---|---|---|---|---|---|
| Meta | Page title, meta description | `i18n/ui.ts` | ✓ | ✓ | ✓ |
| Navigation | 8 nav labels, menu buttons, skip link, language names | `i18n/ui.ts` | ✓ | ✓ | ✓ |
| Hero | Greeting, name, role, tagline, 2 buttons | `i18n/ui.ts` | ✓ | ✓ | ✓ |
| About | 3 paragraphs, 4 quick facts, languages, future plans | `data/profile.ts` | ✓ | ✓ | ✓ |
| Education | KBTU, major (Information Systems), high school (Kokpekti), 2 achievements, 6 subjects, 1 course, 2 extracurriculars | `data/education.ts` | ✓ | ✓ | ✓ |
| Experience | 2 positions, 5 bullet points | `data/experience.ts` | ✓ | ✓ | ✓ |
| Skills | 4 groups, 14 skills, 3 status labels | `data/skills.ts` | ✓ | ✓ | ✓ |
| Projects | 5 projects (title, description, category) | `data/projects.ts` | ✓ | ✓ | ✓ |
| Creative | Intro, analytics labels, 6 works, 7 categories, highlights | `data/creative.ts` | ✓ | ✓ | ✓ |
| Journey | 5 steps | `data/creative.ts` | ✓ | ✓ | ✓ |
| Hobbies | Music, drawing, 5 anime, 3 manhwa (titles only), 5 other interests | `data/hobbies.ts` | ✓ | ✓ | ✓ |
| Social | 7 accounts with descriptions | `data/socials.ts` | ✓ | ✓ | ✓ |
| Contact | Form labels, placeholders, 4 validation messages, success/notice, privacy statement | `i18n/ui.ts` | ✓ | ✓ | ✓ |

Proper names (KBTU, Kaspi.kz, Funimate, JUZ40 ONLINE, tool names, anime/manhwa titles) are not translated.

## 2. Sources and owners of external items

| Item | Source | Owner / licence |
|---|---|---|
| Text content | Written by Dinara with AI assistance (Claude), reviewed by Dinara | © Dinara Turarbekova |
| Channel statistics | Public YouTube / TikTok / Instagram profile pages (Dec 2026) | Public data about the owner's own accounts |
| Gumroad analytics (products, sales count, views, sources) | Owner's own Gumroad dashboard | Owner's own data; revenue and customer data excluded |
| Platform logos (YouTube, TikTok, Instagram, Telegram, GitHub, Gumroad) | `simple-icons` npm package | CC0 1.0; brands are trademarks of their owners, used only to link to the owner's profiles |
| LinkedIn mark | Hand-drawn simple "in" SVG in `BrandIcon.tsx` | Own work; trademark of LinkedIn |
| UI icons | `lucide-react` | ISC licence |
| Fonts: Dela Gothic One, Rubik, Inter, JetBrains Mono | `@fontsource/*` packages | SIL Open Font License 1.1 |
| Background (stars, falling snow, speed lines, screentone) | Generated in code (`LiveBackground.tsx`, `index.css`) | Own work |
| Portrait photo (`public/images/me.jpeg`) | Owner's own photo, location metadata removed before publishing | © Dinara Turarbekova |
| Anime / manhwa | Titles only, no images | Titles are not copyrighted artwork |

## 3. Personal detail classification

| Detail | Class | Reason |
|---|---|---|
| Full name, city (Almaty) | Public | Needed for a professional portfolio |
| University, major, year, grant | Public | Required by TSIS; not sensitive |
| High school name and district (Kokpekti Secondary School, Kokpekti District, Abai Region) | Public | Required by TSIS; no street address |
| Altyn Belgi award | Public | Achievement, not a grade |
| UNT total and subject scores | **Omitted** | TSIS forbids publishing grades |
| Course grades / transcript | **Omitted** | TSIS rule |
| Student ID number | **Omitted** | Private identifier |
| Phone number, home address | **Omitted** | Private |
| Email (turarbekovadinara5@gmail.com) | Public | Clear contact method chosen by the owner; phone not exposed |
| Personal Telegram handle (@tt_ddina) | Public | Owner chose to publish it as a secondary contact |
| Social profiles and their public statistics | Public | Already public; owner's own accounts |
| Gumroad revenue, customer names and emails | **Omitted** | Financial and third-party personal data |
| Work experience (Kirstein, Funimate sponsorship, Kaspi freelance videos, JUZ40 ONLINE history curator), Zhasyl El programme | Public | Owner's own professional history; payment amounts omitted |
| Teammates' names (team projects, volunteering) | **Omitted** | No permission obtained; roles described without names |
| Own portrait photo | Public | Owner's choice; GPS/EXIF location removed |
| Photos of other people | **Omitted** | No permission |

## 4. Privacy and ethical risk assessment

| Risk | Example | Mitigation in this project |
|---|---|---|
| Oversharing | Exam scores, revenue or customer emails from screenshots | Removed UNT scores; analytics show only public counts; customer data never copied into the repo |
| Copyright | Using anime character images or song lyrics | Only titles are listed; all decoration is generated in code; icons/fonts are open-licensed (table above) |
| False claims | AI invents a project, award or skill level | Every claim traced to the owner; missing facts left as `TODO`; skills shown as "studying/practicing", no percentages; team projects say "team" and name the owner's role |
| Bias in generated text | AI writing in an inflated "expert" tone or gendered phrasing | Text rewritten in a student voice; Russian/Kazakh grammatical gender checked by the owner (e.g. «студентка», «я научилась») |
| Account security | Leaking tokens or hosting passwords in the repo | No secrets used; `.gitignore` excludes build output; 2FA recommended on GitHub and InfinityFree; no credentials in `04_Demo.txt` |
| Third-party data | Naming teammates or customers | Not published without permission |
| Tracking | Analytics scripts collecting visitor data | None installed; only `localStorage` keys `dinara-portfolio-lang` and `dinara-portfolio-theme` (theme saved only after the visitor presses the button; test T20) |

## 5. Contact method

The contact form validates input in the browser and then opens the **visitor's own email app** (`mailto:`) with the message pre-filled.
Nothing is transmitted to or stored on a server. A dedicated public email address is shown instead of a personal one,
and the personal phone number is not published. Alternative channels: LinkedIn and Telegram.
