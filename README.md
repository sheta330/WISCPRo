# Wisc Landing Page

A modern, fully responsive bilingual (English / Arabic) landing page for **Wisc**, a software and tech solutions company.

## Features
- **Bilingual (EN/AR)** with RTL/LTR layout switching, Arabic/English fonts, and persisted language preference.
- **Modern dark tech UI** with cyan/blue accents, smooth reveal animations, and responsive layout.
- **Sections:** Navbar, Hero, Services, Portfolio, Why Wisc/Stats, Contact, Footer.
- **Portfolio integration** sourced from local project folders:
  - `D:\_WISC\WISC\portfolio\centeral`
  - `D:\_WISC\WISC\portfolio\SMS\SMS`
- Portfolio cards are rendered from `data/portfolio.json` (with built-in fallback data in `js/portfolio-data.js`).

## Project Structure
```text
WISCPRo/
  index.html
  css/
    styles.css
  js/
    main.js
    portfolio-data.js
  data/
    portfolio.json
  assets/
    favicon.svg
    portfolio/
      centeral-cover.svg
      sms-cover.svg
  scripts/
    generate-portfolio-manifest.mjs
```

## Run locally
Because the page loads `data/portfolio.json` via `fetch`, serve it with a local static server (recommended):

```powershell
# Option 1: Python
python -m http.server 5500

# Option 2: Node (npx)
npx serve .
```

Then open `http://localhost:5500`.

> You can also open `index.html` directly; the portfolio will fall back to the embedded `js/portfolio-data.js` data.

## Regenerate portfolio manifest
The manifest generator scans the local portfolio directories and rebuilds `data/portfolio.json` (and copies discovered images into `assets/portfolio/` when available):

```powershell
node scripts/generate-portfolio-manifest.mjs
```

## Customize
- **Translations:** edit the `translations` object in `js/main.js`.
- **Portfolio data:** edit `data/portfolio.json` or `js/portfolio-data.js`.
- **Contact email/phone:** update the values in `index.html` and the `mailto:` target in `js/main.js`.
- **Colors/fonts:** adjust CSS variables in `css/styles.css` and Tailwind config in `index.html`.
