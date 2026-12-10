// GitHub Pages serves each page as a folder and redirects /about to /about/, so on
// the static site internal links use the final URL (the same one as the canonical
// tag and sitemap). `slash` is a parameter so this can be tested outside Vite.
export function withTrailingSlash(to, slash) {
  if (!slash || typeof to !== 'string' || !to.startsWith('/')) return to;
  const [, path, suffix] = to.match(/^([^?#]*)(.*)$/);
  return path.endsWith('/') ? to : `${path}/${suffix}`;
}
