# Moving HQ

A personal app to stay organized during a move: track candidate places on a map,
manage packing checklists, keep tabs on easily-forgotten tasks, and budget the move.

## Features

- **Places** — track address, contact info, price, pros/cons, and a 1–5 rating for
  each place you're considering. Switch to the Map tab to see them plotted with
  OpenStreetMap/Leaflet (use "Find on map" to geocode an address automatically).
- **Packing** — organize boxes by room, track packed/unpacked status, flag fragile
  items, and set a due-date reminder per box (surfaced on the Dashboard).
- **Don't Forget** — a pre-populated checklist of commonly overlooked moving tasks
  (USPS address change, utility transfers, DMV, landlord walkthrough, etc.),
  grouped by category, with optional due dates. Add your own custom tasks too.
- **Budget** — compare moving-company quotes against a DIY estimate side by side,
  track individual expenses (estimated vs. actual, paid status), and see your
  remaining budget update live.
- **Dashboard** — an at-a-glance summary of upcoming deadlines, packing progress,
  open tasks, top-rated places, and estimated cost.

All data is stored locally in the browser (`localStorage`) — no backend or account
required.

## Tech stack

React + TypeScript + Vite, Tailwind CSS v4, Zustand (with localStorage persistence),
React Router, and React-Leaflet for the map.

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run lint      # run oxlint
```

## Deploying on Render

This repo includes a `render.yaml` Blueprint that publishes the app as a static
site. To create the Render service:

1. Push this repository to GitHub (already done if you're reading this on GitHub).
2. In the [Render dashboard](https://dashboard.render.com), click **New** →
   **Blueprint**.
3. Connect your GitHub account if you haven't already, then select this
   repository (`Moving`).
4. Render will detect `render.yaml` and propose a **Static Site** named
   `moving-hq` with:
   - Build command: `npm ci && npm run build`
   - Publish directory: `dist`
   - A catch-all rewrite to `/index.html` (required for client-side routing)
5. Click **Apply** to create the service. Render will run the build and deploy
   automatically, then redeploy on every push to the connected branch.

Alternatively, create the static site manually (**New** → **Static Site**)
using the same build command and publish directory, without the Blueprint.

No environment variables or backend services are required — the app persists
all data in the browser's `localStorage`.
