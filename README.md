# Sri Sai Boutique

Vite + React single-page storefront for Sri Sai Boutique (Kharmanghat,
Telangana). No backend: browsing, cart, and wishlist run entirely in the
browser, and every order/checkout action is a WhatsApp deep link to the
boutique's real number.

## Layout

| Path              | What it is                                                |
| ----------------- | --------------------------------------------------------- |
| `App.jsx`         | The whole storefront: nav, home sections, collection / product / wishlist / track-order views, cart drawer, footer. |
| `Hero3D.jsx`      | three.js hero animation (silk-ribbon waves + particles). Lazy-loaded from `App.jsx` so three.js stays out of the main bundle. |
| `main.jsx`        | React entry point.                                        |
| `index.css`       | `@import "tailwindcss";` (Tailwind v4, CSS-first — no config files). |
| `index.html`      | Meta tags, favicon, Google Fonts `<link>`s.               |
| `public/favicon.svg` | Gold "S" monogram on charcoal.                         |
| `tests/`          | Vitest + Testing Library click-through suite (see below). |

## Run it locally

```
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```
npm test           # Vitest (jsdom) — clicks through every view once
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

The test suite (`tests/app.test.jsx`) renders the real `App.jsx` in jsdom and
walks the README checklist automatically: home → collection → product (size,
add to cart, wishlist) → cart drawer (qty +/−, checkout message, remove) →
wishlist page → track order (reference flows into the WhatsApp link) → back
home, plus nav-link routing and the footer links. `three.js` is mocked there
because jsdom has no WebGL; the hero is the one thing the tests can't cover,
so glance at it in the browser after `npm run dev`.

## Deploy to Vercel

`vercel.json` pins the framework preset to Vite; build command and output
directory are auto-detected (`vite build` → `dist`). `npm install` resolves
cleanly — no `--legacy-peer-deps` needed.

**Option A — Vercel CLI (fastest):**
```
npm install -g vercel
vercel
```

**Option B — GitHub + Vercel dashboard:**
1. Push this repo to GitHub.
2. On vercel.com: New Project → import the repo.
3. Framework preset should auto-detect as Vite. Deploy.

Either way you get a live `.vercel.app` URL immediately; attach a custom domain
afterward in the Vercel dashboard.

## Stack

- Vite 8 + React 18
- Tailwind CSS v4 (CSS-first config — no `tailwind.config.js` /
  `postcss.config.js`; see `vite.config.js` and `index.css`)
- three.js (hero animation, lazy-loaded) + lucide-react (icons)
- Vitest + @testing-library/react + jsdom (tests only; not shipped)

`@vitejs/plugin-react` is pinned to `^5.2.0` because 4.x only declares support
up to Vite 7. Run `npm outdated` periodically and bump what's stale.

## What's NOT included

No backend, no database, no login — this was a deliberate design choice
throughout the project. Ordering happens via WhatsApp deep links to the real
boutique number. If that ever needs to change, that's new scope, not a bug.
