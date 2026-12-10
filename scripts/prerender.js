// Last step of `npm run build:pages`: render every public page to HTML and put it
// inside <div id="root">, so search engines, AI crawlers and link previews can read
// the content without running JavaScript. The browser then hydrates it (src/main.jsx).
// 404.html is left empty on purpose: it is served for many different URLs.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { publicPaths } from '../src/data/seo.js';
import { injectContent, pageFile, pageUrl } from './static-pages.js';

const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);

for (const route of publicPaths()) {
  const file = path.join('dist', pageFile(route));
  const content = render(pageUrl('/', route));
  if (!content.includes('<h1')) throw new Error(`Pre-rendered ${route} has no <h1>`);
  fs.writeFileSync(file, injectContent(fs.readFileSync(file, 'utf8'), content));
}

fs.rmSync('dist-ssr', { recursive: true, force: true });
console.log(`Pre-rendered ${publicPaths().length} pages`);
