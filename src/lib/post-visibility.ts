import type { CollectionEntry } from 'astro:content';

type BlogPost = CollectionEntry<'blog'>;

/**
 * Drafts are never published. Hidden posts are available only from the local
 * development server and are omitted from production output entirely.
 */
export function isPostVisible(post: Pick<BlogPost, 'data'>) {
  return !post.data.draft && (!post.data.hidden || import.meta.env.DEV);
}
