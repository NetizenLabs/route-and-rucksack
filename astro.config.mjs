import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Sitemap lastmod for guides, parsed from frontmatter at config load:
// updatedDate, else latest changelog date, else lastChecked, else pubDate.
// Static pages get no lastmod rather than a fabricated date.
function guideLastmods() {
  const dir = new URL('./src/content/guides/', import.meta.url);
  const map = new Map();
  for (const file of readdirSync(dir)) {
    if (!/\.mdx?$/.test(file) || file.includes('.draft.')) continue;
    const text = readFileSync(new URL(file, dir), 'utf8');
    const fm = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    if (/^draft:\s*true/m.test(fm)) continue;
    const field = (name) => fm.match(new RegExp(`^${name}:\\s*(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
    const changelogDates = [...fm.matchAll(/- date:\s*(\d{4}-\d{2}-\d{2})/g)].map((m) => m[1]);
    const candidates = [field('updatedDate'), ...changelogDates].filter(Boolean).sort();
    const lastmod = candidates.at(-1) ?? field('lastChecked') ?? field('pubDate');
    if (lastmod) map.set(`/guides/${file.replace(/\.mdx?$/, '')}/`, lastmod);
  }
  return map;
}
const lastmods = guideLastmods();

// https://astro.build/config
export default defineConfig({
  site: 'https://routeandrucksack.site',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/author/route-and-rucksack/'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const lastmod = lastmods.get(path);
        if (lastmod) item.lastmod = new Date(`${lastmod}T00:00:00Z`).toISOString();
        return item;
      },
    }),
  ],
});
