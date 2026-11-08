import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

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

/** 名称在网址里的写法：大小写不敏感、空格换成连字符，如 "Hello World" → "hello-world" */
export const slugify = (name: string) => name.trim().toLowerCase().replace(/\s+/g, '-');

export const tagHref = (tag: string) => `/tags/${slugify(tag)}`;
export const categoryHref = (category: string) => `/categories/${slugify(category)}`;

/** 一个分类或一个标签：网址用名、显示名称、包含的文章 */
export interface Group {
  slug: string;
  /** 显示用的名称：文章按从新到旧处理，所以取最新一篇文章里的写法 */
  name: string;
  posts: Post[];
}

/**
 * 按名称把文章分组。getNames 返回一篇文章属于哪些组（分类只有一个，标签可以有多个）。
 * 按 slug 合并，所以 Astro 和 astro 算同一组。按文章数从多到少排序，数量相同按名称排序。
 */
function groupBy(posts: Post[], getNames: (post: Post) => string[]): Group[] {
  const groups = new Map<string, Group>();
  for (const post of posts) {
    for (const name of getNames(post)) {
      const slug = slugify(name);
      const group = groups.get(slug) ?? { slug, name, posts: [] };
      group.posts.push(post);
      groups.set(slug, group);
    }
  }
  return [...groups.values()].sort(
    (a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'zh-CN'),
  );
}

export const getCategories = (posts: Post[]) => groupBy(posts, (post) => [post.data.category]);
export const getTags = (posts: Post[]) => groupBy(posts, (post) => post.data.tags);
