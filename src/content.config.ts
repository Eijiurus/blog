import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // 读取 src/content/posts 下所有 .md / .mdx 文件；以 _ 开头的目录（如 _images）不算文章
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/_*/**'], base: './src/content/posts' }),
  // schema 写成函数，才能拿到 image() 辅助函数，用来校验并处理本地图片
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.enum(['study', 'life', 'weekly']),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
      hidden: z.boolean().default(false),
      pinned: z.boolean().default(false),
    }),
});

export const collections = { posts };
