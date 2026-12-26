// Builds the static site into dist/. No dependencies: node build.mjs
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { site } from './src/site.mjs';
import { page } from './src/layout.mjs';
import { pages } from './src/pages.mjs';

const out = 'dist';
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync('public', out, { recursive: true });
fs.mkdirSync(`${out}/assets`, { recursive: true });

// Files in /assets carry a hash in their name, so browsers can keep them for a year.
function asset(name, content) {
  const hash = crypto.createHash('sha256').update(content).digest('hex').slice(0, 10);
  const { name: base, ext } = path.parse(name);
  const url = `/assets/${base}-${hash}${ext}`;
  fs.writeFileSync(out + url, content);
  return url;
}
const font = asset('jost.woff2', fs.readFileSync('public/fonts/jost.woff2'));
fs.rmSync(`${out}/fonts`, { recursive: true });
const css = fs
  .readFileSync('src/styles.css', 'utf8')
  .replace('/fonts/jost.woff2', font)
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s*\n\s*/g, '');

const assets = {
  font,
  css: asset('site.css', css),
  js: asset('site.js', fs.readFileSync('src/site.js')),
  // Vercel serves this script only on its own hosting, so local builds leave it out.
  analytics: process.env.VERCEL ? '\n<script src="/_vercel/insights/script.js" defer></script>' : '',
};

for (const p of pages) {
  const file = `${out}${p.path === '/' ? '/index' : p.path}.html`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(p, assets));
}

const today = new Date().toISOString().slice(0, 10);
const listed = pages.filter((p) => !p.noindex);
fs.writeFileSync(
  `${out}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `<url><loc>${site.url}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`,
);
fs.writeFileSync(`${out}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
fs.writeFileSync(
  `${out}/site.webmanifest`,
  JSON.stringify({
    name: site.name,
    short_name: 'Mahlohonolo',
    start_url: '/',
    display: 'browser',
    background_color: '#04043f',
    theme_color: '#04043f',
    icons: [{ src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
  }),
);
console.log(`Built ${pages.length} pages`);
