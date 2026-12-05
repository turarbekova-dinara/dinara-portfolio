"""
Automated smoke tests for the portfolio (TSIS #01, task 6).

Run against a local build or the deployed site:
    pip install playwright && playwright install chromium
    npm run build && npm run preview          # serves http://localhost:4173
    python tests/smoke_test.py                # or: python tests/smoke_test.py https://<your-subdomain>/

Each test prints PASS/FAIL with the acceptance criterion it verifies.
"""
import asyncio
import sys

from playwright.async_api import async_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173/").rstrip("/") + "/"
results: list[tuple[str, str, bool, str]] = []


def check(tid: str, ac: str, ok: bool, note: str = "") -> None:
    results.append((tid, ac, ok, note))
    print(f"{'PASS' if ok else 'FAIL'}  {tid:4} {ac:16} {note}")


async def main() -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=__import__("os").environ.get("CHROME_PATH") or None)
        ctx = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await ctx.new_page()
        errors: list[str] = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)

        # T01 — language switch changes lang, title and h1 without reload
        await page.goto(BASE + "?lang=kk", wait_until="networkidle")
        h1_kk = await page.inner_text("h1")
        await page.click("button[aria-label='Русский']")
        lang = await page.evaluate("document.documentElement.lang")
        h1_ru = await page.inner_text("h1")
        title_ru = await page.title()
        check("T01", "AC-01 FR-02/03", lang == "ru" and h1_ru != h1_kk and "студентка" in title_ru, f"lang={lang}, h1='{h1_ru.strip()[:20]}'")

        # T02 — choice persists after reload (localStorage)
        await page.goto(BASE, wait_until="networkidle")
        check("T02", "AC-02 FR-04", await page.evaluate("document.documentElement.lang") == "ru", "reload without ?lang keeps Russian")

        # T03 — ?lang=en opens English
        await page.goto(BASE + "?lang=en", wait_until="networkidle")
        check("T03", "AC-03 FR-04", "Hi, I'm" in await page.inner_text("h1"), "?lang=en → English")

        # T04 — hero content
        hero_ok = await page.is_visible("#top h1") and await page.locator("#top a[href='#projects']").count() == 1 and await page.locator("#top a[href='#contact']").count() == 1
        check("T04", "AC-04 FR-01", hero_ok, "name, role, 2 CTA buttons")

        # T05 — education without grades
        body = await page.inner_text("body")
        # no exam scores: no "UNT" and no score-like fractions such as nn/50 or nnn/140 (values not listed here on purpose)
        import re as _re
        no_grades = "UNT" not in body and not _re.search(r"\b\d{1,3}\s?/\s?(50|140)\b", body)
        check("T05", "AC-05 NFR-04", no_grades and await page.is_visible("#education"), "no exam scores published")

        # T06 — external links safe; missing links disabled
        bad_rel = await page.evaluate("[...document.querySelectorAll('a[target=_blank]')].filter(a=>!a.rel.includes('noopener')).length")
        empty_href = await page.evaluate("[...document.querySelectorAll('a')].filter(a=>!a.getAttribute('href')||a.getAttribute('href')==='#').length")
        disabled = await page.locator("#projects [data-link-state='soon']").count()  # aria-disabled removed (review #11)
        check("T06", "AC-06 NFR-05", bad_rel == 0 and empty_href == 0 and disabled >= 1, f"noopener ok, empty href={empty_href}, disabled buttons={disabled}")

        # T07 — creative filter
        await page.click("#creative button:has-text('Anime edits')")
        await page.wait_for_timeout(1500)  # wait for the exit animation
        items = await page.locator("#creative ul.grid > li").count()
        pressed = await page.get_attribute("#creative button:has-text('Anime edits')", "aria-pressed")
        check("T07", "AC-07 FR-08", items == 1 and pressed == "true", f"{items} item(s) after filter")

        # T08 — analytics without revenue
        creative_text = await page.inner_text("#creative")
        check("T08", "AC-08 NFR-04", "$" not in creative_text and "22,009" in creative_text, "public counts only, no $")

        # T09 — empty form submit
        await page.click("#contact button[type=submit]")
        alerts = await page.locator("#contact [role=alert]").count()
        focused = await page.evaluate("document.activeElement?.name")
        check("T09", "AC-09 FR-10", alerts == 3 and focused == "name", f"{alerts} errors, focus on '{focused}'")

        # T10 — invalid email, localized (Kazakh)
        await page.click("button[aria-label='Қазақша']")
        await page.fill("#contact input[name=name]", "Test")
        await page.fill("#contact input[name=email]", "not-an-email")
        await page.fill("#contact textarea", "Hello, this is a test message.")
        await page.click("#contact button[type=submit]")
        err = await page.inner_text("#contact [role=alert]")
        check("T10", "AC-10 FR-03", "email" in err and "Дұрыс" in err, f"'{err.strip()[:40]}'")

        # T11 — valid submit: mailto (or friendly notice if email not set yet)
        await page.fill("#contact input[name=email]", "test@mail.com")
        requests: list[str] = []
        page.on("request", lambda r: requests.append(r.url) if r.method == "POST" else None)
        await page.click("#contact button[type=submit]")
        await page.wait_for_timeout(500)
        live = await page.inner_text("#contact [aria-live=polite]")
        check("T11", "AC-11 NFR-04", len(requests) == 0 and len(live.strip()) > 0, f"no POST requests; message: '{live.strip()[:40]}'")

        # T12 — mobile: no horizontal scroll, menu works
        m = await ctx.new_page()
        await m.set_viewport_size({"width": 360, "height": 780})
        await m.goto(BASE + "?lang=ru", wait_until="networkidle")
        sw = await m.evaluate("document.documentElement.scrollWidth")
        await m.click("button[aria-controls='mobile-menu']")
        await m.click("#mobile-menu a[href='#projects']")
        await m.wait_for_timeout(3000)  # smooth scroll + position re-check on slower hosted network
        closed = await m.locator("#mobile-menu").count() == 0
        y = await m.evaluate("Math.round(document.getElementById('projects').getBoundingClientRect().top)")
        check("T12", "AC-12 NFR-01", sw <= 360 and closed and abs(y) < 120, f"scrollWidth={sw}, menu closed={closed}, projects top={y}px")

        # T13 — skip link is first tab stop
        await page.goto(BASE + "?lang=en", wait_until="networkidle")
        await page.keyboard.press("Tab")
        first = await page.evaluate("document.activeElement.textContent")
        check("T13", "AC-13 NFR-03", "Skip" in first, f"first focus: '{first.strip()}'")

        # T14 — icon-only links have names in current language
        unnamed = await page.evaluate("[...document.querySelectorAll('a,button')].filter(e=>!(e.getAttribute('aria-label')||e.textContent.trim())).length")
        await page.click("button[aria-label='Русский']")
        ru_label = await page.get_attribute("#top ul[aria-label] a", "aria-label")
        check("T14", "AC-14 NFR-03", unnamed == 0 and "вкладке" in (ru_label or ""), f"unnamed={unnamed}, '{ru_label}'")

        # T15 — privacy statement in all languages
        ok15 = True
        for code, word in [("kk", "cookie"), ("ru", "cookie"), ("en", "cookies")]:
            await page.goto(BASE + f"?lang={code}", wait_until="networkidle")
            ok15 &= word in await page.inner_text("#privacy-title + p")
        check("T15", "AC-15 NFR-04", ok15, "privacy text present in kk/ru/en")

        # T16 — images have alt; one h1
        no_alt = await page.evaluate("[...document.images].filter(i=>!i.hasAttribute('alt')).length")
        h1s = await page.evaluate("document.querySelectorAll('h1').length")
        check("T16", "NFR-03", no_alt == 0 and h1s == 1, f"imgs without alt={no_alt}, h1={h1s}")

        # T17 — Kazakh letters use a font that contains them
        await page.goto(BASE + "?lang=kk", wait_until="networkidle")
        await page.wait_for_timeout(800)
        ff = await page.evaluate("getComputedStyle(document.querySelector('h1')).fontFamily")
        await page.evaluate("document.fonts.load('800 40px Rubik', 'әғқңөұүһі')")
        # A letter missing from the font falls back to monospace and gets the monospace width.
        missing = await page.evaluate("""() => {
          const c = document.createElement('canvas').getContext('2d');
          return [...'ӘәҒғҚқҢңӨөҰұҮүҺһІі'].filter(ch => {
            c.font = '800 40px Rubik, monospace'; const a = c.measureText(ch).width;
            c.font = '800 40px monospace'; const b = c.measureText(ch).width;
            return Math.abs(a - b) < 0.01;
          }).join('');
        }""")
        check("T17", "NFR-08", "Rubik" in ff and missing == "", f"h1 font: {ff.split(',')[0]}, letters missing: '{missing}'")

        # T19 — light/dark theme toggle switches, is remembered after reload, and switches back
        await page.goto(BASE + "?lang=en", wait_until="networkidle")
        dark_bg = await page.evaluate("getComputedStyle(document.body).backgroundColor")
        await page.click("[data-testid=theme-toggle]")
        light_attr = await page.evaluate("document.documentElement.dataset.theme || 'dark'")
        light_bg = await page.evaluate("getComputedStyle(document.body).backgroundColor")
        await page.reload(wait_until="networkidle")
        kept = await page.evaluate("document.documentElement.dataset.theme || 'dark'")
        label = await page.get_attribute("[data-testid=theme-toggle]", "aria-label")
        await page.click("[data-testid=theme-toggle]")
        back = await page.evaluate("document.documentElement.dataset.theme || 'dark'")
        check("T19", "AC-16 NFR-03", light_attr == "light" and kept == "light" and back == "dark" and light_bg != dark_bg and "dark" in (label or ""),
              f"{dark_bg} -> {light_bg}, kept after reload={kept}, back={back}")

        # T20 — review finding #2: nothing about the theme is stored unless the visitor presses the button
        fresh = await browser.new_context(viewport={"width": 1440, "height": 900})
        fp = await fresh.new_page()
        await fp.goto(BASE + "?lang=en", wait_until="networkidle")
        stored = await fp.evaluate("Object.keys(localStorage)")
        check("T20", "AC-15 NFR-04", "dinara-portfolio-theme" not in stored, f"localStorage keys on first visit: {stored}")

        # T21 — review finding #6: leaving one field shows only that field's error, without alerts
        await fp.click("#contact input[name=name]")
        await fp.click("#contact input[name=email]")
        shown = await fp.locator("#contact p[id$='-err']").count()
        alerts21 = await fp.locator("#contact [role=alert]").count()
        check("T21", "AC-09 NFR-03", shown == 1 and alerts21 == 0, f"errors shown={shown}, alerts={alerts21} after leaving Name")
        await fresh.close()

        # T18 — no JavaScript errors during the run
        check("T18", "NFR-08", len(errors) == 0, f"{len(errors)} console/page errors")

        await browser.close()

    passed = sum(1 for r in results if r[2])
    print(f"\n{passed}/{len(results)} tests passed")
    sys.exit(0 if passed == len(results) else 1)


asyncio.run(main())
