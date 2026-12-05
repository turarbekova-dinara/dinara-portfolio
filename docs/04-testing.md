# T6 — Testing, security and quality

## 1. How tests were run

| Type | Tool | When |
|---|---|---|
| Static checks | `npm run build` (TypeScript strict `tsc -b` + Vite build) | Every change |
| Automated end-to-end tests | `tests/smoke_test.py` (Playwright, headless Chromium) — 21 tests | Local build: 3–5 Dec 2026 · Hosted site https://dinara-turarbekova.freedev.app: 5 Dec 2026, **21/21 pass** |
| Overflow / layout scan | Playwright script checking every element at 360 px in KZ/RU/EN | 3 Dec 2026 |
| Accessibility checks | Tests T13, T14, T16, T21 + WCAG contrast ratios recalculated for both themes (agentic review R1, R3) | 5 Dec 2026 (a Lighthouse audit was not run for this release) |
| Manual browser tests | Chrome (macOS), Safari (macOS, during the user test), Chrome on an Android phone | 5 Dec 2026, hosted site |
| User test | One other person completes 5 tasks (section 5) | 5 Dec 2026 · 5/5 tasks completed, ≈5 min |

Run the automated suite yourself:
```bash
npm run build && npm run preview           # terminal 1
pip install playwright && playwright install chromium
python tests/smoke_test.py                 # terminal 2 (local)
python tests/smoke_test.py https://dinara-turarbekova.freedev.app/   # hosted site
```

## 2. Requirements traceability

| AC | Requirement(s) | Test | How it is checked | Result (local) | Result (hosted, 5 Dec) |
|---|---|---|---|---|---|
| AC-01 | FR-02, FR-03 | T01 | Click РУС → `<html lang>`, `<h1>` and title change, no reload | ✅ Pass | ✅ Pass |
| AC-02 | FR-04 | T02 | Reload without `?lang` keeps Russian (localStorage) | ✅ Pass | ✅ Pass |
| AC-03 | FR-04 | T03 | Open `?lang=en` → English | ✅ Pass | ✅ Pass |
| AC-04 | FR-01 | T04 | Hero shows name, role, two CTA links | ✅ Pass | ✅ Pass |
| AC-05 | FR-05, NFR-04 | T05 | Education visible; page contains no "UNT" and no score-like fraction (e.g. nn/50) | ✅ Pass | ✅ Pass |
| AC-06 | FR-07, NFR-05 | T06 | All `target=_blank` links have `noopener`; no empty `href`; missing links rendered disabled | ✅ Pass (2 disabled) | ✅ Pass |
| AC-07 | FR-08 | T07 | Filter "Anime edits" → 1 card, `aria-pressed=true` | ✅ Pass | ✅ Pass |
| AC-08 | FR-08, NFR-04 | T08 | Creative section shows public counts, no "$" | ✅ Pass | ✅ Pass |
| AC-09 | FR-10, NFR-03 | T09 | Empty submit → 3 errors (`role=alert`), focus on Name | ✅ Pass | ✅ Pass |
| AC-10 | FR-03, FR-10 | T10 | Invalid email in Kazakh → «Дұрыс email енгізіңіз…» | ✅ Pass | ✅ Pass |
| AC-11 | FR-10, NFR-04 | T11 | Valid submit → no POST request; mailto opens, confirmation shown | ✅ Pass | ✅ Pass |
| AC-12 | NFR-01, FR-11 | T12 | 360 px: `scrollWidth` = 360; menu opens → Projects → closes, scrolls | ✅ Pass | ✅ Pass (after D-10 fix) |
| AC-13 | NFR-03 | T13 | First Tab stop = "Skip to content" | ✅ Pass | ✅ Pass |
| AC-14 | NFR-03 | T14 | 0 unnamed links/buttons; icon label localized (RU) | ✅ Pass | ✅ Pass |
| AC-15 | NFR-04 | T15 | Privacy statement present in kk/ru/en | ✅ Pass | ✅ Pass |
| — | NFR-03 | T16 | All images have `alt`; exactly one `<h1>` | ✅ Pass | ✅ Pass |
| — | NFR-08 | T17 | Each of the 18 Kazakh letters (Ә ә Ғ ғ Қ қ Ң ң Ө ө Ұ ұ Ү ү Һ һ І і) renders in the heading font, not a fallback | ✅ Pass (after D-07 fix) | ✅ Pass |
| — | NFR-08 | T18 | No console / page errors during the run | ✅ Pass | ✅ Pass |
| AC-16 | FR-13 | T19 | Theme toggle switches, persists after reload, switches back | ✅ Pass | ✅ Pass |
| AC-15 | NFR-04 | T20 | First visit stores no theme in `localStorage` (agentic review R2) | ✅ Pass | ✅ Pass |
| AC-09 | NFR-03 | T21 | Leaving one field shows only that field's error, no screen-reader alerts before submit (review R6) | ✅ Pass | ✅ Pass |
| — | NFR-05 | M01 | Hosted URL opens with 🔒 HTTPS; `http://` redirects to `https://` | — | ✅ 🔒 padlock in Chrome (macOS, Android) and Safari |
| — | NFR-08 | M02 | Kazakh letters display correctly on the hosted site (UTF-8) | — | ✅ (T17 on the hosted site + Kazakh screenshots) |
| — | NFR-08 | M03 | Safari + Firefox desktop: switch language, open menu, submit form | — | ✅ Safari (user test: language, menu, form) · Firefox not tested |
| — | NFR-01 | M04 | Real phone: all sections readable, no sideways scroll | — | ✅ Android phone; found D-08 (forced dark mode), fixed |
| — | NFR-06 | M05 | Lighthouse Performance / Accessibility / Best Practices scores recorded | — | Not run for this release |
| — | NFR-05 | M06 | Unknown path (e.g. `/abc`) → returns to home page, no server error | — | ✅ home page opens (`ErrorDocument 404 /index.html`) |

