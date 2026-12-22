# Office Express: animated website prototype (Phase A)

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger, Motion, Lenis.
No CMS, database or login. All content is local sample data.

## Run it

Requires Node.js 20.9 or newer (22 LTS recommended).

```bash
cd web
npm install
npm run dev        # http://localhost:3000
```

Production version (faster, best for judging the animations):

```bash
npm run build
npm start          # http://localhost:3000
```

Checks: `npm run lint` and `npm run typecheck`. No environment variables are needed in Phase A.

## Where things are

| Path | What |
| --- | --- |
| `src/data/` | Catalogues, categories, brands, news, contact details and menu |
| `src/lib/content.ts` | The only place pages read content from; swap these functions for CMS queries in Phase C |
| `src/components/animations/` | Hero scene, scroll reveals, parallax, tilt, organised desk, smooth scrolling |
| `src/components/catalogs/` | The 3D booklet, the single catalogue card, search and filters |
| `src/app/globals.css` | Brand colours, type and the CSS 3D booklet |
| `public/brand/` | Official logo (dark version for light pages, light version for the footer) |
| `public/images/covers/` | Straight front covers, 600 x 848 |
| `public/images/products/` | Product photos without background, transparent WebP |

## Change content

**Add or replace a catalogue:** put a 600 x 848 cover in `public/images/covers/`, then add an entry in `src/data/catalogs.ts`.
`status: "archived"` moves it to the archive, `featured: true` puts it on the homepage (four newest are shown).

**Brand logos:** put the official file in `public/brand/` and set `logo: "/brand/file.svg"` in `src/data/brands.ts`.

PDF links point to the files on officeexpress.com.mk.

## Asset tools (optional)

- `tools/photos/cut.py` cuts the product photos out of their backgrounds. Sources and licence: `tools/photos/SOURCES.md`.
- `python3 tools/covers/flatten.py` turned the old perspective mock-ups from `../src/assets/covers` into straight covers. Needs Pillow and NumPy.

## Motion

Decorative motion is off for visitors who ask for reduced motion. Tilt and pointer parallax react to a mouse only.
Every section is complete without JavaScript.

## Deployment notes

The GitHub Pages preview publishes a static export under `/prototype/` (see `.github/workflows/pages.yml`).
It is built with `STATIC_EXPORT=1 BASE_PATH=/<repo>/prototype npm run build`, which writes to `out/`.

Not live on the real domain yet, and `robots` is set to `noindex` in `src/app/layout.tsx`; remove that before launch.
`next start` needs a Node.js server. The form on the contact page opens an e-mail; real delivery is a later phase.
