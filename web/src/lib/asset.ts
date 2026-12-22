/** Address of a file in public/, also when the site is served from a sub-path such as the GitHub Pages preview. */
export const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
