import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Category = Post['data']['category'];

export const CATEGORY_LABELS: Record<Category, string> = {
  study: '学习',
  life: '生活',
  weekly: '周记',
};

export const CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[];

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

/** 标签在网址里的写法：大小写不敏感、空格换成连字符，如 "Hello World" → "hello-world" */
export const tagSlug = (tag: string) => tag.trim().toLowerCase().replace(/\s+/g, '-');

export const tagHref = (tag: string) => `/tags/${tagSlug(tag)}`;

export interface TagInfo {
  slug: string;
  /** 显示用的名称：取第一次出现时的写法 */
  name: string;
  posts: Post[];
}

/** 按 slug 汇总标签：Astro 和 astro 算同一个标签。按文章数从多到少排序，数量相同按名称排序 */
export function getTags(posts: Post[]): TagInfo[] {
  const tags = new Map<string, TagInfo>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = tagSlug(tag);
      const info = tags.get(slug) ?? { slug, name: tag, posts: [] };
      info.posts.push(post);
      tags.set(slug, info);
    }
  }
  return [...tags.values()].sort(
    (a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'zh-CN'),
  );
}

/** 每个分类的文章数，外加 all（全部） */
export function getCategoryCounts(posts: Post[]): Record<Category | 'all', number> {
  const counts = { all: posts.length, study: 0, life: 0, weekly: 0 };
  for (const post of posts) counts[post.data.category]++;
  return counts;
}
