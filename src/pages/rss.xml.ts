import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET(context: { site?: URL }) {
  const guides = (await getCollection('guides', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.url,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
      dc: 'http://purl.org/dc/elements/1.1/',
      media: 'http://search.yahoo.com/mrss/',
    },
    customData: `<atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" /><language>en</language>`,
    items: guides.map((guide) => ({
      title: guide.data.title,
      description: guide.data.description,
      pubDate: guide.data.pubDate,
      link: `/guides/${guide.id}/`,
      categories: [guide.data.category, ...guide.data.tags],
      customData:
        `<dc:creator>${escapeXml(guide.data.author)}</dc:creator>` +
        (guide.data.heroImage
          ? `<media:content url="${escapeXml(guide.data.heroImage)}" medium="image" />`
          : ''),
    })),
  });
}
