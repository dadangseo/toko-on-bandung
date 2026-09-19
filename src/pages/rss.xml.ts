import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { blogArticles } from '../data/blog';
import { site } from '../data/site';

export const prerender = true;

export const GET: APIRoute = () =>
  rss({
    title: `Blog ${site.name}`,
    description:
      'Panduan memilih kaos polos, inspirasi outfit, dan informasi produk dari Kaos Polos Bandung.',
    site: site.url,
    items: blogArticles.map((article) => ({
      title: article.title,
      description: article.description,
      pubDate: new Date(article.pubDate),
      link: `/blog/${article.slug}/`,
      categories: [article.category],
      author: site.author.name,
    })),
    customData: `<language>${site.locale}</language>`,
  });
