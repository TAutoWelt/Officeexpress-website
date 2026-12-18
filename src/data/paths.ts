/** Prefix a site path with the base path (needed when the site lives in a subfolder, e.g. GitHub Pages). */
export const u = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

/** Full URL of a catalogue PDF. PDFs stay on the cPanel server; PUBLIC_PDF_BASE points there when the site is hosted elsewhere. */
export const pdfUrl = (path: string) => (import.meta.env.PUBLIC_PDF_BASE ?? '') + encodeURI(path);
