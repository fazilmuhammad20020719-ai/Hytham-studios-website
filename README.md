# Hytham Studios website

Marketing site for **Hytham Studios**, a creative marketing agency with eight divisions.
React 18 + Vite 5 + Tailwind CSS 3 + React Router 6 + Framer Motion, with Lenis smooth scrolling on desktop.

Brand: dark theme (60% Midnight Black `#0B0B0C`, 30% white, 10% Lime `#C6F432`), Instrument Serif headlines with one italic lime word, Inter for UI, JetBrains Mono for labels. The logo is only ever black or white.

**Light mode:** the sun/moon switch in the header toggles it; the choice is saved in `localStorage` (`hs-theme`) and applied before first paint. Theme colours are CSS variables in `src/styles/index.css` (`:root` = dark, `html.light` = light). In light mode lime is a fill only (buttons, a marker highlight behind the accent word), never text on white. Use `night`/`snow` for colours that must stay fixed (text on lime, labels on photos).

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Deploy to Vercel (manual)

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project → Import** this repository.
3. Vercel detects Vite. Keep the defaults: build command `npm run build`, output directory `dist`.
4. Click **Deploy**.
5. Add your domain under **Project → Settings → Domains**.

`vercel.json` rewrites every route to `index.html`, so deep links such as `/services/digital-marketing` work on refresh.

Or with the CLI: `npm i -g vercel`, then `vercel` (preview) and `vercel --prod`.

## Where things live

```
src/
  data/          ALL copy and settings: edit text here, not in components
    site.js        email, WhatsApp number, booking link, socials, offices, nav, client names
    services.js    the 8 divisions (each gets a page at /services/:slug)
    content.js     why-us, results, numbers, industries, process, testimonials, FAQ, values
    work.js        portfolio projects (each gets a page at /work/:slug)
    posts.js       Insights articles (/insights/:slug)
    media.js       every placeholder image, by key
  components/
    layout/        Header, MenuOverlay, Footer, IntroLoader (logo animation), Page (transitions)
    sections/      page sections (Hero, ServicesGrid, Industries, Workflow, FAQ, ...)
    ui/            Button, Title, Media, Logo, AnimatedLogo, Accordion, Marquee, ...
  pages/         Home, Services, Service, Work, Project, About, Contact, Insights, Post, Legal, NotFound
  styles/        index.css (glass, beam, buttons, type)
```

Headlines use `*asterisks*` around the one word that turns italic and lime, e.g. `title="Creative that drives *results.*"`.

## Swapping placeholder images and adding video

All images are placeholders from Unsplash and are referenced by key from `src/data/media.js`.

- **Replace an image:** put the file in `public/media/` and change the value, e.g. `reel1: '/media/showreel-still.jpg'`.
- **Add a video:** add `video: '/media/clip.mp4'` to a project in `work.js` or a division in `services.js`. The `Media` component plays it muted on loop and uses the image as the poster. Hero reel clips are in `REEL` at the top of `src/components/sections/Hero.jsx`.

## Before launch: fill these in

These are marked in the code and are **not real yet**:

- `src/data/site.js`: WhatsApp number, booking link, phone, social URLs, office cities. While WhatsApp and booking are empty, those buttons go to `/contact`.
- `src/data/content.js`: `RESULTS`, `NUMBERS` and `TESTIMONIALS` are samples. Replace them with real, approved figures and quotes.
- `src/data/work.js`: projects are sample case studies that show the layout.
- `src/pages/Contact.jsx`: the form opens the visitor's email app. To collect submissions, set `ENDPOINT` to a form service (Formspree, Web3Forms, Basin).
- `src/pages/Legal.jsx`: template privacy policy and terms. Have them reviewed.
