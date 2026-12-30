# SMART website design system

The single reference for how findoursmart.com looks and behaves. **Read this before adding or changing anything**, and build new things from the pieces listed here so every page feels like the same product.

---

## 1. Brand feel

- **Dark sapphire + chrome**, taken from the SMART logo: deep navy backgrounds, electric blue, cyan glow, silver-white headings.
- **Premium and calm**: generous space, soft shadows, slow ambient motion, one strong focal point per screen.
- **Trust first**: real screenshots, real clients, registration number, clear price ranges. Never invent clients, reviews, stats or awards.

## 2. Tokens (`src/styles/base.css`)

| Token | Value | Use |
|---|---|---|
| `--ink` | `#040817` | Dark backgrounds (hero, nav, footer) |
| `--electric` | `#2563ff` | Primary buttons, links, accents |
| `--cyan` | `#48d6ff` | Glows, kickers, live dots |
| `--chrome` | `#eef2f9` | Text on dark |
| `--porcelain` | `#f2f4f9` | Light section background |
| `--text-d` / `--muted-d` | `#0a1230` / `#56627f` | Text on light |
| `--wa` | `#25d366` | WhatsApp buttons only |
| `--ease-out` | `cubic-bezier(0.22,1,0.36,1)` | All reveals and hovers |
| `--ease-ios` | `cubic-bezier(0.32,0.72,0,1)` | Mobile app motion |

**Type**
- Headings: `--display` = **Sora** 600, tight tracking (`-0.03em` to `-0.045em`), `text-wrap: balance`.
- Body: `--body` = **Plus Jakarta Sans**, 16–18px, line-height 1.6–1.8.
- Big headings on dark use the chrome gradient: `linear-gradient(180deg, #fff 20%, #b9c6de)` clipped to text.
- Tamil/Sinhala pages switch to Noto automatically (`html:lang(ta|si)`). English pages never load Noto.
- Self-hosted fonts in `public/fonts/` with preload. Never add Google Fonts links.

**Shape and depth**
- Radius: cards 24–28px, inner tiles 14–18px, buttons and chips fully round (999px).
- Card shadow: `0 1px 0 rgba(10,18,48,.03), 0 24px 50px -34px rgba(10,18,48,.35)`.
- Glow shadow on blue things: `0 12px 30px -10px rgba(37,99,255,.8)`.

**3D icon tiles** (`.t3d` home/mobile, `.pg-tile` content pages): rounded-square gradient with a top gloss and coloured shadow. Tones (`--t1`/`--t2`): blue `#60a5fa/#2563eb`, violet `#a78bfa/#7c3aed`, orange `#fdba74/#ea580c`, green `#4ade80/#16a34a`, pink `#f472b6/#db2777`, cyan `#22d3ee/#0891b2`, indigo `#818cf8/#4f46e5`, amber `#fcd34d/#d97706`, WhatsApp `#5df08f/#10a34f`.

## 3. Layouts

| Layout | File | Used for |
|---|---|---|
| Home (two experiences) | `src/pages/index.astro` → `components/desktop/Desktop.astro` (> 860px) and `components/mobile/MobileApp.astro` (≤ 860px) | The home page only. Desktop is a website, mobile is an iOS-style app with a tab bar. Do not merge them. |
| Content page | `src/layouts/Page.astro` | Services, case studies, location page, blog index. Responsive single layout. |
| Services showcase | `src/pages/services/index.astro` (Page with `bare`, own hero in the `hero` slot) | /services: centred emblem + editorial headline (Sora light caps + italic serif accents), cover-flow row of service cards (middle one large), bottom sheet with full details (`/services#<id>` opens it), list of all services below |
| Blog post | `src/layouts/Post.astro` (wraps Page) | Markdown posts in `src/pages/blog/*.md` |
| Legal | `src/layouts/Legal.astro` | Privacy, terms |
| Promo / social (standalone) | `src/pages/connect.astro` + `src/connect/` (own layout `ConnectLayout.astro`, styles `connect.css`, script `connect.ts`, data `data.ts`) | /connect: a short welcome, then the social media cards with Follow buttons on the first screen, a big advert for the official website (laptop and phone mock with real screenshots in `public/img/connect/`), a short company intro in a light section between animated waves (who we are, a company facts card, mission and vision, 3-step journey), and a footer scene: a night sky with a moon, birds and a SMART sailing boat (sailor boy fishing, lantern, flag, seagull, line with a nibbling fish), then under the sea with photo fish from `public/img/connect/sea/` (CC0 / public domain, Wikimedia Commons: clownfish and yellow tang families, a reef shark, a sea turtle whose flippers row), glowing jellyfish, and a sunlit reef drawn in `src/connect/reef.ts` (moving surface light from a seamless tile `sea/caustics.webp`, light rays, misty far rocks, coral reefs with tube sponges, seaweed and starfish in the bottom corners, a sandy floor with moving light, far schools of tiny fish, bubble columns). The boat is drawn in `src/connect/boat.ts`. The footer is one screen tall around the colourful brand icons and the "Explore Our Official Website" button. Animations pause off screen. A floating website pill appears between the adverts. No services or projects here on purpose: it must read as a promotion that sends people to findoursmart.com, not as the website itself. Fully separate from the main site: it does not load `base.css`, `Base.astro` or the Christmas overlay, and all its classes start with `cx-`. Its social links live in `src/connect/data.ts`. Not linked from the main site; share it in social bios and QR codes. |

