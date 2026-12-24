# Tech26 — Everything Technology.

The corporate website for **Tech26**, based in Bengaluru and serving clients globally: a React
single-page application with immersive A-to-Z scrollytelling, an interactive WebGL hero, the
Tech26 product ecosystem (seven products, each with its own page), and dark and light themes.

- **Stack:** React 19 (JavaScript/JSX only), Vite 6, Tailwind CSS 4, React Router 7, GSAP +
  ScrollTrigger, Motion for React, Lenis, Three.js with React Three Fiber, Lucide icons,
  ESLint, Prettier and Vitest.
- **Output:** static files in `dist/`, deployable to Vercel, Netlify or any static host.

---

## Quick start

Requirements: Node.js 22.12 or newer and npm. (Vitest 5, used for the test suite, needs Node 22.12+.)

```bash
npm install
cp .env.example .env      # then fill in your real values
npm run dev               # http://localhost:5173
```

| Command                | What it does                                                         |
| ---------------------- | -------------------------------------------------------------------- |
| `npm run dev`          | Start the development server with hot reload                         |
| `npm run build`        | Production build, then write per-route SEO heads, sitemap and robots |
| `npm run preview`      | Serve the production build locally (http://localhost:4173)           |
| `npm run lint`         | ESLint across the project                                            |
| `npm test`             | Run the Vitest suite once                                            |
| `npm run format`       | Format everything with Prettier                                      |
| `npm run brand-assets` | Regenerate product logos and share cards (see [Products](#products)) |

---

## Configuration

All site-specific values live in environment variables, read by
[`src/config/site.js`](src/config/site.js). See [`.env.example`](.env.example) for the full,
commented list. **Set these before going live:**

| Variable               | Purpose                                                                  | Default when empty              |
| ---------------------- | ------------------------------------------------------------------------ | ------------------------------- |
| `VITE_SITE_URL`        | Public URL — used for canonical links, Open Graph tags and `sitemap.xml` | `https://tech26-two.vercel.app` |
| `VITE_CONTACT_EMAIL`   | Shown across the site; demo requests are addressed to it                 | `tech26.co@gmail.com`           |
| `VITE_CONTACT_PHONE`   | Phone number                                                             | `+91 90808 95147`               |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number with country code, digits only                           | `919080895147`                  |
| `VITE_SOCIAL_*`        | Social profiles — only the ones you set are shown in the footer          | none                            |

An empty variable uses the default. A variable that is set wins, so check the values already saved in
the Vercel dashboard: an old placeholder there (for example `+91 00000 00000`) replaces the real
number on the live site. Set `VITE_SITE_URL` to the final domain when it changes.

`VITE_*` variables are embedded in the public bundle. **Never put secrets in them.**

### How visitors get in touch

There is no contact form. The contact page lists email, WhatsApp and phone, whichever are configured.
Set `VITE_WHATSAPP_NUMBER` to show the floating WhatsApp button on every page, the "Chat on WhatsApp"
button in the closing banner, and the links in the contact page and footer.

Service and product pages link to `/contact?service=mobile-apps` or `/contact?product=jewel26`,
which puts that name in the email subject and the first WhatsApp message
(`src/utils/contactLinks.js`).

**Demo requests.** "Request a demo" buttons (product pages, product cards, the mega menu and the
products page) open one form (`src/components/products/DemoRequestForm.jsx`), with the product
already chosen when it is opened from a product. The site has no server to send forms, so a valid
request opens the visitor's email app or WhatsApp with every field filled in, addressed to Tech26.
The confirmation says exactly that: nothing is sent until the visitor presses send. If the app does
not open, the visitor can open it again or copy the request. To receive requests directly instead,
connect the form to a form service or an API in `handleSubmit`, and only then show a "sent"
confirmation.

---

## Content

Content is kept out of components so it can be edited in one place:

| File                          | Contents                                                      |
| ----------------------------- | ------------------------------------------------------------- |
| `src/data/alphabet.js`        | The 26 letters and their capabilities (the A-to-Z story)      |
| `src/data/services.js`        | 12 services, groups, bento layout and engagement models       |
| `src/data/productIndex.js`    | Product names, categories, colours, marks and availability    |
| `src/data/products.js`        | Product page content: modules, workflows, FAQs, SEO           |
| `src/data/productPreviews.js` | Sample data for the illustrative product screens              |
| `src/data/industries.js`      | Industries, challenges and solutions                          |
| `src/data/technologies.js`    | The technology stack by layer                                 |
| `src/data/process.js`         | The seven delivery stages                                     |
| `src/data/clients.js`         | Client names, industries and locations for the home page      |
| `src/data/caseStudies.js`     | Demo case studies (`isDemo: true`)                            |
| `src/data/articles.js`        | Insights articles and categories                              |
| `src/data/company.js`         | About story, values, careers areas, hiring steps and openings |
| `src/data/legal.js`           | Privacy policy and terms text                                 |
| `src/config/seo.js`           | Page titles, descriptions and structured data for every route |

Before launch:

- **Case studies** are clearly labelled demo projects. Replace them with approved client work and
  set `isDemo: false`. Real outcomes can then be shown as business outcomes.
- **Open positions:** add roles to `openings` in `src/data/company.js`. When the list is empty the
  careers page shows a "send us your profile" message instead.
- **Legal pages** describe how this build handles data (no analytics cookies, theme stored
  locally, contact by email and WhatsApp). Have them reviewed by a qualified professional, and update them if
  you add analytics, cookies or other third-party services. Set `VITE_LEGAL_LAST_UPDATED`.
- No statistics, client counts, awards or testimonials are included. Add them only when they are
  real and verifiable.
- **Products** are all marked "Demo on request" (Web26: "Consultation on request"). Change
  `status` in `src/data/productIndex.js` when a product launches; see below.
- **Product screens** are illustrative concepts with sample data, and labelled as such. Replace
  them with real screenshots when they exist.

### Products

The seven products (Jewel26, Core26, Stay26, Books26, Trade26, Web26, POS26) are configured in
two files, and every product page, card, menu entry and SEO tag is generated from them:

- `src/data/productIndex.js`: name, letter, category, filters, accent colour, tagline and
  `status`. It is small because the header, footer and menus load it on every page. Text colours
  for each theme are derived from the accent so they always meet WCAG AA contrast.
- `src/data/products.js`: the page content (summary, challenges, modules and features, workflow,
  industries, benefits, FAQs, SEO title and description). It loads only with the pages that use it.

`status` is one of `available`, `beta`, `coming-soon` or `request-demo` (the default). Nothing is
shown as launched unless its status says so, and there are no sign-in or download buttons.

**Adding a product:** add an entry to both files with the same `slug`. Optionally add its screens
to `src/data/productPreviews.js` and its mark to `src/assets/brands/productMarks.js` (without one
it shows its letter). Then run `npm run brand-assets` to generate its logos and share card, or set
`ogImage: null` to use the site's default card. The route, sitemap entry, menus and footer link
follow automatically, and `src/data/products.test.js` checks the result.

**Brand assets.** `public/brands/` holds each product's mark and its logo for light and dark
backgrounds, as SVG with outlined text. `public/og/` holds the 1200 × 630 share cards.
`scripts/brand-assets.mjs` draws them from the same shapes and colours the site uses. It needs three
packages that the site does not, so install them first:

```bash
npm i --no-save opentype.js@1 @fontsource/sora@5 @resvg/resvg-js@2
npm run brand-assets
```

---

## Project structure

```
src/
  assets/          images, icons, fonts (see assets/README.md); brands/ holds the logo shapes
  components/
    animations/    SplitText, MaskReveal, Magnetic, Marquee, ScrollHighlight
    common/        Seo, Logo, Icon, ErrorBoundary, ClosingCTA, LegalPage, ScrollManager…
    layout/        RootLayout, Header, ServicesMegaMenu, ProductsMegaMenu, MobileMenu, Footer…
    products/      ProductLogo, ProductCard, ProductGrid, ProductHero, ProductPreview,
                   ProductWorkflow, ProductFeatures, ProductFAQ, DemoRequestForm/Dialog…
    three/         HeroVisual (loader + fallback), HeroParticles (R3F), particle shaders
    ui/            Button, PageHero, SectionHeading, Badge, BrowserFrame, ThemeToggle…
  config/          site.js (brand, contact, env), seo.js and productSeo.js (route metadata),
                   sitemap.js (every indexable route), theme.js (tokens)
  context/         ThemeProvider, SmoothScrollProvider (Lenis), DemoRequestProvider
  data/            all page content
  features/        home, services, products, industries, portfolio, insights
  hooks/           useMediaQuery, usePrefersReducedMotion, useTheme, useLenis/useScrollTo
  pages/           one component per route (lazy-loaded except the home page)
  routes/          AppRoutes.jsx, paths.js
  styles/          index.css — Tailwind 4 theme tokens, utilities, keyframes
  utils/           gsap.js (plugin registration), structuredData.js, device.js, cn.js
scripts/
  postbuild.mjs    per-route <head> prerendering, sitemap.xml, robots.txt, 404.html
  brand-assets.mjs product logos (public/brands) and share cards (public/og)
```

### Design system

Tokens live in [`src/styles/index.css`](src/styles/index.css) (`@theme`). Semantic colours
(`bg`, `surface`, `fg`, `muted`, `line`, `accent`) switch with `data-theme` on `<html>`, so one set
of utilities serves both themes. Dark is the default for everyone, whatever their device setting;
the toggle saves a visitor's own choice. The fluid type scale (`text-mega`, `text-display`, `text-h1` …
`text-lead`) uses `clamp()`. JavaScript consumers (WebGL) read `src/config/theme.js`.

Typefaces: **Sora** (display), **Manrope** (body), **JetBrains Mono** (alphabet indices and stage
numbers), self-hosted through Fontsource.

### Animation architecture

- **Lenis** smooth scrolling runs on GSAP's ticker and feeds `ScrollTrigger.update`, so Lenis,
  ScrollTrigger and tweens share one frame loop. It is disabled for `prefers-reduced-motion`.
- **GSAP** animations use `useGSAP` (from `src/utils/gsap.js`), which scopes tweens and
  ScrollTriggers to the component and reverts them on unmount.
- **Motion** handles UI and page transitions (route changes animate via `AnimatePresence`).
- **Pinned scrollytelling** (the A-to-Z story and the horizontal process) runs on portrait phones
  and tablets from 360 px wide, and on screens at least 1024 × 600 px. The query is `PINNED_QUERY`
  in `src/utils/pinned.js`. Landscape phones, narrower screens and reduced motion get the same
  content as a natural vertical layout. The stage is held by CSS `sticky` inside a tall section, and
  ScrollTrigger only scrubs the timeline: GSAP's own `pin` jitters on touch screens.
- **WebGL hero** needs WebGL, at least 4 CPU cores and 2 GB memory, no data-saver and no reduced
  motion; everyone else sees the static SVG version. With a mouse or trackpad it loads on the first
  interaction. On touch screens it loads shortly after the page has finished, with about half the
  particles, and sways by itself because there is no pointer to follow. It pauses when off-screen.
- **Hover effects on touch:** service illustrations play while their card is in view, and the
  product preview changes on tap.
- **Deferred sections:** on the home page, everything after the pinned process section mounts as
  the visitor approaches it (`DeferredMount`), or during idle time a few seconds after load. This
  halves the work done while the page loads. Only use it below the last pinned section.
- **Custom cursor** (`src/components/common/CustomCursor.jsx`): a dot plus a trailing ring that
  stretches with speed and bounces on click. Each click releases the next letters of the alphabet,
  and finishing Z releases a "26". It loads only for a mouse or trackpad, and not when the visitor
  prefers reduced motion, more contrast or forced colours. Text fields keep the native I-beam.
  Touch screens get the letters on each tap instead (`TapLetters.jsx`).
  Steer it with `data-cursor` on any link or button:
  - `data-cursor="stick"`: the ring wraps the control's own shape. `Button` sets this by default.
  - `data-cursor="View"` (any other word): shows that word in a filled disc. Keep it short.
  - No attribute: links and buttons grow the ring. Disabled controls show a struck-through ring.

  The rules live in `src/utils/cursorTarget.js` and its unit test.

- **three.js is pinned to the r182 line** (`^0.182.0`). `@react-three/fiber` 9.x still creates a
  `THREE.Clock`, which three r183 and later report as deprecated in the console. Lift the pin
  once R3F switches to `THREE.Timer`.

---

## SEO and accessibility

- Every route sets its title, description, canonical URL, Open Graph, Twitter card and JSON-LD
  (`Organization`, `WebSite`, `Service`, `SoftwareApplication`, `ItemList`, `Article`,
  `BreadcrumbList`) through `<Seo />`. Product schema lists features only: no ratings, reviews,
  offers or prices.
- Each product page has its own share card in `public/og/`; `/products` uses `og/products.png`.
- The share card is [`public/og-image.png`](public/og-image.png) (1200 × 630) and the home-screen
  icon is [`public/apple-touch-icon.png`](public/apple-touch-icon.png) (180 × 180). Replace both
  files at the same sizes to update them; the alt text lives in `src/config/site.js`.
- `npm run build` runs `scripts/postbuild.mjs`, which writes a copy of `index.html` for every
  route with that route's metadata already in the `<head>` (`dist/services/cloud-devops/index.html`
  and so on), plus `sitemap.xml`, `robots.txt` and a `noindex` `404.html`. Crawlers and link
  previews therefore see correct metadata without running JavaScript.
- **Prerendering evaluation:** page bodies are still rendered on the client. Google renders
  JavaScript, so the content is indexable, and the per-route heads cover social previews. If
  search performance on other engines becomes a priority, the next step is full HTML prerendering
  (for example a `react-dom/static` build step or migrating routes to a framework with static
  generation).
- Accessibility: semantic landmarks, a skip link, visible focus rings,
  keyboard-operable mega menus (arrow keys, Home, End, Escape), a focus-trapped demo request dialog, a focus-trapped mobile menu, WAI-ARIA tabs for the product showcase,
  screen-reader copy for the visual A-to-Z story, and reduced-motion support throughout.

---

## Deployment

The build output is the static `dist/` folder. Set your environment variables in the hosting
dashboard **before** building, because Vite embeds them at build time.

### Vercel

1. Import the repository in Vercel. The included [`vercel.json`](vercel.json) sets the framework
   (Vite), build command (`npm run build`), output directory (`dist`), SPA rewrites and caching
   headers.
2. Add the environment variables from `.env.example` under **Settings → Environment Variables**.
3. Deploy. Prerendered route files are served directly; any other path falls back to the app,
   which shows the custom 404 page.

CLI alternative: `npm i -g vercel`, then `vercel` (preview) and `vercel --prod`.

### Netlify

1. Create a site from the repository. The included [`netlify.toml`](netlify.toml) sets the build
   command, publish directory (`dist`), Node 22 and caching headers;
   [`public/_redirects`](public/_redirects) provides the SPA fallback.
2. Add the environment variables under **Site configuration → Environment variables**.
3. Deploy.

CLI alternative: `npm i -g netlify-cli`, then `netlify deploy --build` and
`netlify deploy --build --prod`.

### Any other static host

Upload `dist/`. Configure the host to serve `index.html` for unknown paths (SPA fallback) and to
serve `dist/<route>/index.html` for directory paths. Cache `/assets/*` as immutable.

---

## Quality checks

```bash
npm run lint && npm test && npm run build
```

Run tests with `npm test`, not `npx vitest`. On Windows the drive letter's case depends on the
terminal (`e:` or `E:`). When it differs from the canonical path, Vitest loads itself twice
and every file fails with "Vitest failed to find the current suite". `npm test` starts Vitest
through `scripts/test.mjs`, which switches to the canonical path first.

Run Lighthouse against `npm run preview` (or a deployed preview) in an incognito window to check
performance, accessibility, best practices and SEO on representative pages.
