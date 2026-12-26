# Site audit and fix plan (27 Dec 2026)

A full engineering and SEO check of findoursmart.com. The fixes are ordered by impact first, then effort. Each fix gets its own commit, with a build and a re-check after it. Nothing here changes the framework or the look of the site. Anything big gets the owner's OK first.

## How it was checked

- **Lighthouse 13** on the live site, mobile and desktop presets: home, `/free-qr`, `/services/restaurant-ordering`.
- **Built-site crawl** of every page in `dist/`: title and description length, duplicates, one H1, canonical, hreflang, structured data, image alt text, and every internal `href`/`src` checked against the files.
- **Live HTTP checks**: share tags, image types and sizes, crawler user agents (WhatsApp, Facebook, Twitter), redirects, addresses with a trailing slash.
- **Runtime check** in a real browser: running animations, blur filters, canvases.
- **Asset check**: image sizes, files nobody uses, JavaScript bundle sizes.

## Scores before the fixes (live, 27 Dec)

| Page | Device | Perf | A11y | Best pr. | SEO | LCP | TBT |
|---|---|---|---|---|---|---|---|
| Home | Mobile | 29 | 96 | 96 | 85 | 9.4 s | 4,380 ms |
| Home | Desktop | 31 | 96 | 100 | 85 | 3.8 s | 1,910 ms |
| Free QR | Mobile | 37 | 96 | 96 | 92 | 4.6 s | 6,800 ms |
| Free QR | Desktop | 41 | 96 | 96 | 92 | 2.6 s | 1,410 ms |
| RDOS service | Mobile | 39 | 97 | 100 | 92 | 7.8 s | 1,090 ms |
| RDOS service | Desktop | 57 | 97 | 100 | 92 | 3.0 s | 340 ms |

Layout shift (CLS) is already close to 0 everywhere. The main problem is **main-thread time**: about 9 seconds of it is "Other" or "unattributable" work on a slow phone. That is paint and compositing from many endless CSS animations and large blur filters, not JavaScript. Third-party scripts (Tag Manager, Umami, Cloudflare) add about 0.7 s.

## Findings and fixes, in order

