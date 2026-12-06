# Chifaa Guesmi — Portfolio

Personal portfolio of **Chifaa Guesmi**: software engineering master's student building applied AI.
Static site built with [Astro](https://astro.build), TypeScript and hand-written CSS/JS. No backend, no paid API, no secrets.

**Signature details:** a layered avatar whose head and gaze follow your cursor, a custom cursor with a restrained sparkle trail, arch-shaped frames, and a pastel pink / lilac palette with one sharp violet.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build in ./dist
npm run preview    # serve ./dist locally
```
Requires Node 20+ (22 recommended).

## Edit your content

Everything you read on the site lives in **`src/data/content.ts`**: bio, projects, experience, education, timeline, certificates, events, side quests and links. Edit the text, save, done.

| To change… | Edit… |
|---|---|
| Email, Instagram | `site.email`, `site.links.instagram` in `content.ts`. Empty values stay hidden. |
| A project / add a new one | the `projects` array (a case-study page is created automatically) |
| A certificate | the `certificates` array |
| Colours, fonts, spacing | CSS variables at the top of `src/styles/global.css` |
| Avatar | replace `public/img/avatar.webp` (see below) |
| CV | replace `public/Chifaa_Guesmi_CV.pdf` (keep the filename) |

### Avatar
The avatar is the same illustration stacked three times (body, head, face). The head and face layers use soft masks, so they move independently while the body stays still. If you swap the image, keep the head near the top-centre of a square picture, or adjust the two `radial-gradient` masks (`.avatar-head`, `.avatar-face`) in `global.css`.

### Event photos
Photos live in `public/img/events/` and are listed under each event in `src/data/content.ts` (`photos: [...]`, each with `src`, `alt`, and an optional `pos` crop focus like `'50% 30%'`). Add or remove entries freely. Convert HEIC to WebP/JPG first and aim for ~1300 px wide, under 150 KB.

## Deploy to GitHub Pages (https://chifaguesmi.github.io/)

1. Create a repository named exactly **`Chifaguesmi.github.io`** (user site).
2. Push this project to the `main` branch.
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Every push to `main` builds and deploys through `.github/workflows/deploy.yml`.

```bash
git init -b main
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/chifaguesmi/Chifaguesmi.github.io.git
git push -u origin main
```
If you ever host it in a project repo instead, set `base: '/repo-name/'` in `astro.config.mjs`.

## Alternative hosting (free)
- **Netlify:** import the repo. `netlify.toml` already sets build command and `dist`.
- **Vercel:** import the repo. `vercel.json` already configures Astro.
Remember to update `site` in `astro.config.mjs` and `url` in `content.ts` if you use another domain.

## Accessibility and performance
Semantic HTML, skip link, visible focus rings, keyboard-friendly menu, descriptive alt text, `prefers-reduced-motion` respected (no sparkles, no avatar motion, no reveals), custom cursor disabled on touch devices. Self-hosted fonts, WebP images, almost no JavaScript (about 6 KB).

## Structure
```
src/data/content.ts      all content
src/pages/               index + projects/[slug]
src/components/          Sparkle, Icons
src/layouts/Base.astro   head, SEO, header, footer
src/scripts/             cursor.ts, avatar.ts, page.ts
src/styles/global.css    design tokens + styles
public/                  images, CV, favicon, robots.txt
```
