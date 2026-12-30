# Kopi & Treats — Website

Marketing website for **Kopi & Treats**, a coffee shop (kopi + baked treats) with two branches.
Tagline: *Sip. Savour. Smile.*

**Scope (decided):** four pages.
- **`/`**: a long scrolling home page. Branches and Events in the nav scroll smoothly to sections on it.
- **`/menu`**: the full menu.
- **`/about`**: the family story, values and both branches.
- **`/gallery`**: guest photos in a masonry grid with a lightbox.
- **`/review`**: QR-code landing page for the cafés. A short hero, the review banner (one button per branch, which asks "Google or Tripadvisor?") and links to the menu and home. It has `noindex` and isn't in the sitemap.

Other routes go to a 404 page.

## Repository layout

```
Kopi and Treats Website/
├── CLAUDE.md            ← this file
├── UI Design/           ← design source of truth (read-only)
│   ├── Kopi and treats UI.png   2880×8000 @2x render of the 1440px-wide artboard
│   └── Kopi and treats UI.zip   HTML export (G-Socials-Offers.dc.html): exact values
├── Assets/              ← raw brand assets (originals; optimized copies live in Frontend/src/assets). Guests/ = guest photos
├── Frontend/            ← the React app
└── Backend/             ← empty, out of scope
```

**Menu page design:** `Menu page - K&T.png` and `Menu page - K&T - html/Menu.dc.html` at the repo root.

**About page design:** `UI Design/About page-html/About.dc.html`. There is no PNG; render it by serving that folder locally and screenshotting it.

**Design source of truth (home):** `G-Socials-Offers.dc.html` inside the zip. Its inline styles hold the
precise values. Use the PNG for visual checks. The artboard is 1440px wide.
**Gotcha:** the export uses `content-box` sizing, so its `max-width: 1240px; padding: 0 24px`
means 1240px of *content*. Our containers use border-box, so their max-width tokens include the
gutters (1288 / 1384).

## Stack

- Vite 8 + React 19 + TypeScript 6 (strict)
- Tailwind CSS v4: CSS-first theme in `src/styles/theme.css` (`@theme`). This is the single
  source of truth. The default palette is reset, so only brand colours exist. Every token is
  also a CSS variable (e.g. `var(--color-espresso)`), which the SVG illustrations use.
- React Router 7 in **framework mode as a static site** (`@react-router/dev`, `ssr: false`). Every page is prerendered to HTML at build time, so crawlers and link previews see full content; React then hydrates it in the browser. `@react-router/node` and `isbot` are build-time requirements only: nothing runs on a server.
- `clsx`

### Commands (run in `Frontend/`)

```
npm install
npm run dev       # react-router dev
npm run build     # tsc -b && react-router build && scripts/postbuild.mjs  → dist
npm run preview   # serves dist/ with Cloudflare's static-asset rules (scripts/preview.mjs), default port 4173; pass -- --port N
npm run lint
```

### Environment variables

- `Frontend/.env.example` is committed and documents every variable.
- `Frontend/.env.local` holds the real values. It is git-ignored, along with `.env` and `.env.*` other than the example.
- Variables:
  - `VITE_GOOGLE_MAPS_API_KEY`: Google Maps Platform key. Enable the **Maps Embed API** for it.
  - `VITE_GOOGLE_MAPS_MAP_ID`: optional, needed for Advanced Markers and cloud map styling.
- Typed in `src/env.d.ts`. Read them with `import.meta.env.VITE_…`.
- `VITE_` values are bundled into the public JS, so the key **must** be restricted by HTTP referrer and API in Google Cloud.
- Restart the dev server after changing them.

---

## Design tokens (`src/styles/theme.css`)

