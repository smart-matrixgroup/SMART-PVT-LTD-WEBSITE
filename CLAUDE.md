# Working rules for the SMART website (findoursmart.com)

- **Read `docs/DESIGN-SYSTEM.md` first.** Every new page, section or project must use the tokens, layouts and components described there, so the site keeps one premium look.
- All content (services, prices, contact details, projects, testimonials) lives in `src/data/site.ts`; service page copy in `src/data/seo-pages.ts`; blog posts in `src/pages/blog/*.md`.
- Prices are always ranges. Main number +94 78 999 9786. Never show raw GitHub URLs as text. Never write fake reviews.
- The home page has two separate experiences (desktop website, mobile iOS-style app). Change both when content changes.
- SEO: every new page needs a unique title, description, one H1, structured data where it fits, and internal links. `scripts/i18n.mjs` builds the sitemap from `dist/` automatically.
- Commit after each change. Push to `main` when the owner asks (GitHub Pages deploys in about 2 minutes). If `git push` fails with a bad token, the `GH_TOKEN` environment variable is stale: push with it unset and the Windows credential manager.
