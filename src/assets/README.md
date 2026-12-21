# Assets

- `images/` — photography and screenshots. Export each image at several widths in AVIF, WebP
  and JPG (`name-640.avif`, `name-640.webp`, `name-640.jpg`, …) and render it with
  `src/components/ui/ResponsiveImage.jsx`. Only use images you have the rights to publish.
- `icons/` — brand SVGs for use outside the site. `logo.svg` is the full logo and `logo-mark.svg` the
  "T" tile used for the favicon. On the site the logo is drawn by `src/components/common/Logo.jsx`,
  which adapts its colours to the theme.
- `fonts/` — fonts are self-hosted from npm via `@fontsource-variable/*` (Sora, Manrope,
  JetBrains Mono), imported in `src/main.jsx`. Put any additional licensed font files here.

Most visuals on the site are drawn in code (SVG and HTML) so they stay sharp, theme-aware and
light: see `src/features/services/ServiceVisual.jsx`, `src/features/industries/IndustryArt.jsx`
and `src/features/products/ProductMockup.jsx`.