### Colours
| Token | Hex | Use |
|---|---|---|
| `espresso` | `#341a0e` | Text, hero/footer bg, dark cards |
| `espresso-deep` | `#1f0f07` | Phone bezel |
| `roast` | `#4f2a17` | Photo well on dark cards |
| `bean-500/600/700` | `#7a4126` `#6b3a1f` `#5a2f19` | Coffee beans. 600 is also used for Optima taglines |
| `cocoa` | `#5a3a2a` | Body copy on latte cards |
| `caramel` | `#a4500a` | Section taglines |
| `brick` | `#a63a1c` | Red accent |
| `orange` / `orange-soft` | `#f79420` / `#fbb35c` | Primary CTA, orange card + well |
| `sky` / `sky-soft` | `#10b9ff` / `#7fd5fb` | Sky card + well, story badge |
| `sky-pale` / `sky-mist` / `sky-well` / `sky-ink` | `#d6f2ff` `#a9e2fd` `#8fd8fc` `#0b6e99` | Menu page: fizzy panel, cold-coffee well, fizzy tagline/leaders |
| `cocoa-soft` | `#6b4a3a` | Menu page: small item notes on light panels |
| `cocoa-dark` | `#4a2a1a` | About page: long-form story copy |
| `latte` / `latte-deep` | `#f2d7b3` / `#e4c08f` | Light cards, banner, wells, borders |
| `cream` / `cream-soft` | `#fff4e2` / `#fff8ee` | Text on dark / offers panel |
| `paper` | `#f6ecdd` | Page background |
| `facebook` | `#1877f2` | Facebook brand blue (Facebook icon button hover) |
| `whatsapp` | `#25d366` | WhatsApp brand green (contact section button) |

### Typography
- `font-display`: **Brother** Bold (always uppercase)
- `font-script`: **Optima** Regular (lowercase taglines)
- `font-sans`: **Inter** variable

Type-scale utilities:
- `text-hero`: clamp 76–200px / 0.86
- `text-menu-hero`: clamp 80–180 / 1 (menu page H1)
- `text-category`: clamp 40–60 / 1.08 (menu panel titles)
- `text-section`: clamp 48–76 / 0.95
- `text-banner`: clamp 48–80 / 0.9
- `text-offers`: clamp 44–64 / 0.92
- `text-branch`: 38 / 0.95
- `text-branch-lg`: clamp 36–44 / 1.05 (about page branch names)
- `text-quote`: clamp 44–80 / 1.08 (about page promise)
- `text-card`: 34 / 1
- `text-price`: 32
- `text-tagline`: 21–26
- `text-tagline-sm`: 20–24
- `text-tagline-lg`: 24–32 (menu hero kicker)
- `text-tagline-xs`: 19–22 (menu panel taglines)
- `text-lead`: 18 / 1.6
- `text-body`: 16 / 1.6
- `text-story`: 17 / 1.7 (about page story copy)
- `text-button`: 13
- `text-label`: 11

Tracking utilities: `tracking-header-cta` .08em, `tracking-button` .1em, `tracking-nav` .12em,
`tracking-label` .14em, `tracking-label-wide` .16em, `tracking-tag` .06em.

### Radii, shadows, layout
- **Radii:** `rounded-pill` 999, `rounded-card` 26, `rounded-section` 28, `rounded-photo` 18,
  `rounded-photo-lg` 20, `rounded-well` 22 (menu photo wells), `rounded-phone` 38, `rounded-phone-screen` 30
- **Shadows:**
  - `shadow-banner` (events banner)
  - `shadow-phone`
  - `shadow-offset`: solid espresso 4px, on the gathering CTA
  - `shadow-lift`: card hover
  - `shadow-float`: menu category pill bar
- **Containers:** `max-w-wide` (header/hero), `max-w-main` (content/footer), via `<Container size>`

---

## Component breakdown

**Layout** (`components/layout/`)
- `SiteLayout`: skip link, `<Outlet/>`, `Footer`, all inside `OrderDialogProvider` so any page (and the header) can open the order dialog. Calls `useScrollToHash`.
- `PageHero`: inner-page hero (kicker, title, intro) inside `HeroBand`, used by Menu, About and Gallery.
- `HeroBand`: the dark espresso band at the top of every page, containing `Header` and `BeanScatter`, with the page's hero content passed as children. Takes the page's `links`.
- `Header`: takes `links` (`homeNav`, `menuPageNav`, `aboutPageNav`, `galleryPageNav` or `reviewPageNav`). A link with `current: true` is shown in orange and gets `aria-current="page"`.
  - At `lg` and up: `1fr auto 1fr` grid (nav · logo · "Order ahead"). The home nav has five links; they only fit the 1024px column at 13px / .08em / 14px gaps, so that applies from `lg` and the design's 14px / .12em / 28px returns at `xl`.
  - Below `lg`: logo + `MobileMenu`.
