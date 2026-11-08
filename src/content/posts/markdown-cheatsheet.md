---
title: Markdown 写作速查
description: 这个博客支持的所有写作语法，写文章时对照着用。
pubDate: 2026-11-08
category: study
tags: [写作]
hidden: true
---

这篇文章不会出现在列表里，只能通过 `/posts/markdown-cheatsheet` 访问。写文章时忘了语法，就来这里查。

## 文字

**粗体**、*斜体*、~~删除线~~、`行内代码`、[链接](https://docs.astro.build)。

脚注写在正文里[^1]，内容会自动收集到文章末尾。

[^1]: 这是一条脚注。

## 列表

- 无序列表
- 第二项
  - 缩进两个空格变成子列表

1. 有序列表
2. 第二项

- [x] 已完成的任务
- [ ] 未完成的任务

## 代码块

在三个反引号后面写语言名，还可以加标题、高亮行：

```ts title="src/lib/posts.ts" {2-3}
export async function getAllPosts() {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
```

用 `ins` 和 `del` 标记新增、删除的行：

```js del={1} ins={2}
const theme = 'light';
const theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
```

终端命令用 `bash` 或 `sh`，会显示成终端窗口：

```bash
pnpm dev
```

### 不需要高亮的代码

```text
纯文本，原样显示
```

## 数学公式

行内公式：质能方程 $E = mc^2$，求和 $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$。

独立公式：

$$
f(x) = \int_{-\infty}^{\infty} \hat{f}(\xi)\, e^{2\pi i \xi x} \, d\xi
$$

## 提示块

> [!note]
> 普通的补充说明。

> [!tip] 自定义标题
> 标题可以自己写，写在类型后面。

> [!warning]
> 需要注意的地方。

> [!danger]
> 危险操作、容易出错的地方。

> [!success]- 点击展开答案
> 在类型后面加 `-`，提示块默认折叠，适合放习题答案。

## 引用

> 简约不是少，而是没有多余。

## 表格

| 语法 | 效果 |
| --- | :-: |
| `**粗体**` | **粗体** |
| `$x^2$` | $x^2$ |

## 分隔线

---

## 图片

```markdown
![图片描述](./photo.jpg)
```

有图片的文章用文件夹组织：`文章名/index.md` 加图片放在同一个文件夹里。头图在 frontmatter 里写 `cover: ./cover.jpg` 和 `coverAlt: 描述`。
