// Prefixes a file in public/ with the site's base path.
// On GitHub Pages the site lives under /noze-website, so plain "/images/..." would 404 there.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE_PATH}${path}`;
