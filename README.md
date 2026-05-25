# CISO Command

Portfolio hub for a security leader. Single-page React app — futuristic command-center aesthetic — that links out to the other apps in the family (Posture, Keel, Analyst, Mythos).

## Stack

React 19 · TypeScript · Vite · Tailwind v4 · framer-motion. Matches `/ai/analyst/app`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run preview  # serve the production build
```

## What's inside

- `src/programs.ts` — single source of truth for the tile data (name, KPIs, links, accent color, status)
- `src/components/Hero.tsx` — masthead + animated radar SVG signature
- `src/components/ProgramsGrid.tsx` + `ProgramTile.tsx` — 4 tiles, per-tile accent, hover lift, framer-motion
- `src/components/OperatingModel.tsx` — four one-line principles
- `src/components/Stack.tsx` — receipts strip
- `src/components/Nav.tsx`, `Footer.tsx`

## Notes

- All `href="#"` in `programs.ts` and `Footer.tsx` are placeholders — wire real URLs once the sibling repos are pushed to GitHub.
- Mythos tile is intentionally `status: 'internal'` and has no live link — it carries real internal data and must not be publicly linkable.
- Personas (Driftwood Holdings, Halyard Financial) are fictional. Hub itself contains no real customer or employer data.
