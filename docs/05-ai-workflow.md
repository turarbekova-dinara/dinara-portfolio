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
| E10b | 5 Dec 2026 | Implementation (new feature) + debugging | "Where is the mode button? Let's add it now" (after the deploy); earlier: "light mode is not visible" with phone screenshots | Light theme by re-pointing the colour tokens under `data-theme="light"`, sun/moon toggle with localStorage and a pre-paint script, canvas snow turns into brown specks, test T19 | Hard-coded dark gradients and white text broke in light mode (speech bubble text invisible); phone forced-dark mode repainted beige text | Replaced hard-coded colours with tokens, kept white text only on caramel buttons, declared `color-scheme` | Screenshots desktop 1440 / mobile 360, 19/19 tests |
| E11 | *(date)* | Agentic review | See section 3 | *(fill)* | *(fill)* | *(fill)* | *(fill)* |

*(Add your own later exchanges here — e.g. filling TODOs, fixes after the user test, deployment problems.)*

## 3. Agentic code review

Open the project in VS Code → Copilot Chat → **Agent** mode, and paste this prompt (it gives the agent the context it needs):

```text
You are reviewing my personal portfolio website for a university Software Engineering assignment (TSIS #01).
Read AGENTS.md and docs/01-requirements.md first. Stack: React 19 + TypeScript + Vite + Tailwind CSS v4.
Content is in src/data and src/i18n (every text is { kk, ru, en }); UI is in src/sections and src/components.

Review the code against:
1. the requirements FR-01..FR-12 and NFR-01..NFR-08 in docs/01-requirements.md,
2. security (input validation, external links, secrets, .htaccess),
3. accessibility (WCAG 2.1 AA: labels, focus, aria, contrast, reduced motion),
4. maintainability (duplication, naming, component size, typing).

Do NOT change any files. Return a numbered list of findings. For each: file + line, severity
(high/medium/low), what is wrong, why it matters, and a concrete suggested fix.
```

Then verify **every** important finding yourself and record your decision:

| # | Agent finding (summary) | Decision | Reason & evidence (what you checked) | Change / commit |
|---|---|---|---|---|
| R1 | | ✅ Accepted | | |
| R2 | | ✅ Accepted | | |
| R3 | | ✅ Accepted | | |
| R4 | | ✏️ Corrected (accepted with a different fix) | | |
| R5 | | ❌ Rejected | | |

Typical examples of a **rejected** suggestion: adding a heavy i18n library (adds dependency, our typed objects already catch missing translations — see design decision D2), or a PHP mail script (InfinityFree free plan blocks `mail()` — see D3).
