# Dinara Turarbekova — Personal Portfolio

Software Engineering student & digital creator. Built with **React, TypeScript, Vite, Tailwind CSS, Lucide React and Framer Motion**.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # first time only
npm run dev      # start locally → open the URL it prints (usually http://localhost:5173)
npm run build    # production build → /dist
npm run preview  # preview the production build
```

## Deploy

- **Vercel / Netlify:** import the repo — build command `npm run build`, output folder `dist`.
- **GitHub Pages:** upload the contents of `dist/` (the site uses relative paths, so it works in a sub-folder).

## Where to edit things

All personal content lives in **`src/data/`** — you never need to touch the components.

| What | File |
| --- | --- |
| Name, intro, About text, **email**, photo, CV | `src/data/profile.ts` |
| **Social media links** (YouTube, TikTok, Instagram, Telegram, GitHub, LinkedIn) | `src/data/socials.ts` |
| **Projects** | `src/data/projects.ts` |
| **Videos** for the Creative Portfolio + journey timeline | `src/data/creative.ts` |
| Skills and editing software | `src/data/skills.ts` |
| KBTU, UNT, achievements, courses | `src/data/education.ts` |
| Colours and fonts | `@theme` block in `src/index.css` |

### Links that are empty

Any `url: ""` is shown as a quiet **"coming soon"** state — never a broken link. Paste the real URL and it becomes clickable everywhere (hero, Find Me Online, Contact, footer) at once.

The YouTube, TikTok and Instagram URLs were built from your handles — open each once to confirm.

### Images

- **Your photo:** put it in `public/images/` (e.g. `public/images/dinara.jpg`) and set `photo: "images/dinara.jpg"` in `profile.ts`.
- **Project screenshots:** `public/images/projects/` → set `image: "images/projects/name.png"`.
- **Video thumbnails:**
  - YouTube links get their thumbnail **automatically**.
  - TikTok / Instagram: save a frame to `public/images/videos/` and set `thumbnail: "images/videos/name.jpg"`.
- When you replace a sample, set `isPlaceholder: false` to remove the "Sample" label.

## Structure

```
src/
  data/         ← your content (edit these)
  components/   ← reusable UI: Navbar, Footer, Button, ProjectCard, VideoCard, BrandIcon…
  sections/     ← page sections: Hero, About, Education, Skills, Projects, Creative, Journey, FindMeOnline, Contact
  lib/links.ts  ← link helpers (external links, YouTube thumbnails, asset paths)
  index.css     ← design tokens (colours, fonts, animations)
```

Accessibility: semantic sections, skip link, keyboard-friendly nav with focus styles, `aria` labels on icon links, and animations switch off for users who prefer reduced motion.