### Content page building blocks (`Page.astro` styles)

| Class | What it is |
|---|---|
| Hero props `kicker`, `h1`, `lede`, `artId` (service mockup), `art` (image), `badge`, `facts` | Dark hero with drifting glow orbs, breadcrumbs, two CTAs, visual on the right, fact strip below |
| `.pg-sec` + `.pg-sec-head` (`.pg-eyebrow` + `h2` + `p`) | A section with its heading |
| `.pg-card` | White rounded card |
| `.pg-feature` | Card that lifts on hover; use with `.pg-tile` icon + `h3` + `p` |
| `.pg-grid-2/3/4` | Responsive grids (collapse on tablets/phones) |
| `.pg-get` | Tick list as cards |
| `.pg-price` | Dark blue price card |
| `.pg-steps` | 4-step colour timeline (vertical on phones) |
| `.pg-faq` | `<details>` accordion cards |
| `.pg-related` + `.pg-related-art` | Card with an animated ServiceArt picture on top |
| `.pg-chips` / `.pg-chip` | Pills (areas, keywords) |
| `data-pg-rv` | Add to any block to fade it up when scrolled into view |

### Shared components

| Component | Use |
|---|---|
| `Icon.astro` | All line icons. Add new icons to its `paths` map and to `IconName` in `site.ts`. |
| `ServiceShowcase.astro` | Cover-flow row of all services + bottom sheet with full details. `theme="light|dark"`, `lock` (prices behind Show price, home page), `start` (service id in the middle). Used on the home Services section and /services. |
| `ServiceArt.astro` | Animated mini-mockup per service id. Decorative; use as hero visual or card art. |
| `Price.astro` | Blurred price with "Show price" eye button (home page). |
| `Social.astro` | Animated Facebook/YouTube/TikTok tiles. |
| `LangSwitch.astro` | EN / TA / SI switch. |

## 4. Motion rules

- One hero entrance per page; everything else reveals on scroll (`data-pg-rv`, `data-rv`, `.m-rv`).
- Ambient motion is slow (6–14s floats, 24–60s orbits) and subtle.
- Hover: lift 4–6px, never bounce text.
- Always respect `prefers-reduced-motion`.
- Animations use CSS and SVG only. three.js is only for the desktop home hero and loads after the page is visible.

## 5. Content rules

- **Prices are always ranges** (`price`, `priceMin`, `priceMax` in `site.ts`). Never a single fixed price.
- **Main number**: +94 78 999 9786 (mobile + WhatsApp). Office landline +94 26 222 7878. Never use +94 789 999 687 or +94 786 786 286.
- **Never show a raw GitHub URL** as visible text. Show the client's domain as the name; the link may point elsewhere until the domain is live.
- **Reviews**: only real clients, with their permission. Never write fake reviews.
- Plain, friendly English. Sentence case headings. No jargon.

## 6. How to add things

**A new client project**
1. Take screenshots: run the survey script (laptop 1440×900 at 3 scroll points + phone 390×844), save as `public/img/work/<slug>-0/1/2/m.webp` (1080×675 and 390×844 webp, quality ~78).
2. Add an entry to `projects` in `src/data/site.ts` with `slug, name, url, kind, client, industry, location, summary, image, challenge, solution, features (5–6), highlights, services, gallery, seoTitle, seoDescription`.
3. The home Work grid, `/work` and `/work/<slug>` update automatically. Odd counts get a wide card automatically.
4. If the client gave a review, add it to `testimonials` with `approved: true` and set `testimonialName` on the project.

**A new service**: add to `services` in `site.ts`, add copy to `src/data/seo-pages.ts`, add a mockup branch to `ServiceArt.astro` and a logo in `public/img/svc/`.

**A picture for a service card**: save it as `public/img/svc/cover-<id>.webp` (about 1100×920, landscape, webp quality ~82) and set `cover` on that service in `site.ts`. The showcase cards, the detail sheet and the mobile services list use it; without it they show the animated ServiceArt mockup and the logo.

**A new blog post**: copy any file in `src/pages/blog/`, keep the frontmatter (`title, description, date, service, keywords, takeaways`). Use `##` headings, lists and tables; they are styled automatically.

## 7. Before you push

1. `npm run build` passes.
2. Check laptop (1440×900) and phone (390×844), light and dark.
3. No console errors.
4. The sitemap lists the new page (`dist/sitemap-0.xml`).
5. Commit, then push.