| # | Finding | Impact | Effort | Status |
|---|---|---|---|---|
| 1 | **Every address ending in `/` was a 404** (`/free-qr/`, `/blog/`, `/ta/`, `/services/kadabook/` …). `/services` redirected to `/services/` and then 404'd, and the home price dialog's default "Full details" link points there. | High: lost visitors, broken share previews, Google errors | Low | **Fixed** `5cc23a6`: `scripts/slash-redirects.mjs` writes a redirect page with the right share tags for each page |
| 2 | **Blog posts' canonical and og:url ended in `.html`** while the sitemap and the rest of the site used the address without it. Google got two addresses for each guide. | High (SEO) | Low | **Fixed** `f4dcea0` |
| 3 | **Endless animations run even off screen** (83 running on the desktop home, 34 on the phone home, 10 on Free QR). Two 70px-blur glow orbs drift behind every content page's hero. | High: most of the 4–7 s blocking time | Medium | **Fixed** `9f21128`: off-screen animations pause; the laptop hero's orbit and picker loops (which also ran, hidden, on phones) and the three.js loop stop when not visible; static orbs on phones. Local phone test: home TBT 10.2 s → 3.3–6.7 s, Free QR 6.8 s → 4.1 s. See #15 for what is left |
| 4 | **Oversized images**: the RDOS poster (300 KB, 1200 px) shows at about 420 px on the home page and service page; the service art (up to 128 KB) and the head and wordmark images are also larger than shown. About 470 KB could be saved on the phone home. | High (LCP on phones) | Low–medium | To do: smaller copies plus `srcset`/`sizes` |
| 5 | **Two links have no `href`** until JavaScript fills them (price dialog and phone sheet buttons). Google cannot follow them. | Medium (SEO score 85) | Low | **Fixed** `9e40809` |
| 6 | **robots.txt "Content-Signal" line** is added by Cloudflare's managed robots.txt, and Lighthouse calls the file invalid. The same setting blocks AI crawlers. | Medium (SEO score) | Owner: one switch | **Owner**: Cloudflare → Security → Bots → turn off "Manage your robots.txt" (or AI crawl control) if you want to appear in AI answers |
| 7 | **Image aspect ratio**: small head images are drawn with `width`/`height` that do not match the file's shape. | Low | Low | To do |
| 8 | **Colour contrast**: some small text on Free QR (WhatsApp button, notes) is under 4.5:1. The blurred home prices also fail, but they are hidden on purpose. | Low–medium (accessibility) | Low | To do (prices stay as the owner wants) |
| 9 | **Unused files in `public/`** (about 850 KB published for nothing): `img/svc/digital-marketing-post.jpg` 600 KB, `seo-art.webp`, `support-art.webp`, `logo-light.webp`, `wordmark-light.webp`. | Low | Low | **Fixed** `9e40809` |
| 10 | **Render-blocking CSS**: 3–4 small CSS files per page block the first paint (about 1 s on a slow phone). | Medium | Medium | To do: inline the small ones (`build.inlineStylesheets`), measure HTML size |
| 11 | **`prefetch: { prefetchAll: true }`** loads every linked page in the background; on the phone Free QR test its script took 1.2 s. | Medium | Low | To do: prefetch only on tap/hover for chosen links, then measure |
| 12 | **Tag Manager loads straight away** (about 0.7 s main thread). GA4 inside it is still not set up (see memory). | Medium | Low | To do: load it after the page is idle; ask the owner first if GA4 is planned soon |
| 13 | **Titles over 60 characters / descriptions over 160** on 14 pages (blog, work, location, book). Google cuts them. | Low–medium (SEO) | Low | To do: shorten in `seo-pages.ts`, `site.ts` and the blog frontmatter |
| 15 | **One long task of 3–6 s about 1.9 s after load on the phone home** (Lighthouse calls it "unattributable"). Most likely the phone app being cloned from its `<template>` into the page plus the first paint of its many blur/`backdrop-filter` layers. | High (phone TBT) | Medium | To do next: profile with a Chrome trace; options are inserting the app in chunks, fewer `backdrop-filter` layers on phones, smaller blur radii |
| 14 | **The Free QR share card shows correctly** to WhatsApp, Facebook and Twitter crawlers (200, JPEG 1200×630, 124 KB, absolute URL, tags early in `<head>`). If WhatsApp shows no picture, it is its cache for that link, or the link was typed with a `/` at the end (fixed in #1). | — | — | Checked. Test with `findoursmart.com/free-qr?s=1` and wait 2–3 s for the preview before sending |

### Checked and fine

- No broken internal links or images on any page.
- Every page has one H1, a canonical, a unique title and description, and structured data (2–5 blocks each).
- Home has hreflang for en/ta/si plus x-default. Other pages are English only, so they correctly have none.
- The sitemap lists every page (with `/ta` and `/si`) and leaves out 404, the review redirect and the Google file.
- HTTPS and www redirects work. Crawlers get the same HTML as people.
- three.js (524 KB) loads only on the desktop home, after the page shows.
- Data: all content comes from `src/data/site.ts` at build time. There is no backend, so there are no runtime reads or writes to optimise. The only runtime "write" is the contact form opening WhatsApp, and Free QR runs only in the browser.

## Architecture notes (no change needed now)

- **One data file** (`site.ts`) feeding both home experiences, the service pages and structured data is the right shape. Keep it.
- **Translations keyed by the exact English text** are fragile: changing one English word breaks its Tamil and Sinhala lines. `npm run i18n:extract` catches it. Moving to stable keys would be a big change, so ask first.
- **Desktop and phone homes are two components on purpose** (owner's rule). Their content must be changed in both.
- **Folders**: `public/img` mixes site images, posters and service art. A later tidy-up could use `img/posters/`, `img/svc/art/`, but every path in `site.ts` and the templates would change. Low value; not planned.
- **Repository size** is 46 MB, mostly images in `docs/` (Google profile kit) and history. Fine for GitHub Pages.

## Semrush

Claude cannot sign in to the owner's Semrush. The checks above cover most of what a Semrush **Site Audit** reports (crawl errors, redirects, canonicals, titles, descriptions, H1s, hreflang, broken links, image alt text, speed). What a Semrush export from the owner would add:

1. **Backlinks**: who links to findoursmart.com, toxic links, referring domains (Seobility saw only 1).
2. **Keyword positions**: where the site ranks today for "software company Trincomalee", "website design Sri Lanka" and similar, and which pages rank.
3. **Competitors**: which Sri Lankan companies rank above SMART and for what.
4. **Site Health score over time** and its JavaScript-rendered crawl.

To share it: Semrush → Site Audit → run on findoursmart.com → Export (PDF or CSV); and Position Tracking with the keywords above. Send the files and they can be worked through here.

## Later (not started)

- **Google Business Profile**: once the website fixes are done, update the profile from the site's own content (services and prices from `site.ts`, the kit in `docs/google-profile/`).
- Tamil and Sinhala versions of Free QR, service and blog pages (memory item 7).

## Handoff

**State on 27 Dec (night):** fixes #1, #2, #3, #5 and #9 are **pushed and live** (up to `58911ce`). Still to do, in order: #15 (the 3–6 s long task on the phone home), #4 (image sizes), #7, #8, #10, #11, #12, #13.

**Owner's direction (27 Dec):** the site must rank high in search, look "wow" and explain everything simply, because it is SMART's own showcase. A new session will plan and do a full SEO plus UI/UX pass. For speed, the chosen direction is to **turn off the 3D and heavy animations on phones** (keep the phone app look, but replace endless blur, `backdrop-filter` and spinning effects with static or light versions), aiming at a phone Lighthouse score of 70+. Keep the laptop look. Keep the two separate experiences (laptop website, phone app). Plan first, show the owner the plan, then build; no framework change without asking.


If a new session continues this: read `memory.md`, `CLAUDE.md`, `docs/DESIGN-SYSTEM.md`, then this file. Work down the table from the first "To do". After each fix: `npm run build`, check laptop 1440×900 and phone 390×844 (and 360px) in en/ta/si, commit. Re-run Lighthouse on the live site only after the owner says push. Temporary test scripts live outside the repo; Playwright and Lighthouse are installed in `C:\Users\SMART_ORIX\AppData\Local\Temp\pw-test` (Chromium at `C:/Users/SMART_ORIX/AppData/Local/ms-playwright/chromium-1243/chrome-win64/chrome.exe`).
