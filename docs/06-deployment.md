# T8 — Deployment, launch evidence and reflection

## 1. Deploy to InfinityFree (free, HTTPS)

**Do not buy anything.** Use a free InfinityFree subdomain.

1. **Account:** go to <https://www.infinityfree.com> → *Register* (enable 2FA if offered).
2. **Create account / subdomain:** *Create Account* → choose a free subdomain, e.g. `dinara-turarbekova.free.nf`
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
   Re-run the automated tests against it: `python tests/smoke_test.py https://<your-subdomain>/`.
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

## 3. Launch evidence (fill in)

| Item | Value |
|---|---|
| Public URL (HTTPS) | https://… |
| Final commit | `…` (tag `v1.0`) |
| Launch date | … December 2026 |
| Screenshots | desktop KZ / RU / EN, mobile KZ / RU / EN, 🔒 padlock, InfinityFree file manager |
| Hosting limitations noticed | … |

## 4. `04_Demo.txt` template

```
Software Engineering — TSIS #01 — Turarbekova Dinara

Public URL (HTTPS): https://<your-subdomain>/
Repository: https://github.com/turarbekova-dinara/dinara-portfolio
Final commit: <short hash> (tag v1.0)
Languages: Kazakh, Russian, English (switcher in the top bar; ?lang=kk|ru|en)
Login / test credentials: not applicable — the site has no authentication.
Vibe-coding assistant: Claude (Anthropic), model <name shown in the app>

Known limitations:
- Contact form opens the visitor's email app (mailto); it does not send email from the server.
- Creative gallery cards link to channel/profile pages where exact video links are not yet added.
- InfinityFree free SSL/“security check” page may appear on the first visit.
```

## 5. Reflection (400–600 words) — write it yourself

Suggested structure (your own words, your own experience):
1. **First prompt → launch:** what the first AI version looked like and how it changed (redesign, real data, three languages, TSIS alignment).
2. **What you verified yourself:** facts and links, translations (especially Kazakh), tests you ran, the agent's review findings, hosted-site checks.
3. **Where AI was wrong or risky:** e.g. derived links, a broken TikTok link, Kazakh letters in the wrong font, overflow on phones, suggestions you rejected and why.
4. **Engineering lessons:** requirements and acceptance criteria first, separating content from code, privacy decisions (no grades/revenue).
5. **Remaining limitations and the next improvement:** e.g. exact video links, real screenshots, a backend contact form, more automated tests.
