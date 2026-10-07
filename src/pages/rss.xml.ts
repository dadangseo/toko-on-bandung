import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog')).sort(
    (a, b) => (b.data.pubDate?.valueOf() ?? 0) - (a.data.pubDate?.valueOf() ?? 0),
  );

  return rss({
    title: `Blog ${site.name}`,
    description:
      'Panduan produk lokal, inspirasi gaya, dan informasi dari OnlineBandung.com.',
    site: site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      ...(post.data.pubDate ? { pubDate: post.data.pubDate } : {}),
      link: `/blog/${post.id}/`,
      categories: [post.data.category],
      author: site.author.name,
    })),
    customData: `<language>${site.locale}</language>`,
  });
};