**Automated result: 21 / 21 passed locally and 21 / 21 on the hosted site (5 Dec 2026).** Raw output of an earlier local run: see section 6.

## 3. Defects found and fixed

| ID | Found by | Defect | Fix | Verified by |
|---|---|---|---|---|
| D-01 | Visual review (screenshot) | Marquee ribbon made the page wider than the screen (horizontal scroll) | Wrapped the ribbon in an `overflow-hidden` container; `overflow-x: clip` on `<html>` | Layout scan, T12 |
| D-02 | Visual review | Mobile menu links changed the URL hash but didn't scroll | Close menu first, then scroll with `scrollIntoView` | Manual + T12 |
| D-03 | Visual review | Kazakh letters (ә, қ, ң, ұ…) rendered in a fallback font because Dela Gothic One lacks them | Kazakh/Russian headings switched to another font (see D-07); body text Inter; Japanese decorations keep Dela | T17 |
| D-04 | Overflow scan at 360 px | «Динарамын.» and long Kazakh words overflowed headings; skill cards wider than screen | Responsive `clamp()` font sizes, `overflow-wrap`, `min-width: 0` on flex/grid children | Overflow scan, T12 |
| D-05 | Overflow scan | Gumroad numbers ("22 009") overflowed their boxes on phones | Smaller mobile font and padding | Overflow scan |
| D-06 | Test T07 (first run) | Test counted cards before the exit animation finished | Test waits 1.5 s after filtering (not a site bug) | T07 |
| D-07 | Visual review of «Көкпекті», «Сүйікті» (4 Dec) | The replacement font **Unbounded** also lacked ә ғ қ ң ө ұ ү һ — but T17 still **passed**, because it only checked that the font file loaded, not that the letters exist in it (a weak AI-written test) | Checked glyph coverage of 9 fonts with fontTools; switched KZ/RU headings to **Rubik** (all 18 Kazakh letters); rewrote T17 to measure each Kazakh letter on a canvas and fail if any falls back | New T17 |
| D-08 | Owner's phone on the live site (5 Dec) | Mobile browser "auto dark mode" repainted the beige/gold text dark brown, so the hero name and logo were barely visible | Declared `color-scheme: only dark` (meta + CSS) so the browser leaves the colours alone; switches to `only light` in the light theme | Manual re-check on phone |
| D-09 | Screenshot review of the new light theme (5 Dec) | Speech bubble text in the hero became invisible (cream on white) because it used theme tokens on a fixed white background | Bubble uses fixed dark-on-cream colours in both themes | T19 + screenshots |
| D-10 | T12 on the **hosted** site (5 Dec): 18/19 | Mobile menu link to Projects stopped 786 px short. Locally it passed; on the slower hosted network content above the section was still loading during the smooth scroll and pushed the target down | `scrollToId` re-checks the position after 0.8 s and 1.6 s and corrects it; T12 waits 3 s | T12 re-run on hosted site |

