<h1 align="center">Apple Rebuilt</h1>

<p align="center">
  A recreation of apple.com written from scratch in React and TypeScript.
</p>

<p align="center">
  <a href="https://eyversgo.github.io/apple-rebuilt/"><b>Live demo</b></a> ·
  <a href="#pages">Pages</a> ·
  <a href="#tech-stack">Tech stack</a> ·
  <a href="#run-it-locally">Run it locally</a>
</p>

<p align="center">
  <sub>English · <a href="README-ES.md">Español</a> · <a href="README-fr.md">Français</a> · <a href="README-zh.md">中文</a></sub>
</p>

<p align="center">
  <img src="./assets/preview-home.png" alt="Home page" width="900">
</p>

<p align="center">
  <img src="./assets/preview-store.png" alt="Store page" width="445">
  <img src="./assets/preview-mac.png" alt="Mac page" width="445">
</p>

## Overview

Each section was rebuilt from screenshots of the live site: hero tiles, product grids, chapter navigation and carousels. All fifteen pages share one component kit, so a hero on the Mac page behaves the same way as a hero on the iPhone page.

Sections fade in as they enter the viewport, figures count up and pinned scenes follow scroll progress. All of it runs on `IntersectionObserver` and CSS custom properties, without an animation library, and it switches off when the visitor has `prefers-reduced-motion` enabled.

A static copy of the App Store web page is served at `/app-store/` and linked from the Entertainment page and the footer.

## Pages

| Page | Route |
| :-- | :-- |
| Home | `/` |
| Store | `/store` |
| Mac | `/mac` |
| Buy MacBook Neo | `/mac/buy-macbook-neo` |
| iPad | `/ipad` |
| iPhone | `/iphone` |
| iPhone 17 Pro | `/iphone/iphone-17` |
| Watch | `/watch` |
| Vision | `/vision` |
| AirPods | `/airpods` |
| TV & Home | `/tv-home` |
| Entertainment | `/entertainment` |
| Accessories | `/accessories` |
| Support | `/support` |
| App Store | `/app-store/` |

## Tech stack

| | |
| :-- | :-- |
| Framework | React 19 |
| Language | TypeScript 5.9 |
| Build tool | Vite 7 |
| Routing | React Router 7 |
| Styling | Hand-written CSS with Grid, Flexbox and custom properties |
| Motion | `IntersectionObserver` and scroll progress |
| Runtime dependencies | `react`, `react-dom` and `react-router-dom` |

## Run it locally

On Windows, double-click **`start.bat`**. It installs the dependencies on the first run, starts the server and opens `http://127.0.0.1:5211/` in your browser. It needs [Node.js](https://nodejs.org) 20 or later.

On any system:

```sh
git clone https://github.com/eyversgo/apple-rebuilt.git
cd apple-rebuilt
npm install
npm run dev
```

| Command | Description |
| :-- | :-- |
| `npm run dev` | Starts the development server. |
| `npm run build` | Type-checks and builds for production. |
| `npm run preview` | Serves the production build. |
| `npm run lint` | Lints the source code. |

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/pages.yml`.

---

<sub>
This is an independent educational project. It is not affiliated with, endorsed by or sponsored by Apple Inc. Apple, the Apple logo, Mac, MacBook, iPad, iPhone, Apple Watch, Apple Vision Pro, AirPods, Apple TV and App Store are trademarks of Apple Inc., registered in the U.S. and other countries. Product images, videos and copy belong to their respective owners.
<br><br>
Copyright © 2026 eyversgo. The code is released under the <a href="LICENSE">MIT License</a>.
</sub>
