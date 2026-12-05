# T7 — AI workflow and agentic review

**Vibe-coding platform / assistant:** Claude (Anthropic) in the claude.ai app, model shown in the app: *Claude Opus 5.5* *(check the model name visible in your chat and correct it here if different)*.
Free plan / no paid subscription bought for this assignment: *(confirm)*.
Second agent for the code review: *GitHub Copilot Agent in VS Code (or another assistant — fill in)*.

> **For 03_AI_Evidence.pdf:** copy the **exact prompts and complete responses** of the exchanges below from the chat
> (open the chat → copy each message), paste them into a document under these headings, and add your evaluation
> ("what I accepted / changed / why"). The summaries below are the index for that PDF.

## 1. Context engineering used

Instead of vague prompts, each request gave the assistant:
- **Requirements:** the full written brief (`initial-prompt.txt`: who I am, sections, design rules, tech stack, "do not invent" rules) and later the TSIS #01 PDF.
- **Repository map:** the assistant created and then kept `src/data`, `src/i18n`, `src/sections`, `src/components`; `AGENTS.md` now documents it for any future agent.
- **Constraints:** no fake facts, no fake statistics, no grades, free hosting only, three languages, accessibility.
- **Relevant files / evidence:** screenshots of my real YouTube, TikTok, Instagram, Gumroad, LinkedIn and GitHub pages so real numbers and links were used instead of invented ones.

## 2. AI exchange log (≥ 6 meaningful exchanges)

