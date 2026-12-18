# Office Express website

New website for [officeexpress.com.mk](https://officeexpress.com.mk), built with [Astro](https://astro.build) as plain static files. No PHP, no database, no WordPress.

## Run it on your computer

Needs Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds the site into dist/
```

## Add a new catalogue

1. Upload the PDF to the server in `public_html/documents/<year>/` (same as before).
2. Save the cover image (any size, ideally 882×588, white background) to `src/assets/covers/`.
3. Add an entry at the **top** of the list in `src/data/catalogues.ts`. The first entry is the one shown in the big hero at the top of the page.
4. Build and deploy.

To remove a catalogue, delete its entry (and its cover).

## Project layout

| Path | What it is |
|---|---|
| `src/data/catalogues.ts` | All catalogues, plus contact details |
| `src/pages/index.astro` | The landing page |
| `src/pages/katalozi/[slug].astro` | One page per catalogue, with the in-browser viewer |
| `src/components/` | Header, hero, catalogue grid and cards, PDF viewer, about, contact, footer |
| `src/styles/global.css` | Colours, fonts, animations |
| `public/.htaccess` | Apache: redirects from the old WordPress URLs, caching, HTTPS. Generated: run `node scripts/make-htaccess.mjs` after changing catalogues |

## Deploying (cPanel)

The site is uploaded to the existing host by FTP from GitHub Actions (`.github/workflows/deploy.yml`, run by hand from the Actions tab). Set these repository secrets first:

- `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`: an FTP account from cPanel
- `FTP_DIR_PREVIEW`: folder of the preview subdomain, e.g. `/novo.officeexpress.com.mk/`
- `FTP_DIR_PRODUCTION`: `/public_html/`

The catalogue PDFs in `/documents/` are never uploaded or changed by the deploy. For the preview subdomain to show catalogues, its folder needs a `documents` link/copy pointing at `public_html/documents`.

### Launch checklist

1. Full cPanel backup of the WordPress site (files and database).
2. Move the WordPress files out of `public_html` into a backup folder (keep `documents/`).
3. Run the deploy with target `production`.
4. Check: home page, each catalogue page, a few old links (e.g. `/portfolio-item/katalog-oe/`), and every PDF.
