# CLAUDE.md — orientation for the next session

For you, future Claude, opening this folder fresh. Read before touching anything.

## What this is

**CISO Command** — Tan Nguyen's personal security-leader portfolio hub. A single-page
React app that acts as the front door to a family of working security demo apps. Domain
is `virtual-ciso.io`; the hub itself sits at the root.

The hub is **not** a marketing landing page or essay site. It's a **library** —
visitors navigate to a domain (e.g. Attack Surface Management) and find a curated
list of apps, tools, AI solutions, strategy docs, and guides Tan has shipped for that
discipline.

## Architecture

```
ciso/
├── index.html
├── package.json
├── vite.config.ts
├── README.md
├── CLAUDE.md           (this file)
├── public/
│   └── strategies/         Markdown files for in-hub sub-pages (e.g.
│                           attack-surface/emerging-threats.md)
└── src/
    ├── main.tsx
    ├── App.tsx             Routes between HomePage / DomainPage / ResourcePage
    ├── index.css           Dark neon palette, Space Grotesk + SF Mono, glow utils
    ├── useRoute.ts         Hash-based routing — #/d/<domain>/<resource> (no router lib)
    ├── colors.ts           Accent → hex map
    ├── programs.ts         The 4 portfolio apps with liveUrl / sourceUrl
    ├── functions.ts        12 security functions → 6 "active" domains (Tan can flip
    │                       `active: false` on the others to hide them)
    ├── constellation.ts    Node positions + edges for the hero topology diagram
    ├── domains.ts          Per-domain content: resources[], filter logic
    ├── pages/
    │   ├── HomePage.tsx    Composes Hero + Coverage grid + OperatingModel
    │   ├── DomainPage.tsx  Header + filter chips + resource cards
    │   └── ResourcePage.tsx  Markdown sub-page renderer for strategy docs
    └── components/
        ├── Nav.tsx
        ├── Hero.tsx        Big title + LinkedIn + constellation
        ├── Constellation.tsx  6-node topology diagram with story tracer
        ├── Coverage.tsx    The 6-cell domain grid on the home page
        ├── OperatingModel.tsx  4 principles
        ├── Footer.tsx
        └── ProgramTile.tsx  Embedded program tile (used inside DomainPage if needed)
```

## How to run

```bash
npm install
npm run dev      # http://localhost:5173 (or next free port)
npm run build    # tsc -b && vite build → dist/
```

## The 4 programs (apps)

`src/programs.ts` defines four portfolio apps. The hub never embeds them — it just
links out via `liveUrl`. Set `liveUrl` and `sourceUrl` to the real URLs once deployed.

| id | name | accent | live status | source status |
|---|---|---|---|---|
| `posture` | ASM | cyan | **live** at https://asm.virtual-ciso.io | github.com/tomwynn/ASM |
| `keel` | Keel | amber | placeholder URL (`keel.virtual-ciso.io`) | not yet on GitHub |
| `analyst` | Analyst | violet | placeholder URL (`analyst.virtual-ciso.io`) | not yet on GitHub |

Convention: each app deploys to `<slug>.virtual-ciso.io`. Use the comments at the
top of `programs.ts` as the template.

## The 6 active domains

`src/functions.ts` has 12 domains defined; only 6 are `active: true` right now:

1. **Attack Surface** (cyan) — linked to Posture/ASM (`asm.virtual-ciso.io`)
2. **AppSec & SDLC** (cyan) — no resources yet
3. **Cloud Security** (cyan) — no resources yet
4. **Detection & Response** (violet) — linked to Analyst
5. **GRC & Compliance** (amber) — linked to Keel
6. **AI / ML Security** (magenta) — no resources yet

The other 6 (Identity, Vendor Risk, Privacy, Resilience, Board & Exec, Strategic
Intel) have `active: false` — they're dimmed and non-clickable. Flip to `true` as
Tan ships content for them.

## Resources (apps, tools, strategy docs)

`src/domains.ts` is where the **resource lists** live. Each resource has:

```ts
{
  kind: 'app' | 'tool' | 'ai-solution' | 'strategy' | 'guide' | 'reference',
  name: string,
  description: string,
  status: 'shipped' | 'wip' | 'planned',
  programId?: 'posture' | 'keel' | 'analyst',  // links to programs.ts
  href?: string,                                 // external URL or /artifacts/ download
  internalHref?: string,                         // #/d/<domain>/<slug> for in-hub sub-pages
}
```

The DomainPage card auto-renders the right CTA based on `href` shape:
- `https://…` → "open ↗" (new tab)
- `/artifacts/…` or `.md`/`.pdf`/`.xlsx` etc. → "download ↓"
- `#/…` → "read →" (in-hub navigation)

The filter row on each domain page lets visitors toggle between `all`, `strategy`
(strategy + guide), and `toolkit` (app + tool + ai-solution + reference).

## In-hub strategy docs

Sub-pages like Emerging Threat Program live as markdown files at
`public/strategies/<domain>/<slug>.md`. The `ResourcePage` component fetches the file
and renders it with the dark/neon typography (styled in `index.css` under
`.markdown-body`).

To add a new strategy doc:

1. Drop the markdown at `public/strategies/<domain>/<slug>.md`
2. Add a resource entry in `domains.ts` with `internalHref: '#/d/<domain>/<slug>'`
   and `status: 'shipped'`
3. Done — the card becomes a "read →" link

Currently one placeholder strategy doc exists at
`public/strategies/attack-surface/emerging-threats.md` — it's intentionally a
placeholder (clearly marked as such) until Tan writes the real one.

## Aesthetic + conventions

- **Dark neon palette**: `#050714` base, radial-gradient backdrop, Space Grotesk
  display + SF Mono labels. Accent colors per domain: cyan / magenta / violet /
  amber / lime / lime.
- **No router library** — hash routes parsed in `useRoute.ts`.
- **No state library** — `useState` / `useMemo` only.
- **Tailwind v4** (CSS-first via `@import`).
- **framer-motion** for tile hover / scroll-in / constellation tracer.
- **No backend.** All content static.

## What's been done

- [x] Hub structure: Home → Domain → Resource (3 page types, hash-routed)
- [x] Hero constellation viz with 6 nodes + animated story tracer
- [x] 6 active domains, 6 dimmed inactive
- [x] 4 portfolio apps wired (ASM live, others placeholder)
- [x] Filter chips on DomainPage (all / strategy / toolkit)
- [x] Markdown sub-page renderer for strategy docs
- [x] Auto-detect link type (external / download / internal) in resource cards

## Open follow-ups

- **Deploy the hub** itself. Vercel recommended (matches the sub-apps). Custom domain
  `virtual-ciso.io` root.
- **Write actual strategy docs** to replace the Emerging Threat Program placeholder
  and fill out the other domains.
- **Deploy Keel and Analyst** to `keel.virtual-ciso.io` and `analyst.virtual-ciso.io`,
  then uncomment/update sourceUrl in `programs.ts`.
- **Flip more domains active** in `functions.ts` as content fills in for them.
- **Constellation polish**: the 4 story captions ("a code-level vuln becomes a
  compliance event", etc.) can be tuned or extended.

## When in doubt

- The user is **Tan Nguyen**, LinkedIn `linkedin.com/in/tannguyen281`,
  GitHub `tomwynn`. The domain `virtual-ciso.io` is his.
- The sibling apps (referenced by the hub via `programs.ts`) are independent codebases
  and stay independent. Don't try to monorepo them in. The hub just links out.
- Per prior-session feedback: avoid product-marketing tone, avoid roman-numeral
  section labels, avoid essay-style homepages. Keep copy short, opinionated, lowercase.