## 4. Security and dependability review

| Area | Status |
|---|---|
| HTTPS | Enforced by `public/.htaccess` (301 redirect); check 🔒 on the hosted site (M01) |
| Input validation | Contact form validates required fields, email format, 10–1000 characters; values are only URL-encoded into a `mailto:` link, never inserted as HTML (React escapes all text) |
| Secret handling | No API keys, tokens or passwords exist in the project; `.gitignore` excludes `node_modules`, `dist` |
| Authentication | Not used (out of scope), so no login page and no credentials in `04_Demo.txt` |
| External links | `rel="noopener noreferrer"` on every new-tab link (T06) |
| Security headers | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` in `.htaccess` |
| Graceful failure | `localStorage` access wrapped in `try/catch`; missing links/email show "coming soon" states; unknown paths fall back to `index.html` |
| Third-party requests | None at runtime except thumbnails if YouTube video links are added; fonts are self-hosted |
| Backup | Source in GitHub (`turarbekova-dinara/dinara-portfolio`) + local copy; release tagged `v1.0` |
| Dependencies | `npm audit`: 0 vulnerabilities (3 Dec 2026) |

## 5. Manual user test (with another person)

Tester: a classmate, 18 years old (named only as "classmate" for privacy; she agreed to the test) · Device: laptop, Safari on macOS, live site https://dinara-turarbekova.freedev.app · Date: 5 Dec 2026 · Total time: about 5 minutes for all tasks.

The tester got the tasks without help and was only observed. Screenshots of each step are in the report (the email address she typed into the form is hidden).

| # | Task given to the tester | Success? | Comment / problem |
|---|---|---|---|
| 1 | Switch the site to Russian | ✅ | Found the ҚАЗ / РУС / ENG switch at once; the title and all texts changed |
| 2 | Find which university Dinara studies at and her major | ✅ | Opened "Education" from the menu: KBTU, Information Systems |
| 3 | Find the projects and open one of them | ✅ | Used "Projects" in the menu; read the Kesh and Smart Study cards |
| 4 | Send a message through the contact form | ✅ | Filled in name, email and message; the confirmation with the email address appeared |
| 5 | Switch the site to the light theme | ✅ | Used the sun/moon button next to the language switch |

Tester's feedback (her words, translated from Kazakh): *"It's the most beautiful website of all the ones my friends have made."* She did not get stuck on any task.

Changes made after the user test: none were needed. Observation recorded: the tester only used the top menu, never the mobile layout - the mobile layout is covered by automated test T12 on the hosted site and by a manual check on the owner's phone.

## 6. Raw automated output (local build, 4 Dec 2026)

```
PASS  T01  AC-01 FR-02/03   lang=ru, h1='Привет, я Динара.'
PASS  T02  AC-02 FR-04      reload without ?lang keeps Russian
PASS  T03  AC-03 FR-04      ?lang=en → English
PASS  T04  AC-04 FR-01      name, role, 2 CTA buttons
PASS  T05  AC-05 NFR-04     no exam scores published
PASS  T06  AC-06 NFR-05     noopener ok, empty href=0, disabled buttons=2
PASS  T07  AC-07 FR-08      1 item(s) after filter
PASS  T08  AC-08 NFR-04     public counts only, no $
PASS  T09  AC-09 FR-10      3 errors, focus on 'name'
PASS  T10  AC-10 FR-03      'Дұрыс email енгізіңіз, мысалы: name@mail'
PASS  T11  AC-11 NFR-04     no POST requests; message: 'Дайын! Пошта қолданбаңыз ашылуы керек. А'
PASS  T12  AC-12 NFR-01     scrollWidth=360, menu closed=True, projects top=92px
PASS  T13  AC-13 NFR-03     first focus: 'Skip to content'
PASS  T14  AC-14 NFR-03     unnamed=0, 'YouTube @kirs1ein (откроется в новой вкладке)'
PASS  T15  AC-15 NFR-04     privacy text present in kk/ru/en
PASS  T16  NFR-03           imgs without alt=0, h1=1
PASS  T17  NFR-08           h1 font: Rubik, letters missing: ''
PASS  T18  NFR-08           0 console/page errors

18/18 tests passed
```
