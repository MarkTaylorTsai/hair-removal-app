# 瑞瑞除毛所 RaeRae Waxing

Marketing website for 瑞瑞除毛所 (RaeRae Waxing), a hair-removal studio with locations in Taichung (台中) and Douliu (斗六). Built with React 19, Vite and React Router, styled with the Bootswatch "United" Bootstrap theme.

## Features

- **首頁 (Home)**: banner, welcome message, standing offers, buttons to book or see prices, the price-list images and before/after photos
- **服務價目 (Services)**: women's and men's price lists, add-ons and offers as text tables
- **聯絡預約 (Contact)**: Instagram, phone and LINE booking links, both locations and what to include when booking
- Shared header with a responsive navbar and a shared footer on every page
- 404 page for unknown addresses
- Accessibility basics: skip link, labelled icon links, descriptive alt text, real headings and tables
- Images are lazy-loaded with intrinsic sizes to avoid layout shift

## Getting started

Requires Node.js 20.19+ or 22.12+ (Vite 7).

```bash
npm install
npm run dev       # dev server on http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
```

## Updating content

Contact details, locations, prices and offers all live in `src/data/site.js`. The price-list images (`src/assets/images/GirlMenu.jpg`, `BoyMenu.jpg`) are shown on the home page, so when prices change, update both the images and `site.js`.

## Deploying

The site uses `BrowserRouter`, so the host must serve `index.html` for every path (otherwise reloading `/services` returns 404):

- Netlify: add `public/_redirects` with `/* /index.html 200`
- Vercel: add a rewrite of `/(.*)` to `/index.html` in `vercel.json`
- GitHub Pages: switch to `HashRouter`, or copy `index.html` to `404.html` after building

## Project structure

```
index.html                 HTML shell (title, description, favicon)
public/favicon.png         Logo icon
src/
  main.jsx                 Entry point; loads Bootstrap, then index.css
  App.jsx                  Routes
  data/site.js             Contact details, locations, prices, offers
  components/
    Layout.jsx             Header + page + footer, skip link, scroll to top
    Header.jsx             Logo and responsive navbar
    Footer.jsx             Locations and booking links
    ContactLinks.jsx       Instagram / phone / LINE links
    PriceTable.jsx         One price list as a table
    Service.jsx            Price-list images
    Comparison.jsx         Before/after photos
  pages/                   Home, Services, Contact, NotFound
  assets/css/bootstrap.css Bootswatch "United" theme (Bootstrap 5.3)
  assets/images/           Banner, logo, price lists, before/after photos
```
