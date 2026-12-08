// Runs after `vite build`. Writes one index.html per page into dist/, each with its own
// title, description and share tags, so every page opens directly on any static host.
//
//   SITE_URL        where the site will live; used for share links. Default https://santoshanutrition.com
//   ALLOW_INDEXING  set to 1 to drop the "noindex" tag when the site goes live
import fs from 'node:fs';
import path from 'node:path';
import { pages } from '../src/pages.js';

const dist = path.resolve('dist');
const siteUrl = (process.env.SITE_URL || 'https://santoshanutrition.com').replace(/\/$/, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const block = /<!--page-meta-->[\s\S]*?<!--\/page-meta-->/;
if (!block.test(shell)) throw new Error('index.html has lost its <!--page-meta--> block');

for (const page of pages) {
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    process.env.ALLOW_INDEXING === '1' ? null : '<meta name="robots" content="noindex">',
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    `<meta property="og:image" content="${siteUrl}/assets/${page.image}">`,
    `<meta property="og:url" content="${siteUrl}${page.path}">`,
  ].filter(Boolean).join('\n');
  const file = path.join(dist, page.path, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, shell.replace(block, () => head));
}
// Static hosts such as GitHub Pages serve 404.html for unknown addresses; the app then shows its "page not found" view.
fs.writeFileSync(path.join(dist, '404.html'), shell.replace(block, () => '<title>Page not found | Santosha Nutrition</title>\n<meta name="description" content="">\n<meta name="robots" content="noindex">'));
console.log(`wrote ${pages.length} pages for ${siteUrl}${process.env.ALLOW_INDEXING === '1' ? '' : ' (noindex)'}`);