- `MobileMenu`: hamburger and full-screen espresso drawer. Closes on Esc, locks body scroll, returns focus to the toggle.
- `Footer`: `WaveDivider`, logo + underlined nav, then a bottom bar.
- `Container`: `size="wide" | "main"`.

**UI primitives** (`components/ui/`)
- `Button`: a link (`href`) or, with `onClick`, a `<button>` (`opensDialog` adds `aria-haspopup`). `variant` primary / dark / brick / outline-dark / outline-light; `size` header / md / lg / xl (52px, menu CTA); optional `offsetShadow`.
- `IconButton`: 50px circular social link. `tone="facebook"` fills Facebook blue on hover.
- `SmartLink`: router `Link` for paths starting with `/`; `<a>` otherwise; external links open in a new tab.
- `Chip`, `Eyebrow` (outlined pill above titles; its `mb-3` adds space on top of the parent's gap), `DisplayHeading` (`size` maps to the type scale), `Tagline`.
- `SectionHeading`: the tagline is optional. `spacing="loose"` (16px gaps, 1.05 leading) is for the menu page.
- `PhotoFrame`: image well (`cover` / `contain`) or a labelled placeholder.
- `Logo`: cream long logo, taken from the design export; the `Assets/Logos` files are dark only.
- `DottedRule`.
- `CtaBanner`: closing latte banner with title, tagline and two actions, each `{ label, href }` or `{ label, onClick }` ("Hungry yet?" on Menu, "Pull up a chair" on About).

**Icons / illustrations**
- `components/icons/index.tsx`: every stroke icon.
- `components/illustrations/`: `CoffeeBean`, `BeanScatter`, `OrderAheadBadge` (ring text spins slowly, `motion-safe` only), `MiniCup`, `WaveDivider`.

**Sections** (`features/`)
- `home/HeroSection`: header, beans, H1, the iced-coffee photo (replaces the design's cup illustration), and the badge.
- `home/Snowfall`: seasonal snow overlay, home page only. It stops by itself at `snowfall.endsAt` (`data/seasonal.ts`, end of 31 December 2026 Sri Lanka time), checked in the browser so no redeploy is needed. Decorative: `pointer-events-none`, `aria-hidden`, off for reduced motion, half the flakes below `sm`.
- `home/FeatureChips`
- `home/MenuPreview` with `menu/MenuCategoryCard`, then a dark "See the full menu →" button (`Button variant="dark"`). The grid uses **subgrid** rows (`row-span-3 grid-rows-subgrid`), so titles, photos and CTAs line up even when a title wraps.
  - Each card is an `<article>`. The title and photo are one link to the menu section (`row-span-2` subgrid). "Order online →" is a separate `<button>` that opens the branch picker; a button can't sit inside a link.
- `ordering/` (online ordering):
  - `OrderBanner` (`#order`, right after the menu preview): "Order online" latte banner with one direct link per branch: "Order on PickMe Food" (Galle) and "Order on Uber Eats" (Unawatuna).
  - `OrderDialog`: native `<dialog>` + `showModal()`, which gives focus trap, Esc, backdrop click to close, an inert page and body scroll lock. Its branch picker shows each branch as one link to its store on the app it's on.
  - `OrderDialogProvider` (in `SiteLayout`) renders the single dialog. Open it with `useOrderDialog()(view?)` from `orderDialogContext.ts`; `view` is `'ahead'`, `'gathering'`, or `'any'` (default).
  - **Order ahead** (header, mobile drawer, menu page "Order ahead →") opens the `'ahead'` view, with three choices:
    - Food & drinks: switches to the branch picker (with a Back button). Food can't be ordered on the site, so it always goes to PickMe Food / Uber Eats.
    - An event or gathering: switches to the gathering form (with a Back button).
    - Something else: opens WhatsApp with a pre-typed message (`whatsappMessages` in `data/contact.ts`).
  - `GatheringForm` (`'gathering'` view, also opened by "Plan a gathering →" on the events banner):
    - Asks for occasion (a list, plus "Something else" with a free-text field), date (today or later), time, number of people (2–200), branch and optional notes. All but notes are required, using native validation.
    - Submitting opens WhatsApp in a new tab with the details written out by `gatheringMessage()`, then closes the dialog. If a popup blocker refuses, it opens in the same tab.
    - Copy and occasions are in `gatheringForm` (`data/contact.ts`).
  - Copy and the platform list are in `data/ordering.ts`; per-branch store URLs are `orderLinks` in `data/branches.ts`. List only the apps a branch is on: `deliveryOptions` (`data/ordering.ts`) builds the banner and picker from them. If that changes, also update the FAQ and the "Food & drinks" line, which name the apps.
- `home/GatheringsBanner` (`#events`)
- `home/OffersSection` (`#offers`) with `offers/SocialPhones`, `PhoneFrame`, `OfferPostScreen`, `StoryScreen`
- `branches/BranchesSection` (`#branches`) with `branches/BranchCard`
- `gallery/GallerySection` (`#gallery`, after Branches): "Life at the corner" photo mosaic, then "See the full gallery →" (dark) and "See more on Instagram". Every tile is a real photo: the large tile is the guests' group shot, the tall one a guest portrait, plus latte art, treats, the Unawatuna storefront and the barista (`Assets/Barista serving.avif`, 740px, so keep it in a small tile). Tiles come from `data/gallery.ts`; each `shape` (`large` 2×2, `tall` 1×2, `regular`) sets its grid span. 2 columns below `lg`, 5 at `lg` and up; source order is the placement order. There's no design export for this section; it was built from a screenshot.
- `contact/ContactSection` (`#contact`, last on the home page): "Say hello" panel with a green "Chat on WhatsApp" button and a call link. Copy is in `data/contact.ts`; the number is `site.whatsapp` and links are built by `lib/whatsapp.ts` (`whatsappUrl(message?)` → `wa.me`). The footer nav links to it.
- `home/FaqSection` (`#faq`, between the gallery and reviews): a latte `rounded-section` panel with cream question cards, and `mb-12` before the reviews banner. "Good to know" accordion built on native `<details>`/`<summary>` (no JS; several can be open). Items are in `data/faq.ts`. Each has an optional `link`; `showBranchHours` lists each branch's address and hours from `data/branches.ts`. Answers only repeat facts stated elsewhere on the site.
- `gallery/ReviewBanner` (`#reviews`, home and `/review`): "Enjoyed your visit?" espresso banner with one button per branch. Each opens `gallery/ReviewDialog` (native `<dialog>`), which offers Google or Tripadvisor. Links are `reviewLinks` in `data/branches.ts`; copy and platforms are `reviewDialog` / `reviewPlatforms` in `data/gallery.ts`. Keep both options equally visible and never steer unhappy guests away from either.
- `branches/BranchMap`: Google Maps embed (Maps Embed API, `place` mode) at the top of both branch cards, in place of a photo (branches have no photos). With no API key it renders a "View on Google Maps" link panel instead. URLs come from `lib/maps.ts`; "Get directions" uses the keyless `maps/dir/?api=1` URL.
- `menu-page/`:
  - `MenuHero`
  - `MenuCategoryNav`: floating pill bar overlapping the hero. It wraps at `lg` and up and scrolls sideways below that.
  - `MenuGroup`: section heading plus rows.
  - `MenuPanelCard`: `layout="wide"` puts the photo beside a two-column list; `"stacked"` puts the photo on top, for half-width pairs. The `theme` sets background, tagline, leader and note colours.
  - `PriceList`: name, dotted leader, price.
  - `MilkOptions` (`#milk-options`): "Make it your way" sky band after the Tea / Iced tea pair, showing the almond, coconut, oat and soya milk illustrations as circles. It's a `{ kind: 'milk' }` row in `data/menuPage.ts`; the four circles sit 2×2 below `sm` and in one row above.
- `gallery/` (gallery page):
  - `GuestPhotoGrid`: masonry with CSS columns (2 → 3 at `sm` → 4 at `lg`). Each photo keeps its own shape and is a button that opens the lightbox. The first 4 load eagerly.
  - `PhotoLightbox`: full-screen native `<dialog>`. Prev/next buttons and ←/→ keys wrap around; Esc, ✕ or a click on the background closes it. Shows the alt text as a caption and "n / total".
  - Photos are in `data/guests.ts` (`GalleryPhoto`: `thumb` 700px for the grid, `full` 1400px for the lightbox). Page copy is `galleryPage` in `data/gallery.ts`.
- `about/`:
  - `MuralFigure`: full-bleed family mural (transparent V cut-out) and caption.
  - `StorySection`, `ValuesSection` (three value cards), `PromiseBand` (full-bleed espresso quote).
  - `AboutBranchCard`: map, badge (moved off the image so it doesn't cover Google's place card), name, tagline, address and hours.

**Pages:** `HomePage` (`/`), `MenuPage` (`/menu`), `AboutPage` (`/about`), `GalleryPage` (`/gallery`), `ReviewPage` (`/review`), `NotFoundPage` (`*`).
- Routes are declared in `src/routes.ts`. Each `src/routes/*.tsx` module default-exports its page (from `pages/`) and exports `meta`.
- `src/root.tsx` is the HTML document: font preloads, favicon, `<Meta/>`, `<Links/>`, `<Scripts/>`. Global CSS is imported there.
- Pages contain no `<title>`; `meta` supplies it.

## SEO and crawlers

- **Per-page tags:** `pageMeta(page)` in `lib/seo.ts` returns the title, description, canonical URL, Open Graph and Twitter card for each page.
  - Copy is in `data/seo.ts`.
  - The canonical origin is `site.url` (`https://kopiandtreats.com`, no www).
  - Pages with `noindex: true` in `data/seo.ts` (404 and `/review`) get `noindex` instead of a canonical.
- **Structured data:** `businessJsonLd()` (home page only) outputs schema.org JSON-LD: a WebSite (site name), an Organization and one `CafeOrCoffeeShop` per branch. Each branch is named "Kopi & Treats <branch>", the same as its Google Business Profile, and `hasMap` is its `mapsLink`.
  - It uses each branch's `postal` address, `coordinates`, phone and machine-readable `openingHours` (`data/branches.ts`). Keep `postal` and `openingHours` in step with the display `address` and `hours`.
  - No ratings: self-published reviews are against Google's guidelines.
- **Prerendering:** `react-router.config.ts` lists `/`, `/menu`, `/about`, `/gallery`, `/review` and `/404`. A new page goes in that list, in `scripts/postbuild.mjs` and in `public/sitemap.xml`.
- **`scripts/postbuild.mjs`:**
  - Flattens `build/client/<page>/index.html` to `<page>.html`, which Cloudflare serves at `/menu` (a folder `index.html` would redirect to `/menu/`, off the canonical URLs).
  - Moves the finished site from `build/client` to `./dist` and deletes `build/` (the server bundle is only used while prerendering).
  - Turns the `/404` prerender into `404.html`. Cloudflare serves it, with a real 404 status, for unknown paths.
- **`public/` files:**
  - `favicon.png` (512px): the wordmark without the tagline, on a latte rounded square, so it shows on dark browser tabs. `apple-touch-icon.png` (180px) is a full square, because iOS adds its own corners.
  - `og-image.jpg`: 1200×630 share image, kept as JPEG for link-preview crawlers.
  - `logo.png`: square dark logo on white, used as the Organization logo.
  - `robots.txt` and `sitemap.xml`.
  - `_headers`: one-year caching for hashed `/assets/*`.

## Deployment (Cloudflare Workers, static assets)

The Cloudflare project is a **Worker** (Git-connected Workers Builds), not a Pages project. It serves `./dist` as static assets, with no Worker script.

- **`Frontend/wrangler.jsonc`:** `name` (must match the Worker's name, `kopi-and-treats`), `compatibility_date`, and `assets.directory: ./dist` with `not_found_handling: "404-page"`.
  - Don't use `pages_build_output_dir`: it makes Wrangler treat the project as Pages, and `wrangler deploy` then fails with "Workers-specific command in a Pages project".
  - Check it locally with `npx wrangler deploy --dry-run` after a build.
- **Dashboard → Settings → Build:**
  - Root directory `Frontend`, build command `npm run build`, deploy command `npx wrangler deploy`.
  - **Build** variables (not runtime): `VITE_GOOGLE_MAPS_API_KEY`, and `NODE_VERSION` = `24`. Vite reads the key at build time.
- **Dashboard → Settings → Domains & Routes:**
  - Add `kopiandtreats.com` and `www.kopiandtreats.com` as custom domains.
  - Add a Cloudflare **Redirect Rule**: hostname equals `www.kopiandtreats.com` → `https://kopiandtreats.com${path}`, 301, preserve query string.
  - Once the domain works, turn off the `*.workers.dev` URL so only kopiandtreats.com is indexed.
- **Maps key:** allow `https://kopiandtreats.com/*` in its HTTP referrer restrictions.
- **After launch:** verify the domain in Google Search Console and Bing Webmaster Tools, and submit `https://kopiandtreats.com/sitemap.xml`.

### Section anchors
- Home: `#top` (hero) · `#menu` · `#order` · `#events` · `#offers` · `#branches` · `#gallery` · `#faq` · `#reviews` · `#contact`
- About page: `#top` · `#branches`
- Menu page: `#hot-coffee` `#cold-coffee` `#tea` `#iced-tea` `#milkshakes` `#frappe` `#fizzy` `#bubble-tea` `#waffles` `#cakes`
- Both pages: `#main` (skip-link target)

Internal links use the forms `/#branches` and `/menu#waffles`. `useScrollToHash` handles smooth scrolling (respecting
reduced motion) and also works when the same link is clicked twice or when coming from the 404 page.

## File structure (`Frontend/`)

```
Frontend/
├── react-router.config.ts (static prerender) · wrangler.jsonc (Workers static assets: ./dist) · vite.config.ts (@ alias → src) · tsconfig*.json · eslint.config.js
├── scripts/     postbuild.mjs (flat page files + 404.html) · preview.mjs (Cloudflare-like local server)
├── public/      favicon.png · apple-touch-icon.png · og-image.jpg · logo.png · robots.txt · sitemap.xml · _headers
└── src/
    ├── root.tsx (HTML document) · routes.ts (route config) · routes/ (site-layout · home · menu · about · gallery · review · not-found)
    ├── styles/      index.css · theme.css · fonts.css
    ├── assets/
    │   ├── fonts/   brother-bold.woff · optima-regular.woff · inter-var.woff2
    │   ├── logos/   logo-long-light.webp · logo-compact-dark.webp
    │   └── images/  iced-coffee · hot-latte · strawberry-waffles · iced-tea · treats-box · milkshake ·
    │                mocha-frappe · family-mural · black-tea · bubble-tea · blue-curacao · blue-curacao-square · milk-almond/coconut/oat/soya · latte-art · dalawella-storefront · barista-serving (.webp)
    │                guests/  22 guest photos, each `<name>.webp` (1400px) + `<name>-sm.webp` (700px)
    ├── components/
    │   ├── layout/        SiteLayout · HeroBand · PageHero · Header · MobileMenu · Footer · Container
    │   ├── ui/            Button · IconButton · SmartLink · Chip · Eyebrow · DisplayHeading ·
    │   │                  Tagline · SectionHeading · PhotoFrame · Logo · DottedRule · CtaBanner
    │   ├── icons/         index.tsx
    │   └── illustrations/ CoffeeBean · BeanScatter · OrderAheadBadge · MiniCup · WaveDivider
    ├── features/
    │   ├── home/      HeroSection · Snowfall · FeatureChips · MenuPreview · GatheringsBanner · OffersSection · FaqSection
    │   ├── menu/      MenuCategoryCard
    │   ├── offers/    SocialPhones · PhoneFrame · OfferPostScreen · StoryScreen
    │   ├── branches/  BranchesSection · BranchCard · BranchMap
    │   ├── gallery/   GallerySection · ReviewBanner · GuestPhotoGrid · PhotoLightbox
    │   ├── contact/   ContactSection
    │   ├── ordering/  OrderBanner · OrderDialog · GatheringForm · OrderDialogProvider · orderDialogContext
    │   ├── menu-page/ MenuCategoryNav · MenuGroup · MenuPanelCard · PriceList · MilkOptions
    │   └── about/     MuralFigure · StorySection · ValuesSection · PromiseBand · AboutBranchCard
    ├── pages/     HomePage · MenuPage · AboutPage · GalleryPage · ReviewPage · NotFoundPage
    ├── data/      site · navigation · features · menu (home preview) · menuPage (full menu) · about · branches · offers · gallery · guests · ordering · contact · faq · seo · seasonal · images
    ├── hooks/     useScrollToHash · useScrollReveal · useLockBodyScroll
    ├── lib/       maps (embed / directions / search URLs) · whatsapp (wa.me links) · seo (meta tags, JSON-LD)
    └── types/     content.ts
```

## Content

All copy and image wiring lives in `src/data/`. Components contain no hard-coded content.

**Home menu cards** (`data/menu.ts`). Each card links to its menu-page section:
Hot latte → `/menu#hot-coffee`, Strawberry waffles → `/menu#waffles`, Iced Kopi → `/menu#cold-coffee`, Iced tea → `/menu#iced-tea`.

| Card | Image | Theme |
|---|---|---|
| Hot latte | hot coffee | espresso |
| Strawberry waffles | waffles | latte |
| Iced Kopi | iced coffee | sky |
| Iced tea | iced tea | orange |

The card sub-labels were written to fit the new names. Change them freely.

**Hero:** the iced-coffee cut-out PNG (transparent background, trimmed).

**Gatherings banner:** treats box photo.

**Full menu** (`data/menuPage.ts`): every item and price from the menu design. Prices are stored as numbers in LKR and formatted with `formatPrice`.

| Panel | Photo |
|---|---|
| Hot coffee | hot latte |
| Cold coffee | iced coffee |
| Iced tea | iced tea |
| Milkshakes | milkshake |
| Bubble tea | Nutella bubble tea (`Assets/K&T - Bubble tea.heic`) |
| Waffles | strawberry waffles |
| Cakes | treats box |

A panel can have an optional `body` sentence above its price list (Cakes, Bubble tea). **Bubble tea** items and prices come from the café's own bubble tea menu (December 2026), in three groups: syrup based (popping), milk based (popping only) and milk based (popping or tapioca). Don't use Uber Eats prices: they are higher. The FAQ reads brownie prices from the menu with `menuItemPrice()`.

Frappe uses the mocha frappe photo. Tea uses the Americano photo (no tea photo was supplied) and Fizzy drinks uses the Blue Curacao photo (`UI Design/Menu images/Blue Curacao.JPG`; apply EXIF rotation when converting). Swap them when real photos exist. Originals: `Assets/Menu images/` (HEIC: convert with `sips -s format png` first).

**Branches** (`data/branches.ts`): **Galle** (first branch, home of the family mural) and **Unawatuna** (called Dalawella until December 2026; the street address is Matara Road, Dalawella). Names, badges and taglines come from the About design and are shared by the home and About pages.

**About page** (`data/about.ts`): all story, values, promise and banner copy. The mural is `Assets/Kopi and Treats family art work for about.png`.

**Still placeholders, deliberately** ("leave the other specifics for now"):
- Branch postcodes (`postal.postalCode`) and Google Place IDs (`placeId`) in `data/branches.ts`. A Place ID pins the exact listing on the maps.
- `[PRICE]`, `[HANDLE]`, `[WEBSITE]` and the social URLs (`data/site.ts`)
- Branch street addresses (`data/branches.ts`). Both branches' phone and call link use the WhatsApp Business number, +94 76 765 4165. Maps and directions use, in priority order, `placeId` → `coordinates` ({ lat, lng }) → `mapQuery` ("Kopi & Treats, <area>, Sri Lanka").
- Offer and story mockup copy (`data/offers.ts`). It is real text in the HTML, so only name a specific offer while it is running. The story photo is the Blue Curacao square crop, and the post avatar is the compact dark logo on white (`assets/logos/logo-compact-dark.webp`)

## Responsive rules

| Area | Below `sm` (< 640px) | `sm`–`lg` (640–1023px) | `lg` and up (≥ 1024px) |
|---|---|---|---|
| Header | Logo + hamburger | Logo + hamburger | As designed |
| Hero | Smaller beans, 2 hidden; cup about 300px tall; 96px badge | Badge grows | As designed |
| Menu grid | 1 column | 2 columns | 4 columns |
| Events banner, Offers | Stacked (flex-wrap with design flex-bases) | Stacked | Side by side |
| Phone mockups | Scaled 0.6 (0.75 at 420px and up) | Full size | Full size |
| Branches | 1 column (`auto-fit minmax(min(320px,100%))`) | 2 columns | 2 columns |
| Footer | Stacked and centred | — | One row |

There must be no horizontal scroll at 320px or wider. Flex children that hold fixed-width
content need `min-w-0`.

## Conventions

- Match the design's exact values through tokens. Arbitrary values (`h-[230px]`) are OK for one-off design dimensions.
- Function components, typed props, named exports, `@/` imports.
- Variants go in typed lookup maps, not nested ternaries.
- `clsx` does **not** resolve Tailwind conflicts. To hide a component whose base classes set
  `display` (e.g. `Button`), wrap it in an element rather than passing `hidden`.
- **Accessibility:**
  - Semantic landmarks and `aria-labelledby` on sections.
  - Decorative SVGs get `aria-hidden`. Phone mockups use `role="img"`.
  - Visible orange focus ring. `motion-safe` for all animation.
- **Scroll reveal:** add `data-reveal` to an element to fade it in and lift it 32px the first time it scrolls into view (`hooks/useScrollReveal.ts`, called in `SiteLayout`; CSS at the end of `styles/index.css`).
  - Elements that reveal together are staggered 90ms apart, top to bottom.
  - It only runs when a head script in `root.tsx` adds `.reveal` to `<html>` (JS on, reduced motion off), so the prerendered HTML stays visible to crawlers. That's also why `<html>` has `suppressHydrationWarning`.
  - It uses a one-shot animation with `fill: backwards`, so it never fights an element's own hover transitions. Put it on headings, banners, cards and tiles; never on the hero (above the fold).
- **Page-load entrance:** hero content uses `data-enter="0"…"3"` (`enter` prop on `DisplayHeading`) for the same fade-and-lift on load, staggered by step: every page hero, the home cup and badge, the menu category bar and the 404 page. It's pure CSS (`motion-safe` media query), so it plays before JS loads and again on each client-side page change. Don't combine it with `data-reveal`.
- **Images:** webp for everything under `src/assets` (only `public/` keeps PNG/JPEG: favicon, `logo.png` and `og-image.jpg`, for crawler and browser support), explicit `width`/`height`, `loading="lazy"` below the fold. Process originals from `Assets/` with `cwebp`.
- **Fonts:** browsers can't load `Optima.ttc`, so Regular was extracted to WOFF; Brother was converted OTF → WOFF.
  - Before launch, confirm the **web-embedding licences** for Brother and Optima.
- Visual QA: `npm run build`, then serve with `npm run preview -- --port N` on a free port, check the port first, and stop only that process by its PID (other projects may run servers on 4173). Screenshot with headless Chromium at widths 1440, 820 and 390, and compare against the design PNG.
