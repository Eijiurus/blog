import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export const CATEGORY_LABELS: Record<Post['data']['category'], string> = {
  study: '学习',
  life: '生活',
  weekly: '周记',
};

/** 所有可访问的文章：生产构建时排除草稿，本地开发时草稿照常显示，方便预览 */
export async function getAllPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** 出现在列表里的文章：在 getAllPosts 基础上再排除 hidden */
export async function getListedPosts(): Promise<Post[]> {
  const posts = await getAllPosts();
  return posts.filter((post) => !post.data.hidden);
}

/** 按年份分组，年份从新到旧 */
export function groupByYear(posts: Post[]): [number, Post[]][] {
  const groups = new Map<number, Post[]>();
  for (const post of posts) {
    const year = post.data.pubDate.getUTCFullYear();
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }
  return [...groups.entries()];
}