| # | Date | Phase | My prompt (summary) | Output used | Problems found | Changes I made / asked for | How I verified |
|---|---|---|---|---|---|---|---|
| E1 | 2 Dec 2026 | Planning + implementation | Full brief (`initial-prompt.txt`): build a React + TS + Vite + Tailwind portfolio with hero, about, education, skills, projects, creative portfolio, journey, socials, contact; no invented facts/links | Complete first version (light editorial theme), data files separated from components, README | Social URLs were *derived* from my handles; projects were placeholders; English only | Kept structure; later replaced placeholders with real data | `npm run build`, local preview, assistant's screenshots |
| E2 | 2 Dec 2026 | Review / explanation | Asked for the run/edit instructions in Kazakh | Kazakh step-by-step guide (npm install / dev, where to edit) | — | — | Ran `npm run dev` in VS Code |
| E3 | 2 Dec 2026 | Refactoring (design) | Redesign in anime/manga/Japanese style, dark violet + blue, live background; attached screenshots of my real profiles, Gumroad and GitHub | Night-sky redesign (canvas stars, sakura petals, speed lines), real follower counts, real links, real projects (Kesh, Kazakhstan History site, Data Analysis Labs) | Video cards link to channel pages, not exact videos; one TikTok link in my YouTube bio was wrong | Kept design; customer emails from the Gumroad screenshot were intentionally **not** used | Opened each link; compared numbers with my profiles |
| E4 | 3 Dec 2026 | Planning (gap analysis) | Uploaded the TSIS #01 PDF: "what do I need to do? can we add music, anime, manhwa, drawing, languages, work experience, analytics, email contact, real projects?" | Gap list: three languages mandatory, InfinityFree hosting, high school, subjects, privacy statement, AGENTS.md; advice to remove exam scores (grades) and revenue | — | Accepted all; agreed to remove UNT scores | Re-read the PDF pages 7, 10, 25, 32 |
| E5 | 3 Dec 2026 | Repository setup | "How do I create the repo?" (screenshot of github.com/new) | Exact git commands; advice to move the project out of iCloud | — | Created `turarbekova-dinara/dinara-portfolio`, first commit `7ca0e9c` | Repo visible on GitHub |
| E6 | 3 Dec 2026 | Implementation | "Let's do TSIS" | KZ/RU/EN i18n system (typed `{kk, ru, en}`), language switcher, new sections (Experience, Hobbies, learning portfolio, languages, future plans), validated mailto contact form, privacy statement, AGENTS.md, docs/ | Some details unknown (school, email, lists) → left as `TODO` instead of invented | I fill in the TODOs myself | Read every data file |
| E7 | 3 Dec 2026 | Testing + debugging | (same session) assistant ran Playwright tests and screenshots in 3 languages | `tests/smoke_test.py` (18 tests), overflow scan | Found D-01…D-06 (Kazakh letters in fallback font, mobile overflow, test timing) | KZ/RU font changed; responsive headings; 983 → 149 build files | 18/18 tests pass; screenshots |
| E8 | 4 Dec 2026 | Implementation + debugging | Sent my real details: email, major (Information Systems), school, subjects, languages, future plans, anime/manhwa, hobbies, Kaspi freelance, Juz40 history curator, Zhasyl El | All TODOs filled in 3 languages; hobbies section completed | My UNT score was **not** published (TSIS: no grades); SE and ML kept as "in progress" because the courses are still running; school spelling «Көкпекті» used; found D-07: the KZ heading font had no Kazakh letters and the test had falsely passed | Font → Rubik; T17 rewritten | fontTools glyph check + new T17; 18/18 pass |
| E9 | 4 Dec 2026 | Refactoring (content) | "Remove Data Analysis Labs, show my OOP project instead" (screenshot of the repo) | Project card replaced with the University Management System (Java) | Assistant described it from the repo's commit messages only; it is a team project (fork), so no individual claims were made | — | Checked the card text against the repository |
| E10 | 4 Dec 2026 | Refactoring (design) | "Add my photo; make the style darker with snow falling, keep the violet tint"; also: After Effects as a learning goal | Darker palette, canvas snow (two depth layers) instead of sakura petals, styled photo frame with fallback, After Effects in the toolkit | First snow looked like blurry bokeh; Kazakh hero name broke mid-word in the wider font | Smaller flakes, smaller hero font | Screenshots desktop/mobile, 18/18 tests |
| E10a | 4 Dec 2026 | Refactoring (design) | "ұнамады олай керек емес… артқы фонды қара и бежовый қоңырлау стилге ауыстыршы фиолетвыйды алып" (I don't like the violet photo filter; switch the whole style to black + beige/brown, remove violet) | Every violet/blue colour mapped to a warm palette, colour tokens renamed (caramel, beige, umber…), photo shown in natural colours | Old token names ("violet", "blue") would have confused anyone reading the code | Accepted; later made the photo frame square and smaller | Screenshots before/after, 18/18 tests |
| E10c | 5 Dec 2026 | Debugging (deployed site) | "жарық мод көрінбейтін сиақты" (+ two phone screenshots of the live site) | Diagnosed the phone browser's forced dark mode; added `color-scheme: only dark` (defect D-08) | My own message actually meant "there is no light-mode button" - the assistant misunderstood it first, then admitted the mistake and offered FR-13 | Kept the fix; asked for a light theme next (E10b) | Re-checked on the phone after re-upload |
| E10b | 5 Dec 2026 | Implementation (new feature) + debugging | "Where is the mode button? Let's add it now" (after the deploy); earlier: "light mode is not visible" with phone screenshots | Light theme by re-pointing the colour tokens under `data-theme="light"`, sun/moon toggle with localStorage and a pre-paint script, canvas snow turns into brown specks, test T19 | Hard-coded dark gradients and white text broke in light mode (speech bubble text invisible); phone forced-dark mode repainted beige text | Replaced hard-coded colours with tokens, kept white text only on caramel buttons, declared `color-scheme` | Screenshots desktop 1440 / mobile 360, 19/19 tests |
| E10d | 5 Dec 2026 | Testing + debugging (hosted) | Screenshot of the hosted test run: **18/19**, T12 failed (`projects top=786px`) | Explained that slower hosted loading pushed the section down during smooth scroll (D-10); re-check of the scroll position + longer wait in T12 | The fix was later found by the review agent to pull the page back if the visitor scrolls (R5) | Accepted, then corrected after the review | Hosted re-run: 19/19, later 21/21 |
| E11 | 5 Dec 2026 | Agentic review | Prompt in section 3 (Claude Code, Opus 5.5, separate session; Copilot Free failed while its licence was provisioned) | 12 findings with file/line, severity and fix | Two HIGH issues I had missed: light-theme gold text failed WCAG contrast, and the privacy statement became untrue after the theme toggle was added | 9 accepted, 2 corrected, 1 rejected (section 3) | Re-calculated contrast myself, reproduced the form bug, `git status` clean after review, 21/21 tests |


## 3. Agentic code review

**Tool:** Claude Code v2.1.337 (model Opus 5.5) in the VS Code terminal, a **separate session** that had not seen the chat in which the site was built. (GitHub Copilot Free was tried first, but its licence was still being provisioned and every request failed - see E11.) The agent ran in auto mode; afterwards `git status` showed that it had changed no files. Full prompt and answer: `docs/agentic-review.txt` (exported with `/export`).

Prompt (exact):

```text
You are reviewing my personal portfolio website for a university Software Engineering assignment (TSIS #01).
Read AGENTS.md and docs/01-requirements.md first. Stack: React 19 + TypeScript + Vite + Tailwind CSS v4.
Content is in src/data and src/i18n (every text is { kk, ru, en }); UI is in src/sections and src/components.
The site is deployed at https://dinara-turarbekova.freedev.app (InfinityFree, static files + public/.htaccess).

Review the code against:
1. the requirements FR-01..FR-13 and NFR-01..NFR-08 in docs/01-requirements.md,
2. security (input validation, external links, secrets, public/.htaccess),
3. accessibility (WCAG 2.1 AA: labels, focus, aria, colour contrast in BOTH dark and light theme, reduced motion),
4. maintainability (duplication, naming, component size, typing).

Do NOT change any files. Return a numbered list of at least 6 findings.
For each: file + line, severity (high/medium/low), what is wrong, why it matters, and a concrete suggested fix.
```

The agent returned **12 findings** (2 high, 6 medium, 4 low) and a list of things that were already fine. Every finding was checked against the code before deciding; contrast ratios were recalculated independently with the WCAG 2.1 luminance formula.

| # | Agent finding (summary) | Decision | Reason & evidence (what I checked) | Change |
|---|---|---|---|---|
| R1 | #1 HIGH - gold text in the light theme is 3.24:1 on cream (form errors, dates, badges); AA needs 4.5:1 | ✅ Accepted | Recalculated: #b07a34 on #f6efe4 = 3.24:1 (fail). The suggested #8c5c24 gives 5.01:1 on cream and 5.36:1 on panels. Dark theme unchanged. | `--color-gold: #8c5c24` in the light theme (`src/index.css`) |
| R2 | #2 HIGH - privacy statement says only the language is stored, but the theme was written to `localStorage` on every first visit | ✅ Accepted | Confirmed: `useEffect(() => applyTheme(theme))` saved the theme on mount. This made the privacy statement (AC-15) untrue - a real ethics issue. | Theme saved only inside the button's click; privacy text updated in KZ/RU/EN; NFR-04 and design/privacy docs updated; new test **T20** |
| R3 | #3 MEDIUM - skip link is white on caramel (2.57:1 dark, 4.01:1 light) | ✅ Accepted | Recalculated 2.57:1. The first element a keyboard user meets must be readable. | Skip link uses `bg-ink text-night` (16.98:1 dark, 14.32:1 light) |
| R4 | #4 MEDIUM - `scrollIntoView({behavior:"smooth"})` and framer-motion ignore "reduce motion"; the code comment claiming otherwise was wrong | ✅ Accepted | Confirmed: the CSS media query only stops CSS animations. | `MotionConfig reducedMotion="user"` wraps the app; `scrollToId` uses `auto` when reduced motion is on |
| R5 | #5 MEDIUM - the D-10 re-check timers can pull the page back if the visitor scrolls within 1.6 s | ✅ Accepted | Confirmed by reading `links.ts`: timers were never cancelled. My own D-10 fix had introduced a new usability bug. | Timers cancelled on `wheel`, `touchstart` or `keydown`; T12 still passes |
| R6 | #6 MEDIUM - leaving one form field showed "required" under all fields, each announced as `role="alert"` | ✅ Accepted | Confirmed in `Contact.tsx`: every `onBlur` ran `validate()` on all three fields, so leaving Name also showed the Email and Message errors. | Errors shown only for touched fields; `role="alert"` only after submit; new test **T21** |
| R7 | #7 MEDIUM - no HSTS and no Content-Security-Policy in `.htaccess` | ✏️ Corrected (accepted with a different fix) | HSTS is safe and was added. A CSP needs a hash for the inline theme script and `unsafe-inline` styles for framer-motion; `vite preview` ignores `.htaccess`, so a wrong CSP could only be found on the live site and would blank it one day before the deadline. | HSTS header added now; CSP recorded as the next improvement (see reflection) |
| R8 | #8 MEDIUM - visitor text hard-coded outside i18n ("Email", "Student · Creator", Gumroad labels, "Link", YouTube handle) | ✅ Accepted | Confirmed each place; "Student · Creator" stayed English on the KZ/RU pages (FR-03, AGENTS.md rule). | Labels moved to `ui.ts` in 3 languages; handle read from `data/socials.ts` |
| R9 | #9 LOW - duplicated "link or coming-soon" logic in 6 components; Contact repeats the SectionHeading markup | ❌ Rejected (for this release) | True, but it is a refactor of 6 components with no visible effect; doing it one day before the deadline risks new bugs, and the behaviour is already covered by T06/T14. | Not changed; listed as future work in the reflection |
| R10 | #10 LOW - weak types (`Record<string,string>`, `Partial<Record>` for icons, a `!` assertion) | ✅ Accepted | Confirmed; a new platform without an icon would compile and render an invisible icon. | `Record<SkillStatus,…>`, `Record<Exclude<SocialPlatform,"linkedin">,…>`, `?? LANGS[0]` instead of `!` |
| R11 | #11 LOW - `aria-label` on a plain `<div>` and `aria-disabled` on a `<span>` have no effect | ✅ Accepted | Checked ARIA 1.2: generic elements cannot be named. | Removed both; "coming soon" added as `sr-only` text; T06 now uses a `data-link-state` attribute |
| R12 | #12 LOW - `index.html` is English while Kazakh is the default; a comment about browser languages is wrong | ✏️ Corrected | Agent suggested `lang="kk"` in the static HTML. I kept English as the deliberate no-JavaScript fallback for crawlers and link previews (the page switches to the visitor's language on load) and fixed the comment and documented the decision. | Comment in `LanguageContext.tsx` corrected; decision documented here |

**Summary:** 9 accepted, 2 corrected, 1 rejected. After the changes: `npm run build` OK, **21/21** tests pass (two new tests, T20 and T21, came from this review).
