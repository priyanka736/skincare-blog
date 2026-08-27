# Dispensary Notes — Skincare Blog (Angular)

A ready-to-deploy Angular blog for AdSense monetization.

## Run locally
```
npm install
npm start
```
Opens at http://localhost:4200

## Build for production
```
npm run build
```
Output goes to `dist/skincare-blog/browser` — upload this folder to any static host
(Netlify, Vercel, GitHub Pages, Firebase Hosting, or your own hosting + domain).

## Where to plug in AdSense
1. Get approved on Google AdSense with your live domain.
2. In `src/index.html`, uncomment the AdSense `<script>` tag in `<head>` and
   add your `data-ad-client` publisher ID.
3. In `src/app/components/ad-slot/ad-slot.component.ts`, replace the
   placeholder `<span>` with your real `<ins class="adsbygoogle">` tag for
   each ad unit, then call `(adsbygoogle = window.adsbygoogle || []).push({});`.

Ad slots are already placed at: top of homepage, top of every article,
mid-article (after the first section), and bottom of every article.

## Add a new article
Open `src/app/data/articles.data.ts` and add a new object to the `ARTICLES`
array — the homepage and article page pick it up automatically, no routing
changes needed.

## SEO
- Page `<title>` and meta description are in `src/index.html` — update per
  your niche.
- Submit your domain + sitemap to Google Search Console after deploying.
- For per-article meta tags (recommended before going live), add Angular's
  `Meta`/`Title` services inside `article.component.ts`.
