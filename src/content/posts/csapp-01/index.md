---
title: 'CSAPP #1：从零开始'
description: 用 Astro 7 + Tailwind CSS v4 重新搭建个人博客的第一篇记录。
pubDate: 2026-11-08
category: CSAPP
cover: ./cover.jpeg
tags: [Computer Science]
---

这是新博客的第一篇文章。旧博客清空之后，我决定从零开始，一步步把它重新搭起来，顺便把现代前端的技术栈系统地过一遍。

> [!note] Note
>
> asdaskdjkal

## 技术栈

- **Astro 7**：默认输出纯静态 HTML，只在需要交互的地方加载 JavaScript
- **Tailwind CSS v4**：用 `@theme` 在 CSS 里定义设计 token
- **TypeScript**：从文章的 frontmatter 开始就有类型校验

## 到目前为止做了什么

1. 搭好项目骨架，写了 `BaseLayout`、页头和页脚
2. 建立设计系统：OKLCH 配色、Geist 字体、亮 / 暗主题
3. 用 Content Collections 管理文章，也就是你正在看的这一页

## 一段代码

文章的数据结构是用 Zod 定义的，写错字段构建时就会报错：

```ts
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
  }),
});
```

> 简约不是少，而是没有多余。

| 阶段 | 内容 | 状态 |
| --- | --- | --- |
| 1 | 项目骨架 | 完成 |
| 2 | 设计系统 | 完成 |
| 3 | 内容层 | 进行中 |

下一步是改善阅读体验：代码高亮、目录、阅读时长。更多细节可以看 [Astro 官方文档](https://docs.astro.build)。
