# Mohamed Amir Ammar, portfolio

Personal site in English (`/`) and French (`/fr/`), with dark and light themes.

Stack: React API on Preact (aliased in `vite.config.ts`), TypeScript, Vite, Tailwind CSS 4, i18next. No backend.

```bash
npm install
npm run dev       # local dev server
npm run build     # type check, build, then write dist/fr/index.html and sitemap.xml
npm run assets    # regenerate WebP screenshots, favicons and Open Graph images (needs scripts/raw)
```

Copy lives in `src/locales/en.ts` and `src/locales/fr.ts`. The CVs in `public/cv/` are the original PDFs.

## Deploy

`render.yaml` describes a Render static site: build `npm ci && npm run build`, publish `dist`, with rewrites so `/fr/*` and `/*` fall back to their `index.html`. Set `SITE_URL` in the build environment if the public URL changes, and update the canonical and Open Graph URLs in `index.html` and `public/robots.txt`.
