# 瑞瑞除毛所 RaeRae Waxing

[![CI](https://github.com/MarkTaylorTsai/hair-removal-app/actions/workflows/ci.yml/badge.svg)](https://github.com/MarkTaylorTsai/hair-removal-app/actions/workflows/ci.yml)

Marketing website for 瑞瑞除毛所 (RaeRae Waxing), a hair-removal studio with locations in Taichung (台中) and Douliu (斗六). Visitors can see the women's and men's price lists, before/after photos and standing offers, and book through Instagram, LINE or phone. The site is in Traditional Chinese for customers in Taiwan.

## Features

- **首頁 (Home)**: banner, welcome message, offers, buttons to book or see prices, the price-list images and before/after photos
- **服務價目 (Services)**: women's and men's price lists, add-ons and offers as accessible text tables
- **聯絡預約 (Contact)**: Instagram, phone and LINE booking links, both locations and what to include when booking
- Shared header with a responsive navbar (closes on Escape and after navigating) and a shared footer
- 404 page for unknown addresses, marked `noindex`
- **SEO**: per-page titles and descriptions, Open Graph and Twitter card tags, canonical link, schema.org `BeautySalon` (LocalBusiness) JSON-LD for both studios, `robots.txt` and `sitemap.xml`, all generated at build time from `src/data/site.ts`
- **Accessibility**: skip link, landmarks, labelled icon links, table captions and row headers, WCAG AA contrast for buttons and links, reduced-motion support; axe-core checks every page in the test suite
- **Performance**: WebP images (about 70% smaller than the original JPEGs), lazy-loaded below-the-fold images with intrinsic sizes, a high-priority banner, and route-level code splitting

## Screenshots

_Add screenshots of the home, services and contact pages here._

## Tech stack

| Area      | Tools                                                               |
| --------- | ------------------------------------------------------------------- |
| Framework | React 19, React Router 7, TypeScript (strict)                       |
| Build     | Vite 8                                                              |
| Styling   | Bootstrap 5.3 with the Bootswatch "United" theme, react-icons       |
| Testing   | Vitest, React Testing Library, jsdom, axe-core                      |
| Quality   | ESLint (typescript-eslint, react-hooks, jsx-a11y), Prettier         |
| CI        | GitHub Actions (format, lint, type check, tests, build), Dependabot |

## Quick start

Requires Node.js 22 (see `.nvmrc`).

```bash
npm ci
npm run dev       # http://localhost:5173
```

## Environment variables

Copy `.env.example` to `.env.local` for local overrides. All variables are public (they end up in the built site).

| Variable        | Required       | Description                                                                                                                                  |
| --------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL` | For production | Public URL without a trailing slash, e.g. `https://www.example.com`. Enables the canonical link, absolute Open Graph URLs and `sitemap.xml`. |

## Scripts

| Script                 | What it does                                |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Start the dev server                        |
| `npm run build`        | Type-check, then build to `dist/`           |
| `npm run preview`      | Serve the production build locally          |
| `npm run lint`         | ESLint                                      |
| `npm run typecheck`    | TypeScript (`tsc -b`)                       |
| `npm test`             | Run the tests once                          |
| `npm run test:watch`   | Run the tests in watch mode                 |
| `npm run coverage`     | Tests with a coverage report in `coverage/` |
| `npm run format`       | Format with Prettier                        |
| `npm run format:check` | Check formatting (used in CI)               |

## Updating content

Contact details, locations, prices and offers all live in `src/data/site.ts`. The page text, the price tables, the structured data and the sitemap all read from it.

- **Prices**: the home page also shows the price-list images (`src/assets/images/GirlMenu.webp`, `BoyMenu.webp`). When prices change, update both the images and `site.ts`.
- **Placeholders**: values marked `PLACEHOLDER` in `site.ts` are not confirmed. The phone number `0912-345-667` is one of them: it is shown on the site but kept out of the structured data while `isPlaceholder` is `true`. Replace it with the real number, set `isPlaceholder` to `false`, and update the test in `src/data/site.test.ts`.
- **Images**: keep new photos as WebP, about 960 px wide (`cwebp -q 80 in.jpg -o out.webp` or any image editor), and set `width`/`height` on the `<img>` to the real size.

## Project structure

```
index.html                  HTML shell (title, description, favicon, font preconnect)
vite.config.ts              Vite + Vitest config, SEO plugin (OG tags, JSON-LD, robots, sitemap)
public/                     favicon.png, og-image.jpg (1200x630 social preview)
src/
  main.tsx                  Entry point; loads the Bootswatch theme, then index.css
  App.tsx                   BrowserRouter
  routes.tsx                Routes; non-home pages are lazy-loaded
  seo.ts                    Page titles/descriptions, JSON-LD, robots.txt, sitemap.xml
  data/site.ts              Contact details, locations, prices, offers
  hooks/usePageMeta.ts      Updates title, description and canonical per page
  components/
    Layout.tsx              Header + page + footer, skip link, scroll to top
    Header.tsx              Logo and responsive navbar
    Footer.tsx              Locations and booking links
    ContactLinks.tsx        Instagram / phone / LINE links
    PriceTable.tsx          One price list as a table
    Service.tsx             Price-list images
    Comparison.tsx          Before/after photos
  pages/                    Home, Services, Contact, NotFound
  assets/images/            Banner, logo, price lists, before/after photos (WebP)
  test/                     Test setup and helpers
  **/*.test.ts(x)           Unit, component, routing and accessibility tests
```

## Testing

```bash
npm test
npm run coverage
```

The suite covers the price data and formatting, the SEO helpers (JSON-LD, sitemap, robots.txt), the header menu, the price tables, the contact links, every route, and an axe-core accessibility scan of each page. Colour contrast cannot be measured in jsdom; the colour choices and their ratios are documented in `src/index.css`.

## Deployment

`npm run build` writes a static site to `dist/`. Set `VITE_SITE_URL` in the host's build settings.

The site uses `BrowserRouter`, so the host must serve `index.html` for every path (otherwise reloading `/services` returns 404):

- **Netlify**: add `public/_redirects` with `/* /index.html 200`
- **Vercel**: add a rewrite of `/(.*)` to `/index.html` in `vercel.json`
- **GitHub Pages**: switch to `HashRouter`, or copy `index.html` to `404.html` after building

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
