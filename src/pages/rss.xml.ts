import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { isPostVisible } from '../lib/post-visibility';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', isPostVisible))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: 'eijiurus',
    description: 'Notes on systems, code, and life.',
    site: context.site ?? 'https://blog.eijiurus.com',
    items: posts.map(post => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: `<language>en-us</language>`,
  });
}