# T8 — Deployment, launch evidence and reflection

## 1. Deploy to InfinityFree (free, HTTPS)

**Do not buy anything.** Use a free InfinityFree subdomain.

1. **Account:** go to <https://www.infinityfree.com> → *Register* (enable 2FA if offered).
2. **Create account / subdomain:** *Create Account* → choose a free subdomain, (used: `dinara-turarbekova.freedev.app`)
   (avoid using your student ID — it's a private identifier) → finish setup. Activation can take a few minutes.
3. **Build the site** on your computer:
   ```bash
   npm run build
   ```
   The result is the `dist/` folder (`index.html`, `.htaccess`, `favicon.svg`, `assets/`).
4. **Upload** — open *Control Panel → Online File Manager* (or FileZilla with the FTP details from the account page):
   - open the **`htdocs`** folder; delete the default `index2.html` / placeholder files;
   - upload **the contents of `dist/`** (not the `dist` folder itself) into `htdocs`.
     Easiest: upload `dist-upload.zip` and use the file manager's *Extract*, or drag the files in FileZilla.
   - make sure the hidden file **`.htaccess`** was uploaded (enable "show hidden files").
5. **HTTPS:** *Control Panel → SSL/TLS* → request the free certificate for your subdomain → wait until it is *Active*
   (usually minutes, sometimes up to a few hours). The `.htaccess` file then redirects `http://` → `https://`.
6. **Test the public URL** (`https://…`): every language, every nav link, mobile layout, the form, the 🔒 icon.
   Re-run the automated tests against it: `python tests/smoke_test.py https://dinara-turarbekova.freedev.app/`.
   Record results in the "hosted" column of `docs/04-testing.md`.
7. Put the URL in `src/data/projects.ts` (portfolio `demoUrl`), rebuild, re-upload.

**Known InfinityFree limitations:** free SSL may take time to activate; occasional "security check" page on first visit
(normal for InfinityFree); PHP `mail()` disabled (we don't use it); daily hit limits; no custom server config beyond `.htaccess`.

## 2. Release

```bash
git add -A
git commit -m "release: v1.0 deployed to InfinityFree"
git tag -a v1.0 -m "TSIS #01 submission"
git push && git push --tags
git rev-parse --short HEAD     # ← final commit id for 04_Demo.txt
```

## 3. Launch evidence

| Item | Value |
|---|---|
| Public URL (HTTPS) | https://dinara-turarbekova.freedev.app (free InfinityFree subdomain, no student ID in the name) |
| Final commit | see `04_Demo.txt` (tag `v1.0` points to it) |
| Launch date | 5 December 2026 |
| Hosted checks | 21/21 automated tests on the public URL; manual checks on Chrome (macOS), Safari (macOS) and an Android phone; user test 5/5 |
| Screenshots | in `01_Report.pdf`: InfinityFree account, `htdocs` file manager, live site (dark/light, RU/EN), phone, test runs |
| Hosting limitations noticed | new subdomain needed a few minutes to resolve; control panel (cPanel) was "unreachable" during setup, the File Manager worked; free plan has no PHP `mail()` |

## 4. Reflection

My first prompt asked an AI assistant for a personal portfolio in React, TypeScript and Tailwind, with real projects only and no invented facts. The first usable version appeared within minutes, but it was English-only, used a light editorial design and still had placeholders where my real details should be. Turning that draft into the launched site at https://dinara-turarbekova.freedev.app took three iterations, and most of the work was not generating code but deciding, checking and correcting.

The biggest changes came from the TSIS brief and from my own taste. The brief made three languages mandatory, so every text became a `{ kk, ru, en }` object and the compiler now refuses a missing translation. It also forbids publishing grades, so I removed my exam score even though it was a good result. My own feedback changed the design three times: an anime style with violet and blue, then a darker version with falling snow, and finally the black, beige and brown palette I liked. After launch I asked for a light theme, which became requirement FR-13.

What I verified matters more than what was generated. The project has 21 automated Playwright tests mapped to acceptance criteria, and I ran them both locally and against the hosted site. Three defects taught me the most. First, a test for Kazakh letters passed while the letters were actually missing from the font: the AI-written test only checked that the font loaded. I checked glyph coverage myself, switched the heading font to Rubik and rewrote the test to measure every Kazakh letter. Second, a mobile-menu test passed locally but failed on InfinityFree, because slower loading pushed the target section down during scrolling; only testing the deployed site could reveal this. Third, on my own phone the browser's forced dark mode repainted the beige text, which I fixed by declaring the page's colour scheme.

The agentic review was the most useful check. I gave Claude Code, in a separate session that had not seen how the site was built, the requirements and asked it to review without changing files. It returned twelve findings, and two were serious problems I had missed: gold text in the new light theme failed WCAG contrast, and my privacy statement had become untrue, because the theme toggle stored a value for every visitor. It also showed that my own fix for the mobile scroll could pull the page back if the visitor scrolled. I recalculated the contrast myself, confirmed each finding in the code, accepted nine, corrected two and rejected one with reasons, and added two tests based on the findings.

A classmate then tested the live site without my help: she completed all five tasks in about five minutes and did not get stuck anywhere, so no changes were needed.

Some limitations remain. The contact form only opens the visitor's email app, because the free hosting plan cannot send mail and I did not want to store visitor data with a third-party service. The audience numbers are a manual snapshot from December 2026. A Content-Security-Policy is still missing, because it could only be tested on the live server and a mistake there would have broken the site just before the deadline.

My next improvement is to add and test that Content-Security-Policy, then merge the six copies of the "link or coming soon" logic into one reusable component. The main lesson is that AI made me faster, but the responsibility stayed with me: every claim, test and fix had to be checked before I could trust it.
