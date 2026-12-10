# Cinecult Magazine — Structure v3

This version implements the agreed architecture **without fabricated articles**.

## Pages
- `/` homepage, including prominent Silent Films plus every decade
- `/film-reviews/` category
- `/film-reviews/silent-films/`
- `/film-reviews/1930s/` through `/film-reviews/2020s/`
- `/short-films/`
- `/interviews/`
- `/merch/` (external purchase links only)
- `/about/`

All social icons include the real YouTube URL. The header includes an accessible hover/focus dropdown. On small screens the dropdown opens using keyboard focus or tapping Film Reviews in supported browsers; the Film Reviews overview always exposes all eras.

## Adding real articles later
In `src/data/articles.js`, add entries of this shape:
```js
{ slug: 'my-real-article', title: 'My Real Article', excerpt: '...',
  category: 'film-reviews', era: '1970s', cover: '/images/my-cover.jpg',
  author: 'Cinecult Editorial', date: '2026-12-08', paragraphs: ['...', '...'] }
```
For interviews use `category: 'interviews'`, and for short films use `category: 'short-films'`. There are **zero** sample articles in this delivery. A future Git-based CMS can populate the articles list/content, but no CMS is installed in this version.

## Merch
Edit `src/data/merch.js` to add merchandise cards with **external** URLs. This project does not collect orders or payments.

## Deployment safety: use preview branch
1. In GitHub create branch `magazine-preview` from `main`.
2. Upload **the contents** of this folder to the `magazine-preview` branch; ensure files at repo root (not nested inside this directory).
3. Note: GitHub's web upload may not overwrite existing same-name files. To avoid conflicts, use the GitHub web editor to replace existing files individually, or use GitHub Desktop to copy over the v3 folder and commit all changes on `magazine-preview`.
4. Check Cloudflare Pages → Deployments for a Preview deployment from `magazine-preview`. Preview branch deployments must be enabled.
5. Only merge the preview branch into main after verifying the preview build and appearance.

Cloudflare Pages build: Framework `Astro`, Build command `npm run build`, Output `dist`, root `/`.

`npm install && npm run build` for local verification if Node/npm is available.
