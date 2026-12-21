# CalCompute Research Library: site

The website of the [CalCompute Research Library](https://github.com/CalCompute/library-wiki). It turns the library's Markdown files into web pages: the seven element reading lists, every source, a graph of how the pages link, full-text search and the statute, with links to the public Google Drive. It has no sign-in and sets no cookies. It stores only what visitors send through its two forms.

## How it works

- The site reads `../library-wiki` in place (set `WIKI_DIR` to read another folder) and never writes to it. All content changes happen in the library repo, following its `AGENTS.md`.
- `npm run build` renders every page with Astro, draws the knowledge graph as `graph.png` (`scripts/graph-png.mjs`: the graph page's Save PNG, laid out by the same code as the page, `src/lib/graph-layout.js`; every node the Report reaches, no links, transparent, 1800 px square), and builds the search index with Pagefind. CaliforniaCompute.org shows `/graph.png` on its home page, so each deploy of this site updates it there. The site holds no source documents: an original opens its copy in the public Google Drive, or the publisher's page. The shelves on /library/ show each PDF source by its first page: `npm run covers` renders them into `public/covers/` (needs `pdftoppm`), and the covers are committed. For a PDF the library may not rehost, the script fetches it into `../library-wiki/.cache/` and keeps only the small cover.
- **`/explorer/` is the Compute Governance Explorer**, built here since Dec. 5, 2026. Until then it was its own repo, [CalCompute/compute-governance-explainer](https://github.com/CalCompute/compute-governance-explainer), now archived; the history of its files came with it into this repo's log. Its code, data and licences are in `src/explorer/` (code under MIT, `LICENSE`; data and text under CC BY 4.0, `LICENSE-DATA.md`), its markup in `src/components/Explorer.astro`, its page in `src/pages/explorer.astro` and its logos in `public/explorer/assets/logos/`. Its data, `src/explorer/data.json`, is frozen from the old repo's workbook for now. This site links to it (header nav, footer, the element C reading list, About, How it works and the search list), and the home page frames its map and the chosen system in 3-D from `/embed/explorer/` (`src/pages/embed/explorer.astro`, noindex). Its CSS is its own: Tailwind does not scan its folder (`@source not` in `src/styles/global.css`).
- **The header and footer share one frame with CaliforniaCompute.org's** (Nov. 10, 2026): one width for header, content and footer on both sites (`max-w-7xl`, 1280px, `px-4`; the main site's `--max-width-site`), the wordmark on the left gutter, then links, the Search button with its magnifier icon, as tall as the button beside it (`.nav-search`; the main site has a search box drawn the same way; no keyboard shortcut, the user's call, Nov. 10, 2026) and the same "Take the survey" button (`.nav-cta` in `src/styles/global.css`, a value-for-value copy of the main site's header button), with a menu below 1025px. The footer's first column is the main site's, value for value (`.fb` in `src/styles/global.css`, `NewsletterForm.astro` with `dark`, and the California and US flags in `public/images/`), and the footers stack the same way below 1025px (link columns first, then that column across the row). Colours, type, links and footer columns stay each site's own. Change the frame on both sites.
- **The link preview card** (`public/images/og-card.png`, 1200×630; Nov. 11, 2026) is the home page hero: a headless-Chrome shot of `/` at 1200×630 with the nav, search, button, progress bar, hero buttons, social icons and graph legend hidden, 64px margins, after the graph has settled. Every page uses it (`og:` and `twitter:` tags in `src/layouts/Layout.astro`), the explorer included. Redo it whenever the hero changes; CaliforniaCompute.org's card is made the same way from its hero.
- `/stats.json` is the home page's counts (`src/pages/stats.json.ts`). CaliforniaCompute.org's Framework section reads it live, so `public/_headers` lets any origin fetch it.
- **`/directory/` is the Landscape**, the library's research view of its directory pages: programs and resources, research projects and organizations, funding and policy, and research institutions, by region. Finding a program to use is a CalCompute service on CaliforniaCompute.org, the California Compute Directory at `/directory/` there (Nov. 10, 2026: services on the main site, research here). It reads `/directory.json` (`src/pages/directory.json.ts`) when it builds: the 69 programs and resources as plain text, with their sources' library addresses, and the region map. So a change to the directory page reaches that service at its next build. Its corrections post to this Worker's `/api/suggest`, like this site's.
- **`/timeline/` is the California public computing timeline**, the library's timeline directory page drawn as a plot over a dated list (`src/pages/timeline.astro`, `src/components/Timeline.astro`, `timelineRecords` in `src/lib/directory.js`). The plot has one lane for each kind and one grid dot for each year, so gaps and clusters show as they are. On the page it pins under the header, with kind and institution filters, Earlier and Later, and the left and right arrow keys. The home page shows the same plot after the explorer, still, its marks linked to the page. The rows' Title column names each event. Its records are written in the consortium's wiki and sent here like every directory page.
- The home page's Framework Report bar (`src/components/ReportProgress.astro`) fills from SB-53's signing (Sept. 29, 2025) to the report's due date (Jan. 1, 2027), with no label or dates, only its percent; the fill grows from empty once, when the bar comes into view (its shimmer went on Nov. 20, 2026: see Visual design). CaliforniaCompute.org shows the same bar, labelled.
- **Forms.** *Suggest or correct* (`src/components/SuggestDialog.astro`) takes a source, a correction, data or a question; the newsletter sign-up (`src/components/NewsletterForm.astro`, in the footer) takes an email address and sends nothing yet. Both post to `/api/*` on this Worker (`src/worker.js`), which checks each post with Cloudflare Turnstile and stores it in the D1 database `calcompute-community` (`schema.sql`). CaliforniaCompute.org posts to the same endpoints, and CaliforniaCompute.org's account request (`/access`) posts an email address to `/api/request`, stored in its own table; its copy of `src/lib/forms.js` must match it. A person reads every suggestion: `npm run submissions` prints the new ones, `npm run subscribers` the list, `npm run requests` the account requests, and `scripts/submissions.mjs` shows how to mark one read. Nothing a visitor sends changes the library by itself.
- The home page's five counts, the calendar, and the hollow markers in the graph for the consortium's calls and messages come from `library-wiki/activity.json`, which the consortium's team publishes. It holds kinds, dates, element letters and counts only.

## Visual design

The `frontend-design` skill governs how the site looks (the maintainer's call, Nov. 20, 2026): where an older note here or in the code disagrees, the skill wins. CaliforniaCompute.org's `AGENTS.md` (Conventions, "Visual design") has the full list. On this site:

- Labels are in sentence case, never in capitals or letter-spaced. An eyebrow appears only when it says more than its heading.
- Kunst Grotesk sets everything; monospace is for code only. Counts use tabular figures.
- Link text carries no "→"; "↗" marks a link that leaves the site.
- Middle dots separate values in data rows and tab titles only, never in a label or a sentence.
- Text meets WCAG AA. UC Blue is for fills and large type, never small text or under white text. Links are UC secondary Blue and turn UC Dark Blue on hover. Every focusable element shows a focus ring (`:focus-visible` in `global.css`), and every page has a skip link.
- No decorative gradient, blur or glow. The dot grid stays: it is the library's graph paper, a choice for its laboratory register.
- Cards and covers have a border and no resting shadow, and nothing lifts on hover.
- The home page's graph is the site's one moving thing. It shows the build's `/graph.png` until its live layout settles, centred right of the heading. The Report bar fills once. The timeline's cursor moves only when the reader scrolls or steps; on the home page the timeline does not move.
- `.btn`, `.chip` and `.card` sit in Tailwind's components layer, so a utility class on them wins; no `!` patches.
- A missing page gets `404.astro` (`not_found_handling` in `wrangler.jsonc`).
- Check a change on the rendered page, at desktop and phone width.

## Run it

A coding agent starts at [`AGENTS.md`](AGENTS.md). You need Node 22 (`.node-version`), and macOS, Linux or WSL for the build.

```bash
git clone https://github.com/CalCompute/library-wiki.git
git clone https://github.com/CalCompute/library-site.git
cd library-site && npm ci
npm run dev      # http://localhost:4321
npm test         # checks links, rehosting, the form parsers, and that the library holds only its own material
```

## Deploy

A Cloudflare Worker serves the built site as static assets (`wrangler.jsonc`), and runs `src/worker.js` for `/api/*` only. Cloudflare builds and deploys it from GitHub. There are no workflows or tokens; the one secret, `TURNSTILE_SECRET`, is set on the Worker in the dashboard.

- **Worker:** `calcompute-public-library`, connected to `CalCompute/library-site`, branch `main`, custom domain https://research.californiacompute.org.
- **Build command:** `git clone https://github.com/CalCompute/library-wiki.git ../library-wiki && npm run build`. The full clone gives the GitHub view on the home page each file's last change.
- **Deploy command:** `npx wrangler deploy`. It uploads `dist/`. Node comes from `.node-version`.
- **Memory:** the Astro build peaks at about 2.5 GB, past Node's default heap on Cloudflare's build machine, so `npm run build` gives it 4 GB (`NODE_OPTIONS=--max-old-space-size=4096`). Without it the build dies with "JavaScript heap out of memory" (Nov. 10, 2026). An uncached build takes about eight minutes.
- **Library changes:** Cloudflare watches only this repo. A push to `CalCompute/library-wiki` changes nothing on the site by itself; its content appears on the next build here. To publish library changes, push to this repo (an empty commit is enough: `git commit --allow-empty -m "Rebuild for library-wiki <sha>"`).

### Forms: one-time setup

Do these once, in this order, before the first push that carries `src/worker.js`. None of them is a deploy.

1. Cloudflare dashboard → Turnstile → Add widget, Managed mode. Hostnames `californiacompute.org` (it covers `www.` and `research.`) and `californiacompute-org.pages.dev` (the main site's previews). Put its site key in `SITEKEY` in `src/lib/forms.js` here and in CaliforniaCompute.org's `site/src/lib/forms.js`.
2. Workers & Pages → `calcompute-public-library` → Settings → Variables and Secrets → add the secret `TURNSTILE_SECRET` with the widget's secret key. Without it every post is refused.
3. `npx wrangler d1 create calcompute-community`, put the `database_id` it prints in `wrangler.jsonc`, then `npx wrangler d1 execute calcompute-community --remote --file schema.sql`. Run that last command again whenever `schema.sql` gains a table (every statement is `IF NOT EXISTS`), before the push that uses it.

To run the forms locally: `npm run build`, `npx wrangler d1 execute calcompute-community --local --file schema.sql`, a `.dev.vars` file with `TURNSTILE_SECRET=1x0000000000000000000000000000000AA` (Turnstile's always-pass test secret), then `npx wrangler dev` (http://localhost:8787).

## Credits

The CalCompute wordmark, icon, favicons, member photos and institution marks in `public/` come from the CalCompute public site. Most marks of the research institutions directory came to that site from Wikimedia Commons (Sept. 29, 2026); each mark is used only to name its own institution. The Google Drive, Docs and Sheets icons are public-domain SVGs from Wikimedia Commons. Kunst Grotesk is the site font.
